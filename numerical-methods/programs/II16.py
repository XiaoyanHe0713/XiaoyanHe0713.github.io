import numpy as np
N, p, q = 24, 2, 19
j = np.arange(1,N)
S = np.diag(np.ones(N-2),1)
D = N**2*(S+S.T-2*np.eye(N-1))
U = np.outer(np.sin(p*np.pi*j/N),np.sin(q*np.pi*j/N))
a = .005
L = np.eye(N-1)-a*D
R = np.eye(N-1)+a*D
W = np.linalg.solve(L,U@R)
V = np.linalg.solve(L,(R@W).T).T
z = -4*a*N**2*np.sin(np.pi*np.array([p,q])/(2*N))**2
g = np.prod((1+z)/(1-z))
print(np.linalg.norm(W)/np.linalg.norm(U),g)
assert np.linalg.norm(V-g*U) < 1e-11 and abs(g) <= 1
