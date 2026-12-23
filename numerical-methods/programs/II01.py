import numpy as np
n = 27
j = np.arange(n)
h = 2*np.pi/n
x = h*j
u, v = 1+np.cos(x), 2+np.sin(x)
w = h*np.fft.ifft(np.fft.fft(u)*np.fft.fft(v)).real
direct = np.array([h*(u @ v[(k-j) % n]) for k in j])
err = max(np.max(abs(w-direct)), np.max(abs(w-4*np.pi-np.pi*np.sin(x))))
print(err)
assert err < 1e-12
