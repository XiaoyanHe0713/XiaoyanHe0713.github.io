import numpy as np
a,b,n = 1.7,1.,96
t = 2*np.pi*np.arange(n)/n
x,y = a*np.cos(t), b*np.sin(t)
nx,ny = b*np.cos(t), a*np.sin(t)
dx,dy = x[:,None]-x, y[:,None]-y
K = (dx*nx+dy*ny)/(n*(dx*dx+dy*dy+np.eye(n)))
np.fill_diagonal(K,-a*b/(2*n*(nx*nx+ny*ny)))
mu = np.linalg.solve(K-.5*np.eye(n),x*x-y*y)
assert np.linalg.norm((K-.5*np.eye(n))@mu-(x*x-y*y),np.inf) < 1e-11
dx,dy = .3-x, .2-y
u = ((dx*nx+dy*ny)/(n*(dx*dx+dy*dy))) @ mu
print(u,np.max(abs(K.sum(axis=1)+.5)))
assert abs(u-.05) < 1e-10 and np.max(abs(K.sum(axis=1)+.5)) < 1e-10
