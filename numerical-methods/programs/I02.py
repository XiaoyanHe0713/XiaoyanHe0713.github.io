import numpy as np
h = 10.0**(-np.arange(1, 19))
central = (np.exp(1+h)-np.exp(1-h))/(2*h)
cs = np.exp(1+1j*h).imag/h
err = abs(central-np.e)
print(h[err.argmin()], err.min(), abs(cs[-1]-np.e))
assert err.min() < 1e-8 and central[-1] == 0
assert abs(cs[-1]-np.e) < 1e-13
assert np.imag(abs(1+1j*h[-1])) == 0
assert 1+h[-1] == 1-h[-1] == 1.0
assert np.nextafter(1., 0.) == 1.-2.**-53
