import numpy as np
m = 12
A = 2*np.eye(m+1)
A[0, 0] = m+1
A[1:, 0] = A[0, 1:] = -1
b = np.arange(1., m+2)
counts = []
for p in [np.arange(m+1), np.roll(np.arange(m+1), -1)]:
    L = np.linalg.cholesky(A[np.ix_(p, p)])
    x = np.empty_like(b)
    x[p] = np.linalg.solve(L.T, np.linalg.solve(L, b[p]))
    counts.append(np.count_nonzero(abs(L) > 1e-13))
    assert np.linalg.norm(L @ L.T - A[np.ix_(p, p)]) < 1e-12
    assert np.linalg.norm(b-A@x) < 1e-10
print(counts)
assert counts == [91, 25]
