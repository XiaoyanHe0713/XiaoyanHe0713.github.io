d = linspace(1,12,24)'; b = d+1;
for adaptive = [0,1]
    x = zeros(size(b)); work = 0;
    for k = 0:49
        f = d.*x+x.^3-b; nf = norm(f);
        if nf < 1e-10, break, end
        eta = 0.3;
        if adaptive, eta = min(eta,nf/20); end
        J = d+3*x.^2;
        s = zeros(size(x)); r = -f; p = r;
        for j = 1:48
            w = J.*p; work = work+1;
            rr = r'*r; assert(rr>0 && p'*w>0)
            a = rr/(p'*w);
            s = s+a*p; r = r-a*w;
            if norm(r) <= eta*nf, break, end
            p = r+(r'*r/rr)*p;
        end
        assert(norm(f+J.*s) <= (eta+1e-13)*nf)
        x = x+s;
    end
    disp([adaptive,k,work,norm(x-1)])
    assert(norm(x-1)<1e-10)
end
