import numpy as np
n = 24
A = np.eye(n)-np.eye(n, k=-1)
b = np.eye(n)[:, 0]
for m in [3, 12, 24]:
    x = np.zeros(n)
    for cycle in range(n//m):
        r = b-A@x
        beta = np.linalg.norm(r)
        assert beta > 0
        Q = np.zeros((n, m+1))
        H = np.zeros((m+1, m))
        Q[:, 0] = r/beta
        for j in range(m):
            w = A @ Q[:, j]
            for i in range(j+1):
                H[i,j] = Q[:, i] @ w
                w -= H[i,j]*Q[:, i]
            H[j+1,j] = np.linalg.norm(w)
            if j+1 < m:
                assert H[j+1,j] > 1e-14
                Q[:, j+1] = w/H[j+1,j]
        y = np.linalg.lstsq(H, beta*np.eye(m+1)[:, 0], rcond=None)[0]
        x += Q[:, :m] @ y
    err = np.linalg.norm(b-A@x)
    print(m, err)
    assert err <= 1 and (m < n or err < 1e-12)
