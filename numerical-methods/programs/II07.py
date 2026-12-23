import numpy as np
h = .02
B = np.array([[-1.,40.],[0.,-1.]])
I = np.eye(2)
S = np.linalg.solve(I-h*B/2, I+h*B/2)
v = np.array([0.,1.])
peak = error = 0.
for j in range(1,251):
    v = S @ v
    t = j*h
    peak = max(peak,np.linalg.norm(v))
    error = max(error,np.linalg.norm(v-np.exp(-t)*np.array([40*t,1.])))
print(peak, error)
assert max(abs(np.linalg.eigvals(S))) < 1 and peak > 14 and error < .003
