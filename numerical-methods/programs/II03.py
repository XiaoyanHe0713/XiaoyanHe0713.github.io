import numpy as np
for n in (8, 16, 32):
    j = np.arange(n+1)
    x = np.cos(np.pi*j/n)
    w = (-1.)**j
    w[[0, -1]] *= 0.5
    eye = np.eye(n+1)
    D = (w[None, :]/w[:, None])/(x[:, None]-x[None, :]+eye)
    D -= np.diag(D.sum(axis=1))
    assert np.max(abs(D@x-1)) < 1e-11
    A, b = eye-D@D, x*x-2
    A[0], A[-1] = D[0], eye[-1]
    b[0], b[-1] = np.e+2, 1+np.exp(-1)
    y = np.linalg.solve(A,b)
    err = np.max(abs(y-np.exp(x)-x*x))
    print(n, err, np.max(abs(A@y-b)))
    if n >= 16:
        assert err < 2e-9
