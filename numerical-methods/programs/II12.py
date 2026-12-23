import numpy as np
from scipy.sparse import diags, eye, kron
from scipy.sparse.linalg import spsolve
for N in (12, 24, 48):
    n = N-1
    x = np.arange(1,N)/N
    v = np.kron(np.sin(np.pi*x), np.sin(2*np.pi*x))
    f = 5*np.pi**2*v
    E = eye(n)
    S = diags([np.ones(n-1),np.ones(n-1)],[-1,1])
    A = kron(E,S)+kron(S,E)
    B = kron(S,S)
    L = N**2*(4*eye(n*n)-A)
    M = N**2*(20*eye(n*n)-4*A-B)/6
    err = np.array([max(abs(spsolve(H.tocsr(),b)-v))
                    for H,b in ((L,f),(M,f),(M,(8*f+A@f)/12))])
    if N > 12:
        p = np.log2(old/err)
        print(N,p)
    old = err
assert max(abs(p-[2,2,4])) < .1
