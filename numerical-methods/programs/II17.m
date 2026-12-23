N = 96; mode = 8; steps = 40; nu = 0.6;
theta = 2*pi*mode/N; v = exp(1i*theta*(0:N-1)'); amps = zeros(1,3);
for method = 0:2
    u = v;
    for j = 1:steps
        l = circshift(u,1); r = circshift(u,-1);
        if method==0
            u = (1-nu)*u+nu*l;
        else
            u = u-0.5*nu*(r-l)+(method==2)*0.5*nu^2*(r-2*u+l);
        end
    end
    z = (v'*u)/N*exp(1i*steps*nu*theta);
    factors = [1-nu+nu*exp(-1i*theta), 1-1i*nu*sin(theta), ...
               1-1i*nu*sin(theta)+nu^2*(cos(theta)-1)];
    assert(abs(z-(factors(method+1)*exp(1i*nu*theta))^steps)<1e-11);
    amps(method+1) = abs(z); disp([method abs(z) angle(z)]);
end
assert(amps(1)<amps(3) && amps(3)<1 && amps(2)>1);
