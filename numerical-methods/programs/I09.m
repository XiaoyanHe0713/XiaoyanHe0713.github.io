for n = [2 4 8 16]
    j = (1:n-1)';
    d = j./sqrt(4*j.^2-1);
    [V,D] = eig(diag(d,1)+diag(d,-1));
    x = diag(D); w = 2*V(1,:).^2;
    assert(min(w) > 0)
    for k = 0:2*n-1
        assert(abs(w*(x.^k)-(1+(-1)^k)/(k+1)) < 1e-12)
    end
    disp([n,abs(w*sqrt(1+x)-4*sqrt(2)/3)])
end
