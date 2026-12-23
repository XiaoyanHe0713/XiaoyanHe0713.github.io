import numpy as np
t = np.linspace(-1, 1, 31)
star = np.array([2., -1.])
for gap in [1e-2, 1e-5, 1e-8]:
    A = np.column_stack([np.ones_like(t), 1+gap*t])
    b = A @ star
    Q, R = np.linalg.qr(A)
    x = np.linalg.solve(R, Q.T @ b)
    loss = np.linalg.norm(Q.T @ Q - np.eye(2))
    print(gap, np.linalg.cond(A), np.linalg.norm(x-star), loss)
    assert loss < 1e-12 and np.linalg.norm(A@x-b) < 1e-12
    assert np.linalg.norm(A-Q@R) < 1e-12
    assert abs(abs(R[1, 1])-gap*np.linalg.norm(t)) < 1e-12
