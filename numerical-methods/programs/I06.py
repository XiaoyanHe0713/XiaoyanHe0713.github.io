import numpy as np
A = np.diag([1., 1e-3, 1e-8])
star = np.ones(3)
b = A @ star + [0, 0, 1e-5]
U, s, Vt = np.linalg.svd(A, full_matrices=False)
errors = []
for tol in [1e-2, 1e-6, 1e-10]:
    keep = s > tol
    x = Vt[keep].T @ ((U[:, keep].T @ b)/s[keep])
    errors.append(np.linalg.norm(x-star))
    print(keep.sum(), np.linalg.norm(A@x-b), errors[-1])
assert np.argmin(errors) == 1
assert np.allclose(errors, [np.sqrt(2.), 1., 1000.], rtol=1e-12, atol=1e-12)
