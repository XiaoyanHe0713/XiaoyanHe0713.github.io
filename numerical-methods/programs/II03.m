for n = [8 16 32]
    j = (0:n)'; x = cos(pi*j/n); w = (-1).^j;
    w([1 end]) = w([1 end])/2; E = eye(n+1);
    D = (w'./w)./(x-x'+E); D = D-diag(sum(D,2));
    assert(norm(D*x-1,inf) < 1e-11);
    A = E-D*D; b = x.^2-2; A(1,:) = D(1,:); A(end,:) = E(end,:);
    b(1) = exp(1)+2; b(end) = 1+exp(-1);
    y = A\b; err = norm(y-exp(x)-x.^2,inf);
    disp([n, err, norm(A*y-b,inf)]);
    if n>=16, assert(err < 2e-9); end
end
