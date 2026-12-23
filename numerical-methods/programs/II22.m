N = 16; a = 1+((0:N-1)'+0.5)/N; E = diag(a(2:end-1),1);
K = N^2*(diag(a(1:end-1)+a(2:end))-E-E');
[V,D] = eig(K); [lam,j] = min(diag(D));
p = V(:,j)/sum(V(:,j)); phi = p/max(p);
disp([lam lam/(p'*phi)]); u = 12*phi; gaps = [];
for k = [1e-3 5e-4 2.5e-4]
    w = (eye(N-1)+k*K)\(u+k*u.^2); v = w;
    residual = @(z) z-u+k*(K*z-z.^2);
    for j = 1:8
        r = residual(v); if norm(r)<1e-11, break; end
        J = @(d) d+k*(K*d-2*v.*d);
        [d,flag] = gmres(J,-r,[],1e-10,N-1);
        assert(flag==0 && norm(J(d)+r) < 1e-8*norm(r));
        v = v+d;
    end
    assert(norm(residual(v)) < 1e-11);
    assert(norm((eye(N-1)+k*K)*(v-w)-k*(v-u).*(v+u))<2e-11);
    gaps(end+1) = norm(v-w,inf);
end
disp(gaps); assert(gaps(2)/gaps(3)>3.7 && gaps(2)/gaps(3)<4.3);
