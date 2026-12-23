N = 80; x = (1:N-1)'/N;
M = diag(ones(N-2,1),1); T = N^2*(2*eye(N-1)-M-M');
R = @(u) T*u-exp(u); peaks = [];
for a = [0.75 5.5]
    u = 2*log(cosh(a/2)./cosh(a*(x-0.5)));
    for k = 1:25
        r = R(u); if norm(r,inf)<1e-9, break; end
        d = (T-diag(exp(u)))\(-r); s = 1;
        while norm(R(u+s*d)) > (1-1e-4*s)*norm(r)
            s = s/2; assert(s>1e-12);
        end
        u = u+s*d;
    end
    peaks(end+1) = max(u); assert(norm(R(u),inf)<1e-9);
end
reference = []; mismatch = @(a) 2*a*a/cosh(a/2)^2-1;
for ends = [0 2; 2 10]
    lo = ends(1); hi = ends(2);
    assert(mismatch(lo)*mismatch(hi)<0);
    for j = 1:55
        mid = (lo+hi)/2;
        if mismatch(mid)*mismatch(lo)>0, lo = mid; else, hi = mid; end
    end
    reference(end+1) = 2*log(cosh((lo+hi)/4));
end
disp([peaks; reference; abs(peaks-reference)]);
assert(max(abs(peaks-reference)) < 0.02);
assert(peaks(1)<1 && peaks(2)>3);
