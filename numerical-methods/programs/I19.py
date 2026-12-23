import numpy as np
t = np.linspace(-3, 3, 101)
def model(p, d):
    z = t[:, None]-p[2]-np.array([-d, d])
    G = np.exp(-z*z)
    J = np.column_stack([G, (2*z*G) @ p[:2]])
    return G @ p[:2], J

for d in [0.7, 0.15]:
    star = np.array([1.2, 0.8, 0.1])
    b = model(star,d)[0]
    p = np.array([1.19, 0.81, 0.101])
    for k in range(12):
        y, J = model(p,d)
        step = np.linalg.lstsq(J, b-y, rcond=None)[0]
        p += step
        if np.linalg.norm(step) < 1e-12:
            break
    y, J = model(p,d)
    print(d, np.linalg.cond(J), np.linalg.norm(y-b),
          np.linalg.norm(J.T@(y-b)), np.linalg.norm(step))
    assert np.linalg.norm(p-star) < 1e-8
