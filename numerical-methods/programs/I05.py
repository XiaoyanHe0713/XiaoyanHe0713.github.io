import numpy as np
for q in [0.5, 0.95, 0.995]:
    v = np.ones(2)
    for k in range(25):
        v *= [1, q]
        v /= np.linalg.norm(v)
    print(q, v[1]/v[0])
    assert abs(v[1]/v[0]-q**25) < 1e-13
A = np.array([[2., 1.], [1e-10, 2.]])
shifts = abs(np.linalg.eigvals(A)-2)
assert np.max(abs(shifts-1e-5)) < 1e-11
v = np.array([1., 1e-5])
assert np.linalg.norm(A @ v - (2+1e-5)*v) < 1e-14
