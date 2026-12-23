import numpy as np
X = np.array([[0.,0.],[1.,0.],[1.,1.],[0.,1.],[.5,.5]])
K, M = np.zeros((5,5)), np.zeros((5,5))
for i in range(4):
    v = [i,(i+1)%4,4]
    C = np.column_stack([np.ones(3), X[v]])
    area = abs(np.linalg.det(C))/2
    B = np.linalg.inv(C)[1:]
    K[np.ix_(v,v)] += area*(B.T@B)
    M[np.ix_(v,v)] += area*(np.eye(3)+1)/12
assert abs(K[4]@(1+2*X[:,0]-X[:,1])) < 1e-13
u = np.eye(5)[:,4]
for H in (M,np.diag(M.sum(axis=1))):
    assert np.allclose(H@np.ones(5),M@np.ones(5))
    assert .01*np.linalg.eigvals(np.linalg.solve(H,K)).real.max() <= 2
    y = u-.01*np.linalg.solve(H,K@u)
    print(y[4],sum(M@y))
    assert abs(sum(M@(y-u))) < 1e-13
