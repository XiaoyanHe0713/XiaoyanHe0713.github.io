import numpy as np
s = np.array([-1.,0.,2.])
V = s[None,:]**np.arange(3)[:,None]
w = np.linalg.solve(V,[0,1,0])
def D(h):
    return w @ np.exp(h*s)/h
errs = []
for h in (.1,.05,.025,.0125):
    raw = D(h)
    extrap = (4*D(h/2)-raw)/3
    errs.append(abs(extrap-1))
    print(h,abs(raw-1),errs[-1])
assert np.allclose(w,[-2/3,1/2,1/6])
assert 7.8 < errs[-2]/errs[-1] < 8.3
