import numpy as np
t = 10.0**np.arange(-12, -3)
z = t.copy()
for k in range(4):
    z -= (z**3 + z - t)/(3*z*z + 1)
assert np.max(np.abs((z**3 + z - t)/t)) < 1e-14
for branch, rate in [(z, 1), (np.cbrt(t), 1/3)]:
    slope = np.polyfit(np.log(t), np.log(branch), 1)[0]
    print(slope)
    assert abs(slope - rate) < 1e-7
