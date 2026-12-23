import numpy as np
n = 31
x = np.arange(1, n+1)/(n+1)
A = (n+1)**2*(2*np.eye(n)-np.eye(n,k=1)-np.eye(n,k=-1))
u = np.linalg.solve(A, np.ones(n))
w = np.linalg.solve(np.eye(n)+0.02*A, u)
err = np.max(np.abs(u-x*(1-x)/2))
print(err, np.linalg.norm(w)/np.linalg.norm(u))
assert err < 1e-13 and np.linalg.norm(w) < np.linalg.norm(u)
assert np.linalg.norm(w) <= np.linalg.norm(u)/(1+0.02*np.linalg.eigvalsh(A)[0]) + 1e-13
