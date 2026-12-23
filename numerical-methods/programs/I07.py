import numpy as np
from math import comb
from scipy.interpolate import BarycentricInterpolator
n = 20
x = np.linspace(-1, 1, 4001)
def f(t):
    return 1/(1 + 16*t*t)
errors = []
for grid, t in enumerate([np.linspace(-1, 1, n+1), np.cos(np.pi*np.arange(n+1)/n)]):
    w = (-1.)**np.arange(n+1)
    if grid == 0:
        w *= np.array([comb(n,j) for j in range(n+1)], dtype=float)
    else:
        w[[0,-1]] *= 0.5
    interp = BarycentricInterpolator(t, f(t), wi=w)
    assert np.array_equal(interp(t), f(t))
    y = interp(x)
    errors.append(np.max(abs(y-f(x))))
print(errors)
assert errors[1] < errors[0]/10
