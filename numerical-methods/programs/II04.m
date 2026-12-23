for n = [6 10 16]
    J = zeros(n+2); J(2,1) = 1;
    for k = 1:n
        J(k+2,k+1) = 1/(2*(k+1));
        if k>1, J(k,k+1) = -1/(2*(k-1)); end
    end
    J(1,:) = -((-1).^(1:n+1))*J(2:end,:);
    G = J*J(:,1:n); G(1:2,:) = G(1:2,:)-sum(G,1)/2;
    A = eye(n)+G(1:n,:); b = zeros(n,1); b(1) = -cos(1);
    v = A\b; coeff = G*v; coeff(1) = coeff(1)+cos(1);
    x = linspace(-1,1,201)';
    err = norm(cos(acos(x)*(0:n+1))*coeff-cos(x),inf);
    residual = coeff; residual(1:n) = residual(1:n)+v;
    disp([n cond(A) err norm(A*v-b,inf) norm(residual,1)]);
end
assert(err < 1e-12);
