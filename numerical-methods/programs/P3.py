import numpy as np
m = 8
a, b = 2., 18.
def cheb(x):
    u, v = np.ones_like(x), x
    for j in range(1, m):
        u, v = v, 2*x*v-u
    return v
xi = np.cos(np.pi*np.arange(m+1)/m)
t = (a+b-(b-a)*xi)/2
d = cheb((a+b)/(b-a))
values = cheb((a+b-2*t)/(b-a))/d
print(np.max(np.abs(values)))
assert np.max(np.abs(values*d-(-1.)**np.arange(m+1))) < 1e-12
rho = (np.sqrt(b)-np.sqrt(a))/(np.sqrt(b)+np.sqrt(a))
assert abs(1/d - 2*rho**m/(1+rho**(2*m))) < 1e-14
