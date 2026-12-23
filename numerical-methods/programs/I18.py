def f(x):
    return x**3 - 2*x + 2

a, b, x = -3., 0., 0.
rejected = 0
for k in range(120):
    d = 3*x*x-2
    trial = x-f(x)/d if d else float('inf')
    margin = (b-a)/4
    if not (a+margin <= trial <= b-margin):
        trial = (a+b)/2
        rejected += 1
    x = trial
    if f(x) == 0:
        break
    if (f(x) > 0) == (f(a) > 0):
        a = x
    else:
        b = x
    if b-a < 1e-12:
        break
print(x, f(x), rejected)
assert abs(f(x)) < 1e-10 and rejected > 0
