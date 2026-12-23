import numpy as np
t = np.array([-1., 0., 1.])
b = np.array([1., 2., 6.])
B = np.column_stack((np.ones(3), t))
w = np.array([1., 4., 1.])
Q, R = np.linalg.qr(np.sqrt(w)[:, None]*B)
c = np.linalg.solve(R, Q.T @ (np.sqrt(w)*b))
residual = b - B @ c
print(c, B.T @ (w*residual))
assert np.linalg.norm(B.T @ (w*residual)) < 1e-12
assert np.linalg.norm(c - [2.5, 2.5]) < 1e-12
assert abs(residual @ (w*residual) - 3) < 1e-12
