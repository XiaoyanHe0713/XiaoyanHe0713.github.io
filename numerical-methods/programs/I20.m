residual = @(x) [x;1+x*x];
x = 2; lam = 2; rejected = 0;
for k = 1:200
    r = residual(x); J = [1;2*x]; g = J'*r;
    if abs(g)<1e-6, break, end
    s = -g/(J'*J+lam);
    pred = s*s*(J'*J+2*lam);
    actual = -s*(2*x+s)*(3+x*x+(x+s)^2);
    assert(pred>0)
    ratio = actual/pred;
    if ratio > 0.1
        x = x+s;
        if ratio > 0.75, lam=lam/2; end
    else
        rejected = rejected+1; lam=4*lam;
    end
end
disp([x,norm(residual(x)),rejected])
assert(abs(x)<1e-6 && norm(residual(x))>=1)
