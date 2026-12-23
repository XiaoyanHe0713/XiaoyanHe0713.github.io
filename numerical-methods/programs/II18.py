import numpy as np
n,a,nu = 80,.6,.003
h = 1/n
k = .8/(a/h+2*nu/h**2)
x = (np.arange(n)+.5)*h
u = .1+np.exp(-100*(x-.35)**2)
m0 = h*sum(u)
budget = 0.
for j in range(120):
    F = np.r_[.15, a*u[:-1]-nu*np.diff(u)/h, a*u[-1]]
    budget += k*(F[0]-F[-1])
    u -= k*np.diff(F)/h
err = abs(h*sum(u)-m0-budget)
print(budget,err,min(u))
assert err < 1e-12 and min(u) >= 0
