from math import sin, cos
q = sin(1.0)
x = 1.0
for k in range(1, 501):
    y = cos(x)
    bound = q*abs(y-x)/(1-q)
    x = y
    if bound <= 1e-10:
        break
print(k, x, bound)
assert bound <= 1e-10
res_bound = abs(x-cos(x))/(1-q)
assert abs(x-0.7390851332151607) <= min(bound, res_bound) + 1e-15
