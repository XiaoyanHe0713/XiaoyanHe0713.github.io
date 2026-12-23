import numpy as np
N = 80
x = np.arange(1,N)/N
M = np.diag(np.ones(N-2),1)
T = N*N*(2*np.eye(N-1)-M-M.T)
def R(u):
    return T@u-np.exp(u)
peaks = []
for a in (.75,5.5):
    u = 2*np.log(np.cosh(a/2)/np.cosh(a*(x-.5)))
    for k in range(25):
        r = R(u)
        if np.linalg.norm(r,np.inf) < 1e-9:
            break
        d = np.linalg.solve(T-np.diag(np.exp(u)),-r)
        s = 1.
        while np.linalg.norm(R(u+s*d)) > (1-1e-4*s)*np.linalg.norm(r):
            s *= .5
            assert s > 1e-12
        u += s*d
    peaks.append(max(u))
    assert np.max(abs(R(u))) < 1e-9
reference = []
for lo, hi in ((0., 2.), (2., 10.)):
    def mismatch(a):
        return 2*a*a/np.cosh(a/2)**2-1
    assert mismatch(lo)*mismatch(hi) < 0
    for _ in range(55):
        mid = (lo+hi)/2
        if mismatch(mid)*mismatch(lo) > 0:
            lo = mid
        else:
            hi = mid
    reference.append(2*np.log(np.cosh((lo+hi)/4)))
print(peaks, reference, np.abs(np.subtract(peaks, reference)))
assert np.max(np.abs(np.subtract(peaks, reference))) < .02
assert peaks[0] < 1 and peaks[1] > 3
