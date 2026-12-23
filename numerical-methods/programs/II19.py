import numpy as np
edges = np.linspace(-2,2,102)
h = edges[1]-edges[0]
t = .37
def pos(x):
    return np.maximum(x,0)
for l,r in [(2.,-1.),(-1.,2.)]:
    if l > r:
        G = l*edges+(r-l)*pos(edges-(l+r)*t/2)
    else:
        G = l*edges+(pos(edges-l*t)**2-pos(edges-r*t)**2)/(2*t)
    u = np.diff(G)/h
    mass = h*sum(u)
    expected = 2*(l+r)+t*(l*l-r*r)/2
    center = u[len(u)//2]
    assert abs(center-(l if l>r else 0.)) < 1e-12
    print(l,r,mass,center)
    assert abs(mass-expected) < 1e-12
    assert min(u) > min(l,r)-1e-12 and max(u) < max(l,r)+1e-12
