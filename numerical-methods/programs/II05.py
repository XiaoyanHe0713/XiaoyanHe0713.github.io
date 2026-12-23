import numpy as np
for n in (32, 64, 128, 256):
    h = 1/n
    z = -2*h
    r = np.array([1+z, 1/(1-z), 1+z+z*z/2, (1+z/2)/(1-z/2)])
    local = abs(np.exp(z)-r)
    final = abs(np.exp(-2)-r**n)
    if n > 32:
        p = np.log2(old/final)
        q = np.log2(start/local)
        print(n, p, q)
    old, start = final, local
assert np.max(abs(p-[1,1,2,2])) < 0.04
assert np.max(abs(q-[2,2,3,3])) < .04
