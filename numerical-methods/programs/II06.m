f = @(y) [y(3:4);-y(1:2)/norm(y(1:2))^3];
y0 = [0.4;0;0;2];
for tol = [1e-5 1e-7 1e-9]
    y = y0; h = 0.1; t = 0; stop = 2*pi; good = 0; bad = 0;
    energy_drift = 0; momentum_drift = 0;
    while t < stop
        h = min(h,stop-t); assert(t+h>t && good+bad < 200000);
        a = f(y); b = f(y+h*a/2); c = f(y+3*h*b/4);
        u = y+h*(2*a+3*b+4*c)/9;
        v = y+h*(7*a+6*b+8*c+3*f(u))/24;
        E = max(abs(u-v)./(tol*(1+max(abs(y),abs(u)))));
        assert(isfinite(E));
        if E <= 1
            t = t+h; y = u; good = good+1;
            energy_drift = max(energy_drift,abs(norm(y(3:4))^2/2-1/norm(y(1:2))+0.5));
            momentum_drift = max(momentum_drift,abs(y(1)*y(4)-y(2)*y(3)-0.8));
        else
            bad = bad+1;
        end
        h = h*min(4,max(0.2,0.9*max(E,1e-18)^(-1/3)));
    end
    err = norm(y-y0); disp([tol good bad err energy_drift momentum_drift]);
end
assert(err < 5e-5);
