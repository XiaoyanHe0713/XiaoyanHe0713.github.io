import numpy as np
n = 63
omega = 2/3
for j in [1, 32, 63]:
    theta = j*np.pi/(n+1)
    v = np.sin(theta*np.arange(1, n+1))
    u = v.copy()
    for k in range(4):
        z = np.pad(u, 1)
        u = (1-omega)*u + omega*(z[:-2]+z[2:])/2
    ratio = np.linalg.norm(u)/np.linalg.norm(v)
    print(j, ratio)
    assert abs(ratio-(1-omega*(1-np.cos(theta)))**4) < 1e-12
