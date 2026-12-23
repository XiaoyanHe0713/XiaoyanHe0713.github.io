import numpy as np
for n in (32, 128):
    x = 2*np.pi*np.arange(n)/n
    u = np.cos(3*x) + 0.5*np.cos(35*x)
    a = np.fft.fft(u)/n
    energy = np.mean(u*u)
    print(n, energy, abs(a[3]))
    assert abs(energy - np.sum(abs(a)**2)) < 1e-13
    expected = 1.125 if n == 32 else 0.625
    assert abs(energy - expected) < 1e-13
    assert abs(a[3] - (0.75 if n == 32 else 0.5)) < 1e-13
