import numpy as np
for n in (20, 80, 320):
    h = 1/n
    a, b = np.zeros(2), np.array([h,h])
    for j in range(1,n):
        a,b = b, np.array([(4*b[0]-a[0])/3,2*b[1]-a[1]])
    print(n,b)
    assert abs(b[0]) <= 1.51*h and abs(b[1]-1) < 1e-11
