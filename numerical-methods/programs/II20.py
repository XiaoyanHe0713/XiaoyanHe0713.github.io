import numpy as np
N, lam = 160, .2
x = (np.arange(N)+.5)/N
u0 = np.where((x>.2)&(x<.6),1.,-.5)
def tv(u):
    return sum(abs(u-np.roll(u,1)))
def step(u,limited):
    a = u-np.roll(u,1)
    b = np.roll(a,-1)
    s = limited*.5*(np.sign(a)+np.sign(b))*np.minimum(abs(a),abs(b))
    l,r = u+s/2,np.roll(u-s/2,-1)
    flux = .5*np.maximum(np.maximum(l,0.)**2,np.minimum(r,0.)**2)
    return u-lam*(flux-np.roll(flux,1))
for limited in (0,1):
    u = u0.copy()
    for j in range(80):
        v = .5*(u+step(step(u,limited),limited))
        assert tv(v) <= tv(u)+1e-11
        assert -.5-1e-12 <= min(v) and max(v) <= 1+1e-12
        u = v
    print(limited,u.mean(),tv(u),max(abs(u-np.roll(u,1))))
    assert abs(u.mean()-u0.mean()) < 1e-12
