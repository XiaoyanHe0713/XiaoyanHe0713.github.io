import numpy as np
for n in [2, 4, 8, 16]:
    j = np.arange(1, n)
    d = j/np.sqrt(4*j*j-1)
    x, V = np.linalg.eigh(np.diag(d, 1)+np.diag(d, -1))
    w = 2*V[0]**2
    assert w.min() > 0
    for k in range(2*n):
        assert abs(w @ x**k - (1+(-1)**k)/(k+1)) < 1e-12
    print(n, abs(w @ np.sqrt(1+x) - 4*np.sqrt(2)/3))
