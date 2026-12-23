n = 12; h = 0.15; d = -((0:n-1)').^2;
exact = [h; expm1(h*d(2:end))./d(2:end)];
for m = [3 6 n]
    V = zeros(n,m); V(:,1) = 1/sqrt(n);
    for j = 2:m
        v = d.*V(:,j-1); Q = V(:,1:j-1);
        for pass = 1:2, v = v-Q*(Q'*v); end
        scale = norm(v);
        assert(scale > 100*eps*max(abs(d)));
        V(:,j) = v/scale;
    end
    assert(norm(V'*V-eye(m),'fro') < 1e-12);

    C = zeros(m+1); C(1:m,1:m) = V'*(d.*V); C(1,end) = sqrt(n);
    E = expm(h*C); u = V*E(1:m,end);
    err = norm(u-exact); disp([m err]);
end
assert(err < 1e-12);
