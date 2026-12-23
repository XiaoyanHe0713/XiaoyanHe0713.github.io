import numpy as np
from numpy.polynomial.chebyshev import chebval
for n in (6, 10, 16):
    J = np.zeros((n+2,n+2))
    J[1,0] = 1
    for k in range(1,n+1):
        J[k+1,k] = 1/(2*(k+1))
        if k > 1:
            J[k-1,k] = -1/(2*(k-1))
    J[0] = -((-1.)**np.arange(1,n+2)) @ J[1:]
    G = J @ J[:,:n]
    G[:2] -= G.sum(axis=0)/2
    A = np.eye(n)+G[:n]
    b = np.zeros(n)
    b[0] = -np.cos(1)
    v = np.linalg.solve(A,b)
    coeff = G @ v
    coeff[0] += np.cos(1)
    x = np.linspace(-1,1,201)
    err = np.max(abs(chebval(x,coeff)-np.cos(x)))
    residual = coeff.copy()
    residual[:n] += v
    print(n, np.linalg.cond(A), err, np.max(abs(A@v-b)), np.sum(abs(residual)))
assert err < 1e-12
