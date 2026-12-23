import numpy as np
from scipy.linalg import expm
ze, zi = -1+1.5j, 4j
stage = (1+ze/2)/(1-zi/2)
assert abs(1+ze+ze**2/2) < 1 and abs((1+zi/2)/(1-zi/2)) <= 1+1e-14
assert abs(abs(1+(ze+zi)*stage)-3.625/np.sqrt(5)) < 1e-14
A = np.diag([-1.,-4.])
for B in (np.diag([.2,-.5]), np.array([[0.,-2.],[2.,0.]])):
    exact = expm(A+B)
    for n in (10,20,40,80):
        X, Y = expm(A/(2*n)), expm(B/n)
        err = np.array([np.linalg.norm(np.linalg.matrix_power(P,n)-exact)
                        for P in (Y@X@X,X@Y@X)])
        if n == 40:
            old = err
    if np.linalg.norm(A@B-B@A)==0:
        print(err)
        assert max(err) < 1e-12
    else:
        p = np.log2(old/err)
        print(p)
        assert max(abs(p-[1,2])) < .08
