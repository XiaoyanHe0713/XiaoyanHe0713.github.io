import numpy as np
from scipy.linalg import expm
n, h = 12, .15
d = -np.arange(n,dtype=float)**2
exact = np.r_[h,np.expm1(h*d[1:])/d[1:]]
for m in (3,6,n):
    V = np.zeros((n,m))
    V[:,0] = 1/np.sqrt(n)
    for j in range(1,m):
        v = d*V[:,j-1]
        Q = V[:,:j]
        for _ in range(2):
            v -= Q @ (Q.T @ v)
        length = np.linalg.norm(v)
        assert length > 100*np.finfo(float).eps*np.max(abs(d))
        V[:,j] = v/length
    assert np.linalg.norm(V.T@V-np.eye(m)) < 1e-12
    C = np.zeros((m+1,m+1))
    C[:m,:m] = V.T @ (d[:,None]*V)
    C[0,m] = np.sqrt(n)
    u = V @ expm(h*C)[:m,m]
    err = np.linalg.norm(u-exact)
    print(m,err)
assert err < 1e-12
