import numpy as np
n = 6
D = np.diff(np.eye(n), axis=0)
c = np.ones(n)/np.sqrt(n)
K = np.zeros((n+1, n+1))
K[:n, :n] = D.T @ D
K[-1, :n] = K[:n, -1] = c
b = np.r_[np.arange(1., n+1)**2, 0.]
beta = np.linalg.norm(b)
Q = np.zeros((n+1, n+2))
Q[:, 0] = b/beta
T = np.zeros((n+2, n+1))
for j in range(n+1):
    w = K @ Q[:, j]
    if j:
        T[j-1,j] = T[j,j-1]
        w -= T[j-1,j]*Q[:, j-1]
    T[j,j] = Q[:, j] @ w
    w -= T[j,j]*Q[:, j]
    T[j+1,j] = np.linalg.norm(w)
    g = np.zeros(j+2)
    g[0] = beta
    y = np.linalg.lstsq(T[:j+2, :j+1], g, rcond=None)[0]
    x = Q[:, :j+1] @ y
    res = np.linalg.norm(b-K@x)
    if res < 1e-9 or T[j+1,j] < 1e-14:
        break
    Q[:, j+1] = w/T[j+1,j]
print(j+1, res, x[-1])
assert res < 1e-9 and abs(c @ x[:n]) < 1e-9
assert abs(x[-1] - c @ b[:n]) < 1e-9
