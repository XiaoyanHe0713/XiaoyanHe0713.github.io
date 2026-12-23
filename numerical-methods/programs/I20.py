import numpy as np
def residual(x):
    return np.array([x, 1+x*x])
x, lam, rejected = 2., 2., 0
for k in range(200):
    r = residual(x)
    J = np.array([1., 2*x])
    g = J @ r
    if abs(g) < 1e-6:
        break
    s = -g/(J@J+lam)
    pred = s*s*(J@J + 2*lam)
    actual = -s*(2*x+s)*(3+x*x+(x+s)**2)
    assert pred > 0
    ratio = actual/pred
    if ratio > 0.1:
        x += s
        if ratio > 0.75:
            lam *= .5
    else:
        rejected += 1
        lam *= 4
print(x, np.linalg.norm(residual(x)), rejected)
assert abs(x) < 1e-6 and np.linalg.norm(residual(x)) >= 1
