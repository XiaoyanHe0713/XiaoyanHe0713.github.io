import numpy as np
N, mode, steps, nu = 96, 8, 40, .6
theta = 2*np.pi*mode/N
v = np.exp(1j*theta*np.arange(N))
amps = []
for method in range(3):
    u = v.copy()
    for j in range(steps):
        l,r = np.roll(u,1), np.roll(u,-1)
        if method == 0:
            u = (1-nu)*u+nu*l
        else:
            u = u-.5*nu*(r-l)+(method==2)*.5*nu**2*(r-2*u+l)
    z = np.vdot(v,u)/N*np.exp(1j*steps*nu*theta)
    factors = [1-nu+nu*np.exp(-1j*theta), 1-1j*nu*np.sin(theta),
               1-1j*nu*np.sin(theta)+nu**2*(np.cos(theta)-1)]
    assert abs(z-(factors[method]*np.exp(1j*nu*theta))**steps) < 1e-11
    amps.append(abs(z))
    print(method,abs(z),np.angle(z))
assert amps[0] < amps[2] < 1 < amps[1]
