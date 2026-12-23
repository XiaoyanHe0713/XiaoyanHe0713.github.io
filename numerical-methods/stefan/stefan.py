"""One-phase melting experiments in nondimensional units. Python 3.10+.
Run python stefan.py results to make the tables and the browser data.
Requires NumPy and SciPy. Reads no external data.
"""
from pathlib import Path
import argparse
import base64
import csv
import math
import json
import platform
import numpy as np
import scipy
from scipy.special import erf
from scipy.optimize import brentq
from scipy.linalg import solve_banded
from scipy.ndimage import map_coordinates

def residual(lam, ste=1.0):
    return np.sqrt(np.pi)*lam*np.exp(lam**2)*erf(lam)-ste

def root(ste=1.0):
    if not 0 < ste < 100:
        raise ValueError("Use a Stefan number strictly between 0 and 100")
    return brentq(residual, 0, 3, args=(ste,), xtol=1e-15)

LAM = root()
def similarity(t, x):
    return 2*LAM*np.sqrt(t), np.maximum(0., 1-erf(x/(2*np.sqrt(t)))/erf(LAM))

def fitted(n, steps, final=.2, save=False):
    """Scaled coordinate z=x/s. Backward solve with frozen coefficients.
    Transport phi independently as a check of front representation.
    """
    if n < 2 or steps < 1 or final <= .04:
        raise ValueError("Use at least two intervals and a positive integration time")
    start = .04
    dt = (final-start)/steps
    z = np.arange(n+1)/n
    s = 2*LAM*np.sqrt(start)
    u = 1-erf(LAM*z)/erf(LAM)
    x = np.arange(2049)*1.5/2048
    # In 1D, a constant extension of the speed preserves affine phi.
    # Store phi at the two ends. Linear interpolation is exact.
    phiL, phiR = -s, 1.5-s
    maxgap = maxfront = 0.
    frames = []
    diag = np.zeros((3,n-1))
    for k in range(steps+1):
        t = start + k*dt
        lset = 1.5*(-phiL)/(phiR-phiL)
        maxgap = max(maxgap,abs(s-lset))
        maxfront = max(maxfront,abs(s-2*LAM*np.sqrt(t)))
        if k == steps or (save and k%max(1,steps//40)==0):
            exact, temp = similarity(t,x)
            fit = np.interp(x, z*s, u, right=0)
            if save:
                frames.append(dict(t=t,s=s,level=lset,exact=exact,
                                   signal=fit[::8].round(7).tolist(),
                                   reference=temp[::8].round(7).tolist()))
        if k == steps:
            break
        v = (4*u[-2]-u[-3])*n/(2*s)
        a = dt*n**2/s**2
        b = dt*z[1:-1]*v*n/(2*s)
        if v < 0 or not np.isfinite(v) or np.max(np.abs(b)) > a:
            raise ArithmeticError("Check the front speed and sign of the frozen stencil")
        diag[0,1:] = -a-b[:-1]
        diag[1] = 1+2*a
        diag[2,:-1] = -a+b[1:]
        rhs = u[1:-1].copy()
        rhs[0] += a-b[0]
        u[1:-1] = solve_banded((1,1),diag,rhs,check_finite=False)
        s += dt*v
        phiL -= dt*v
        phiR -= dt*v
    assert np.isfinite(u).all() and maxgap < 1e-10 and 0 < s < 1.5
    return dict(n=n,steps=steps,dt=dt,time=final,s=s,level=lset,exact=exact,
                front_err=abs(s-exact),max_front_err=maxfront,
                lambda_err=abs(s/(2*np.sqrt(final))-LAM),
                temp_err=np.max(abs(fit-temp)),level_gap=maxgap),frames

def blob(a):
    """Quantize for the browser only. Row 0 is the bottom edge."""
    return base64.b64encode(np.rint(255*np.clip(a,0,1)).astype('uint8')).decode()

def cart(case, method, n, save=False):
    """Square. Nodes in x, cell centers in y. Shadow values extend
    the liquid field through a subcell interface for the sharp methods.
    """
    if case not in ('planar','wave') or method not in ('track','level','enthalpy'):
        raise ValueError("Unknown Cartesian case or method")
    x = np.arange(n+1)/n
    y = (np.arange(n)+.5)/n
    h = 1/n
    j = np.arange(n)
    jm = np.maximum(0,j-1)
    jp = np.minimum(n-1,j+1)
    if case == "planar":
        start = .04
        s0, initial = similarity(start,x)
        s = np.full(n,s0)
        T = np.tile(initial,(n,1))
    else:
        start = 0.
        s = .5+.1*np.sin(2*np.pi*y)
        T = np.maximum(0,1-x/s[:,None])
    steps = 40*math.ceil((.1-start)*n**2/4)
    dt = (.1-start)/steps
    r = dt*n*n
    enthalpy = method == 'enthalpy'
    if enthalpy:
        f = np.clip((s[:,None]-x)*n+.5,0,1)
        H = f + T
        T = np.maximum(H-1,0)
        s = (np.minimum(H,1).sum(1)-.5)*h
    phi = x-s[:,None]
    energy0 = ((T.sum(1)-.5)*h+s).mean()
    Q = 0.
    frames = []
    for k in range(steps+1):
        if k%(steps//40)==0:
            t = start+k*dt
            energy = ((T.sum(1)-.5)*h+s).mean()
            meta = dict(t=t,melt=s.mean(),energy=energy,flux=Q,defect=energy-energy0-Q,
                        spread=np.ptp(s),t_spread=np.ptp(T,axis=0).max())
            if case=="planar":
                ref,field = similarity(t,x)
                meta.update(front_err=np.max(abs(s-ref)), temp_err=np.max(abs(T-field)),exact=ref)
            if save:
                frames.append(dict(**meta, heat=blob(T), curve=s.round(8).tolist()))
        if k==steps:
            break
        Q += dt*n*np.mean(1-T[:,1]-T[:,-2])
        if enthalpy:
            H[:,1:-1] += r*(T[:,:-2]+T[:,2:]+T[jm,1:-1]+T[jp,1:-1]-4*T[:,1:-1])
            T = np.maximum(H-1,0)
            s = (np.minimum(H,1).sum(1)-.5)*h
        else:
            # Last active node is at least h/2 inside the interface.
            m = np.floor(s*n-.5).astype(int)
            if m.min()<1 or m.max()>n-2:
                raise ArithmeticError("Front too close to outer wall")
            q = T[j,m]/(s-x[m])
            if not np.all(np.isfinite(q) & (q>=0)):
                raise ArithmeticError("Outward-only front scheme requires nonnegative speeds")
            inside = np.arange(n+1) <= m[:,None]
            W = np.where(inside,T,q[:,None]*(s[:,None]-x))
            # Nodes just inside the interface enter through the linear extension.
            step = W[:,1:-1]+r*(W[:,:-2]+W[:,2:]+W[jm,1:-1]+W[jp,1:-1]-4*W[:,1:-1])
            T[:,1:-1] = np.where(inside[:,1:-1],step,np.maximum(W[:,1:-1],0))
            slope = (s[jp]-s[jm])*(.5*n)
            if method=='track':
                s = s+dt*q*(1+slope**2)
            elif method=='level':
                # phi=x-s(y) keeps phi_x=1 under an x-constant velocity.
                # Godunov in y for nonnegative normal velocity.
                speed = q*np.sqrt(1+slope**2)
                dm = np.maximum(n*(phi-phi[jm]),0)
                dp = np.minimum(n*(phi[jp]-phi),0)
                phi -= dt*speed[:,None]*np.sqrt(1+np.maximum(dm*dm,dp*dp))
                s = -phi[:,0]
            else:
                raise ValueError(method)
    assert np.isfinite(T).all() and T.min()>-1e-9 and T.max()<=1.000001
    if enthalpy:
        assert abs(meta['defect']) < 1e-10
    if case=='planar':
        assert meta['spread']<1e-12 and meta['t_spread']<1e-12
    return dict(case=case,method=method,n=n,steps=steps,dt=dt,**meta),frames

def ring(method,n,save=False):
    """Unit square with hot walls, an initially solid central disk.
    Polar marker graph moves inward. Enthalpy uses no graph.
    """
    if method not in ('track','enthalpy'):
        raise ValueError("The disk requires tracking or enthalpy")
    h = 1/n
    v = np.arange(n+1)/n
    X,Y = np.meshgrid(v-.5,v-.5)
    D = np.hypot(X,Y)
    count = 4*n
    angles = 2*np.pi*np.arange(count)/count
    sin,cos = np.sin(angles),np.cos(angles)
    angle_index = np.mod(np.arctan2(Y,X)/(2*np.pi),1)*count
    index = np.floor(angle_index).astype(int)
    w = angle_index-index
    idx0,idx1 = index%count,(index+1)%count
    def scatter(a):
        return (1-w)*a[idx0]+w*a[idx1]
    def sample(a,d):
        return map_coordinates(a,[n*(.5+d*sin),n*(.5+d*cos)],order=1,mode='nearest')
    R = np.full(count,.4)
    T = (D>.4).astype(float)
    # The interfacial jump at t=0 is identical in both discretizations.
    H = 2*T
    f = T.copy()
    weights = np.ones(n+1)/n
    weights[[0,-1]] *= .5
    def integrate(a):
        return np.sum(a*weights[:,None]*weights[None,:])
    steps = 40*math.ceil(.05*n*n/4)
    dt = .05/steps
    r = dt*n*n
    E0 = integrate(H) if method=='enthalpy' else integrate(T)+1-np.pi*.4**2
    Q = 0.
    frames = []
    for k in range(steps+1):
        if k%(steps//40)==0:
            if method=='enthalpy':
                area = integrate(f)
                if save:
                    # Visualize liquid fraction 1/2 by the first outward radial crossing.
                    rv = np.arange(4*n+1)/(8*n)
                    line = sample(f,rv[:,None])
                    ix = np.argmax(line>=.5,axis=0)
                    assert ix.min()>0
                    lo = line[ix-1,np.arange(count)]
                    hi = line[ix,np.arange(count)]
                    R = (ix-1+(.5-lo)/(hi-lo))/(8*n)
            else:
                area = 1-np.pi*np.mean(R**2)
            energy = area+integrate(T)
            meta = dict(t=k*dt,melt=area,energy=energy,flux=Q,defect=energy-E0-Q,
                        radius=np.sqrt((1-area)/np.pi))
            if save:
                frames.append(dict(**meta,heat=blob(T),curve=R.round(8).tolist()))
        if k==steps:
            break
        Q += dt*np.sum(4-T[1,1:-1]-T[-2,1:-1]-T[1:-1,1]-T[1:-1,-2])
        if method=='enthalpy':
            H[1:-1,1:-1] += r*(T[2:,1:-1]+T[:-2,1:-1]+T[1:-1,2:]+T[1:-1,:-2]-4*T[1:-1,1:-1])
            f = np.minimum(H,1)
            T = H-f
        else:
            if np.any(R+1.75*h>.5):
                raise ArithmeticError("Radial sampling must stay inside the inscribed circle")
            q = sample(T,R+1.75*h)/(1.75*h)
            if not np.all(np.isfinite(q) & (q>=0)):
                raise ArithmeticError("The radial melt speed must be nonnegative")
            pad = D-scatter(R)
            W = np.where(pad>=.5*h,T,scatter(q)*pad)
            step = W[1:-1,1:-1]+r*(W[2:,1:-1]+W[:-2,1:-1]+W[1:-1,2:]+W[1:-1,:-2]-4*W[1:-1,1:-1])
            T[1:-1,1:-1] = np.where(pad[1:-1,1:-1]>=.5*h,step,np.maximum(W[1:-1,1:-1],0))
            tangent = (np.roll(R,-1)-np.roll(R,1))*count/(4*np.pi)
            R -= dt*q*(1+(tangent/R)**2)
            if R.min()<2*h:
                raise ArithmeticError("Closed front has approached the polar origin")
    assert np.isfinite(T).all() and T.min()>-1e-9 and T.max()<=1.000001
    if method=='enthalpy':
        assert abs(meta['defect']) < 1e-10
    return dict(case='disk',method=method,n=n,steps=steps,dt=dt,**meta),frames

def table(out, name, rows):
    keys = list(dict.fromkeys(k for row in rows for k in row))
    with open(out/name,'w',newline='',encoding='utf8') as f:
        writer = csv.DictWriter(f,fieldnames=keys)
        writer.writeheader()
        writer.writerows(rows)

def run(out):
    out = Path(out)
    out.mkdir(parents=True,exist_ok=True)
    environment = dict(Python=platform.python_version(),NumPy=np.__version__,SciPy=scipy.__version__)
    assert abs(residual(LAM)) < 1e-14
    book = dict(lambda1=float(LAM),n=64)
    verification = []
    print('One-dimensional refinement', flush=True)
    for label, grids in [
          ('space',[(n,m) for m in [40000,80000] for n in [6,12,24]]),
          ('time',[(n,m) for n in [512,1024] for m in [20,40,80,160]]),
          ('profile',[(128,4000)])]:
        prev = None
        for n,m in grids:
            record,frames = fitted(n,m,1 if label=='profile' else .2,label=='profile')
            record['study']=label
            if prev is not None and ((label=='time' and n==prev['n']) or
                                      (label=='space' and m==prev['steps'])):
                record['s_order']=np.log2(prev['front_err']/record['front_err'])
                record['T_order']=np.log2(prev['temp_err']/record['temp_err'])
            prev = record
            if label=='profile':
                book['similarity'] = frames
            verification.append(record)
    assert min(r.get('s_order',5) for r in verification if r['study']=='time')>.98
    assert min(r.get('T_order',5) for r in verification if r['study']=='space')>1.85
    table(out,'refinement.csv',verification)
    print('Two-dimensional comparisons',flush=True)
    runs = []
    time_series = []
    for case in ['planar','wave','disk']:
        book[case] = {}
        for n in (32,64,96):
            methods = ('track','level','enthalpy') if case!='disk' else ('track','enthalpy')
            for method in methods:
                data,frames = (cart(case,method,n,n==64) if case!='disk'
                               else ring(method,n,n==64))
                runs.append(data)
                if n==64:
                    book[case][method] = frames
                    for frame in frames:
                        time_series.append(dict(case=case,method=method,**{k:v for k,v in frame.items()
                                                                   if k not in ['heat','curve']}))
        print(case,flush=True)
    assert all(abs(a['melt']-b['melt'])<1e-12 for a,b in zip(book['planar']['track'],book['planar']['level']))
    assert all(0 <= f['melt'] <= 1 for f in time_series)
    table(out,'comparison.csv',runs)
    table(out,'history.csv',time_series)
    (out/'frames.js').write_text('window.stefanData='+json.dumps(book,allow_nan=False,separators=(',',':'))+';\n',encoding='utf8')
    (out/'versions.json').write_text(json.dumps(environment,indent=2),encoding='utf8')
    print('Completed', environment, flush=True)

if __name__=='__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('outdir', nargs='?',default='results')
    run(p.parse_args().outdir)
