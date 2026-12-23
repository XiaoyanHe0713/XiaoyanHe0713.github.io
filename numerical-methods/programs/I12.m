n = 20;
A = 2.1*eye(n) - diag(ones(n-1,1),1) - diag(ones(n-1,1),-1);
star = linspace(0.1,1,n)';
b = A*star;
x = zeros(n,1);
r = b; p = r;
for k = 1:2*n
    w = A*p;
    assert(p'*w > 0)
    old = r'*r;
    a = old/(p'*w);
    x = x + a*p;
    r = r - a*w;
    e = star - x;
    t = norm(b - A*x);
    disp([k t norm(r) sqrt(e'*A*e)])
    if t < 1e-11, break, end
    p = r + ((r'*r)/old)*p;
end
assert(t < 1e-11)
