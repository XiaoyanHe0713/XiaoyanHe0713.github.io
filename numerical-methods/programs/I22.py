import numpy as np
def lap(n):
    return (n+1)**2*(2*np.eye(n)-np.eye(n, k=-1)-np.eye(n, k=1))
def F(A, u):
    return A@u + u**3
m, n = 7, 15
A, C = lap(n), lap(m)
i = np.arange(1, n+1)[:, None]
j = np.arange(1, m+1)
P = np.maximum(0., 1-abs(i-2*j)/2)
R = P.T/2
star = np.sin(np.pi*i[:, 0]/(n+1))
f = F(A, star)
assert np.linalg.norm(R@A-C@np.eye(n)[1::2]) < 1e-12
def smooth(v):
    for _ in range(2):
        v = v+(2/3)*(f-F(A,v))/(np.diag(A)+3*v*v)
    return v
def cycle(v, tau):
    v = smooth(v)
    u = v[1::2]
    g = R@f
    if tau:
        g = F(C,u) + R@(f-F(A,v))
    w = u.copy()
    for _ in range(12):
        defect = g-F(C,w)
        if np.linalg.norm(defect) < 1e-11:
            break
        w += np.linalg.solve(C+np.diag(3*w*w), defect)
    assert np.linalg.norm(g-F(C,w)) < 1e-10
    return smooth(v+P@(w-u))
drift = [np.linalg.norm(cycle(star,t)-star) for t in [True,False]]
v = np.zeros(n)
for _ in range(8):
    v = cycle(v, True)
print(drift, np.linalg.norm(v-star))
assert drift[0] < 1e-12 < drift[1] and np.linalg.norm(v-star) < 1e-5
