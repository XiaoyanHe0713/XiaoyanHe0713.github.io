import numpy as np
n = 10
A = 4*np.eye(n)-np.eye(n,k=-1)-1.5*np.eye(n,k=1)
b = np.arange(1., n+1)
norm = np.linalg.norm
r = b.copy()
p = r.copy()
x1 = np.zeros(n)
for k in range(2*n):
    v = A @ p
    rho = b @ r
    assert abs(rho) > 1e-14*norm(b)*norm(r)
    assert abs(b@v) > 1e-14*norm(b)*norm(v)
    a = rho/(b@v)
    s = r-a*v
    x1 += a*p
    if norm(b-A@x1) < 1e-10:
        break
    t = A @ s
    assert abs(t@s) > 1e-14*norm(t)*norm(s)
    omega = (t@s)/(t@t)
    x1 += omega*s
    r = s-omega*t
    if norm(b-A@x1) < 1e-10:
        break
    beta = ((b@r)/rho)*(a/omega)
    p = r+beta*(p-omega*v)
assert norm(b-A@x1) < 1e-10
V = np.zeros((n,n+1))
Z = np.zeros((n,n))
H = np.zeros((n+1,n))
g = np.zeros(n+1)
beta = g[0] = norm(b)
V[:,0] = b/beta
for j in range(n):
    z = V[:,j]/4
    if j % 2:
        z += (V[:,j]-A@z)/4
    Z[:,j] = z
    w = A @ z
    for _ in range(2):
        for i in range(j+1):
            c = V[:,i] @ w
            H[i,j] += c
            w -= c*V[:,i]
    H[j+1,j] = norm(w)
    y = np.linalg.lstsq(H[:j+2,:j+1],g[:j+2],rcond=None)[0]
    x = Z[:,:j+1] @ y
    err = norm(b-A@x)
    if err < 1e-10:
        break
    assert np.linalg.norm(w) > 1e-14
    V[:,j+1] = w/np.linalg.norm(w)
print(k+1, norm(b-A@x1), j+1, err)
assert err < 1e-10
