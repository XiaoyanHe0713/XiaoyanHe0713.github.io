for N = [16 32 64]
    j = (1:N-1)'; F = diag(ones(N-2,1),1);
    A = N^2*(2*eye(N-1)-F-F');
    P = max(0,1-abs(j-(2:2:N-2))/2);
    C = eye(N-1)-P*((P'*A*P)\(P'*A));
    S = eye(N-1)-A/(3*N^2); E = S*C*S;
    v = sin(pi*j/N)+0.1*sin((N-1)*pi*j/N);
    y = E*v; ratio = sqrt((y'*A*y)/(v'*A*v));
    R = chol(A); sharp = norm((R*E)/R,2);
    disp([N ratio sharp]);
    assert(abs(sharp-1/9)<1e-11 && ratio<=sharp+1e-11);
    assert(norm(C*P,'fro')<1e-11);
end
