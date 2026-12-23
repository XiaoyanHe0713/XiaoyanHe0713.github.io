import numpy as np
from scipy.sparse.linalg import LinearOperator, gmres
N = 16
a = 1+(np.arange(N)+.5)/N
E = np.diag(a[1:-1],1)
K = N**2*(np.diag(a[:-1]+a[1:])-E-E.T)
lam,V = np.linalg.eigh(K)
p = V[:,0]/V[:,0].sum()
phi = p/p.max()
print(lam[0],lam[0]/(p@phi))
u = 12*phi
gaps = []
for k in (1e-3,5e-4,2.5e-4):
    w = np.linalg.solve(np.eye(N-1)+k*K,u+k*u*u)
    v = w.copy()
    def residual(v):
        return v-u+k*(K@v-v*v)
    for j in range(8):
        r = residual(v)
        if np.linalg.norm(r) < 1e-11:
            break
        J = LinearOperator(K.shape,matvec=lambda d:d+k*(K@d-2*v*d))
        d,flag = gmres(J,-r,rtol=1e-10,atol=0,restart=N-1)
        assert flag==0 and np.linalg.norm(J@d+r) < 1e-8*np.linalg.norm(r)
        v += d
    assert np.linalg.norm(residual(v)) < 1e-11
    assert np.linalg.norm((np.eye(N-1)+k*K)@(v-w)-k*(v-u)*(v+u)) < 2e-11
    gaps.append(max(abs(v-w)))
print(gaps)
assert 3.7 < gaps[1]/gaps[2] < 4.3
