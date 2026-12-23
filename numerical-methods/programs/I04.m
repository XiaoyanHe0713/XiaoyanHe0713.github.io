t = linspace(-1,1,31)';
star = [2;-1];
for gap = [1e-2,1e-5,1e-8]
    A = [ones(size(t)), 1+gap*t];
    b = A*star;
    [Q,R] = qr(A,0);
    x = R\(Q'*b);
    loss = norm(Q'*Q-eye(2),'fro');
    disp([gap cond(A) norm(x-star) loss])
    assert(loss < 1e-12 && norm(A*x-b) < 1e-12)
    assert(norm(A-Q*R,'fro') < 1e-12)
    assert(abs(abs(R(2,2))-gap*norm(t)) < 1e-12)
end
