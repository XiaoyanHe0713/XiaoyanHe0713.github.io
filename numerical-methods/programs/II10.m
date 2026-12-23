s = [-1;0;2]; V = (s').^((0:2)'); w = V\[0;1;0];
D = @(h) w'*exp(h*s)/h;
errs = [];
for h = [0.1 0.05 0.025 0.0125]
    raw = D(h); extrap = (4*D(h/2)-raw)/3;
    errs(end+1) = abs(extrap-1);
    disp([h abs(raw-1) errs(end)]);
end
assert(norm(w-[-2/3;1/2;1/6],inf)<1e-12);
ratio = errs(end-1)/errs(end); assert(7.8<ratio && ratio<8.3);
