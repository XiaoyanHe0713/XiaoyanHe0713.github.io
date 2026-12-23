import numpy as np
def f(y):
    r = y[:2]
    return np.r_[y[2:], -r/np.linalg.norm(r)**3]
y0 = np.array([0.4,0,0,2.])
for tol in (1e-5, 1e-7, 1e-9):
    y = y0.copy()
    h, t, stop = 0.1, 0., 2*np.pi
    good = bad = 0
    energy_drift = momentum_drift = 0.
    while t < stop:
        h = min(h, stop-t)
        assert t+h > t and good+bad < 200000
        a = f(y)
        b = f(y+h*a/2)
        c = f(y+3*h*b/4)
        u = y+h*(2*a+3*b+4*c)/9
        v = y+h*(7*a+6*b+8*c+3*f(u))/24
        E = max(abs(u-v)/(tol*(1+np.maximum(abs(y),abs(u)))))
        assert np.isfinite(E)
        if E <= 1:
            t, y, good = t+h, u, good+1
            r, vel = y[:2], y[2:]
            energy_drift = max(energy_drift, abs(.5*(vel@vel)-1/np.linalg.norm(r)+.5))
            momentum_drift = max(momentum_drift, abs(y[0]*y[3]-y[1]*y[2]-.8))
        else:
            bad += 1
        h *= np.clip(.9*max(E,1e-18)**(-1/3),.2,4.)
    err = np.linalg.norm(y-y0)
    print(tol, good, bad, err, energy_drift, momentum_drift)
assert err < 5e-5
