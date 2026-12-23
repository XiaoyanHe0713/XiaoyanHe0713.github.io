import numpy as np
L = 4
N = 2**L
def w(j):
    a = np.zeros(N+1)
    a[::2**(L-j)] = 2.**(-j)
    a[[0, -1]] *= .5
    return a
S = np.zeros((N+1, N+1))
used = S.astype(bool)
for s, sign in [(4, 1), (3, -1)]:
    for i in range(s+1):
        W = np.outer(w(i), w(s-i))
        S += sign*W
        used |= W != 0
T = np.outer(w(3), w(3))
for W, mask in [(S, used), (T, T != 0)]:
    assert mask.sum() == 81 and abs(W.sum()-1) < 1e-12
    x, y = np.array(np.where(mask))/N
    errors = [W[mask] @ (x*x+y*y)-2/3, W[mask] @ abs(x-y)-1/3]
    expected = [1/768, 1/96] if W is S else [1/192, 1/384]
    assert np.max(abs(np.array(errors)-expected)) < 1e-12
    print(*errors)
