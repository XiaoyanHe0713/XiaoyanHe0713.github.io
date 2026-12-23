n = 80; a = 0.6; nu = 0.003; h = 1/n;
k = 0.8/(a/h+2*nu/h^2); x = ((0:n-1)'+0.5)*h;
u = 0.1+exp(-100*(x-0.35).^2); m0 = h*sum(u); budget = 0;
for j = 1:120
    F = [0.15; a*u(1:end-1)-nu*diff(u)/h; a*u(end)];
    budget = budget+k*(F(1)-F(end)); u = u-k*diff(F)/h;
end
err = abs(h*sum(u)-m0-budget); disp([budget err min(u)]);
assert(err < 1e-12 && min(u)>=0);
