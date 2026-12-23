f = @(x) x^3-2*x+2;
a = -3; b = 0; x = 0; rejected = 0;
for k = 1:120
    d = 3*x*x-2;
    trial = Inf;
    if d~=0, trial = x-f(x)/d; end
    margin = (b-a)/4;
    if ~(a+margin <= trial && trial <= b-margin)
        trial = (a+b)/2;
        rejected = rejected+1;
    end
    x = trial;
    if f(x)==0, break, end
    if sign(f(x))==sign(f(a)), a=x; else, b=x; end
    if b-a < 1e-12, break, end
end
disp([x f(x) rejected])
assert(abs(f(x))<1e-10 && rejected>0)
