n = 10; d = ones(n-1,1);
A = 4*eye(n)-diag(d,-1)-1.5*diag(d,1);
b = (1:n)'; r = b; p = r; x1 = zeros(n,1);
for k = 1:2*n
    v = A*p; rho = b'*r;
    assert(abs(rho) > 1e-14*norm(b)*norm(r))
    assert(abs(b'*v) > 1e-14*norm(b)*norm(v))
    a = rho/(b'*v); s = r-a*v;
    x1 = x1+a*p;
    if norm(b-A*x1)<1e-10, break, end
    t = A*s;
    assert(abs(t'*s) > 1e-14*norm(t)*norm(s))
    omega = (t'*s)/(t'*t);
    x1 = x1+omega*s;
    r = s-omega*t;
    if norm(b-A*x1)<1e-10, break, end
    beta = ((b'*r)/rho)*(a/omega);
    p = r+beta*(p-omega*v);
end
assert(norm(b-A*x1)<1e-10)
V = zeros(n,n+1); Z = zeros(n); H = zeros(n+1,n);
g = zeros(n+1,1); g(1) = norm(b);
V(:,1) = b/norm(b);
for j = 1:n
    z = V(:,j)/4;
    if mod(j,2)==0, z = z+(V(:,j)-A*z)/4; end
    Z(:,j)=z; w=A*z;
    for pass = 1:2
        for i = 1:j
            c = V(:,i)'*w;
            H(i,j) = H(i,j)+c; w = w-c*V(:,i);
        end
    end
    H(j+1,j) = norm(w);
    y = H(1:j+1,1:j)\g(1:j+1);
    x = Z(:,1:j)*y;
    err = norm(b-A*x);
    if err < 1e-10, break, end
    assert(norm(w)>1e-14)
    V(:,j+1) = w/norm(w);
end
disp([k,norm(b-A*x1),j,err])
assert(err < 1e-10)
