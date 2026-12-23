import numpy as np
n = 20
A = np.diag(np.full(n, 2.1)) - np.eye(n, k=1) - np.eye(n, k=-1)
star = np.linspace(0.1, 1.0, n)
b = A @ star
x = np.zeros(n)
r = b.copy()
p = r.copy()
for k in range(1, 2*n+1):
    w = A @ p
    assert p @ w > 0
    old = r @ r
    a = old / (p @ w)
    x += a*p
    r -= a*w
    e = star - x
    t = np.linalg.norm(b - A @ x)
    print(k, t, np.linalg.norm(r), np.sqrt(e @ A @ e))
    if t < 1e-11:
        break
    p = r + (r @ r / old)*p
assert t < 1e-11
