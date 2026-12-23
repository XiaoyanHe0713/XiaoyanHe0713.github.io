import numpy as np
d = np.linspace(1., 12., 24)
b = d+1
for adaptive in [False, True]:
    x = np.zeros_like(b)
    work = 0
    for k in range(50):
        f = d*x+x**3-b
        nf = np.linalg.norm(f)
        if nf < 1e-10:
            break
        eta = min(.3, nf/20) if adaptive else .3
        J = d+3*x*x
        s = np.zeros_like(x)
        r = -f
        p = r.copy()
        for j in range(48):
            w = J*p
            work += 1
            rr = r@r
            assert rr > 0 and p@w > 0
            a = rr/(p@w)
            s += a*p
            r = r-a*w
            if np.linalg.norm(r) <= eta*nf:
                break
            p = r+(r@r/rr)*p
        assert np.linalg.norm(f+J*s) <= (eta+1e-13)*nf
        x += s
    print(adaptive, k, work, np.linalg.norm(x-1))
    assert np.linalg.norm(x-1) < 1e-10
