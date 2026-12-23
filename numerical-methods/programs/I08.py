import numpy as np
from scipy.interpolate import CubicSpline
t = np.linspace(0, 1, 6)
x = np.linspace(0, 1, 301)
for bc in ['natural', ((1, 0.), (1, 3.))]:
    s = CubicSpline(t, t**3, bc_type=bc)
    errors = [np.max(abs(s(x, j)-ref))
              for j, ref in enumerate((x**3, 3*x*x, 6*x))]
    print(errors)
    assert np.max(abs(s(t)-t**3)) < 1e-13
    if bc == 'natural':
        assert errors[2] > 5
    else:
        assert max(errors) < 1e-11
