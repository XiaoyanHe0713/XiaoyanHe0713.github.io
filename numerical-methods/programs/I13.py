import numpy as np
for n in [32, 64, 128]:
    d = np.arange(1., n+1)
    H = 2*np.eye(n) - 0.5*(np.eye(n, k=1)+np.eye(n, k=-1))
    A = d[:, None]*H*d
    b = A @ np.ones(n)
    s = 1/np.diag(A)
    x = np.zeros(n)
    r = b.copy()
    p = s*r
    rho = r @ p
    for k in range(1, n+1):
        w = A @ p
        assert rho > 0 and p @ w > 0
        a = rho/(p @ w)
        x += a*p
        r -= a*w
        rel = np.linalg.norm(b-A@x)/np.linalg.norm(b)
        if rel < 1e-10:
            break
        z = s*r
        new = r @ z
        p = z + (new/rho)*p
        rho = new
    print(n, k, rel)
    assert rel < 1e-10 and k <= 25
