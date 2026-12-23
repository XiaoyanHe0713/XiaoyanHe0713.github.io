for n = [32,64,128]
    d = (1:n)'; v = ones(n-1,1);
    H = 2*eye(n) - 0.5*(diag(v,1)+diag(v,-1));
    A = (d.*H).*d'; b = A*ones(n,1);
    s = 1./diag(A);
    x = zeros(n,1); r = b; p = s.*r; rho = r'*p;
    for k = 1:n
        w = A*p;
        assert(rho > 0 && p'*w > 0)
        a = rho/(p'*w);
        x = x + a*p; r = r - a*w;
        rel = norm(b-A*x)/norm(b);
        if rel < 1e-10, break, end
        z = s.*r;
        fresh = r'*z;
        p = z + (fresh/rho)*p;
        rho = fresh;
    end
    disp([n,k,rel])
    assert(rel < 1e-10 && k <= 25)
end
