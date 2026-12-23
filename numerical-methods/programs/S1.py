import numpy as np
from scipy.optimize import brentq
from scipy.special import erf

for ste in (0.25, 1., 2.):
    t = 0.1
    g = lambda z: np.sqrt(np.pi) * z * np.exp(z*z) * erf(z) - ste
    lam = brentq(g, 0., 3., xtol=1e-15)
    front = 2 * lam * np.sqrt(t)
    x = np.linspace(0., front, 4097)
    u = 1 - erf(x/(2*np.sqrt(t))) / erf(lam)
    sensible = (front/4096) * (u.sum() - (u[0]+u[-1])/2)
    heat = 2 * np.sqrt(t/np.pi) / erf(lam)
    defect = sensible + front/ste - heat
    assert abs(g(lam)) < 1e-12 and abs(defect) < 1e-8
    print(f"{ste:.2f}  {front:.10f}  {defect:.3e}")
