import numpy as np
n = 32
I = np.eye(n)
A = 2*I-np.eye(n,k=1)-np.eye(n,k=-1)
L = np.linalg.cholesky(A)
P = np.repeat(np.eye(4), n//4, axis=0)
for pad in [0, 2, 5]:
    B = np.zeros_like(A)
    for R in [I[:n//2+pad], I[n//2-pad:]]:
        B += R.T @ np.linalg.solve(R@A@R.T, R)
    for coarse in [False, True]:
        if coarse:
            B += P @ np.linalg.solve(P.T@A@P, P.T)
        lam = np.linalg.eigvalsh(L.T@B@L)
        print(pad, coarse, lam[-1]/lam[0])
        assert lam[0] > 0 and lam[-1] <= 3+1e-10
