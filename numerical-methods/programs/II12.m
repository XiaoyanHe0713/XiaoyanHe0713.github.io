for N = [12 24 48]
    n = N-1; x = (1:n)'/N;
    v = kron(sin(pi*x),sin(2*pi*x)); f = 5*pi^2*v;
    E = speye(n); S = spdiags(ones(n,2),[-1 1],n,n);
    A = kron(E,S)+kron(S,E); B = kron(S,S);
    L = N^2*(4*speye(n*n)-A);
    M = N^2*(20*speye(n*n)-4*A-B)/6;
    err = [norm(L\f-v,inf),norm(M\f-v,inf),norm(M\((8*f+A*f)/12)-v,inf)];
    if N>12, p = log2(old./err); disp([N p]); end
    old = err;
end
assert(max(abs(p-[2 2 4])) < 0.1);
