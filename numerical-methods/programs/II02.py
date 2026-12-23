import numpy as np
for n in (15, 16):
    j = np.arange(n)
    k = np.rint(np.fft.fftfreq(n)*n)
    d = 1j*k
    u = np.cos(4*np.pi*j/n)
    if n % 2 == 0:
        d[n//2] = 0
        u += 0.25*(-1.)**j
    c = np.fft.fft(u)
    f = np.fft.ifft(k**2*c).real
    assert abs(f.mean()) < 1e-12
    v = np.zeros(n, complex)
    v[1:] = np.fft.fft(f)[1:]/k[1:]**2
    gap = np.max(abs(f+np.fft.ifft(d*d*c)))
    print(n, gap)
    assert abs(gap-(16 if n == 16 else 0)) < 1e-11
    assert np.max(abs(u-np.fft.ifft(v))) < 1e-12
