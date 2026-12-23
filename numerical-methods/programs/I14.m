n = 6; D = diff(eye(n),1,1);
c = ones(n,1)/sqrt(n);
K = [D'*D,c;c',0];
b = [(1:n)'.^2;0]; beta = norm(b);
Q = zeros(n+1,n+2); Q(:,1) = b/beta;
T = zeros(n+2,n+1);
for j = 1:n+1
    w = K*Q(:,j);
    if j>1
        T(j-1,j) = T(j,j-1);
        w = w - T(j-1,j)*Q(:,j-1);
    end
    T(j,j) = Q(:,j)'*w;
    w = w - T(j,j)*Q(:,j);
    T(j+1,j) = norm(w);
    g = zeros(j+1,1); g(1) = beta;
    y = T(1:j+1,1:j)\g;
    x = Q(:,1:j)*y;
    res = norm(b-K*x);
    if res < 1e-9 || T(j+1,j)<1e-14, break, end
    Q(:,j+1) = w/T(j+1,j);
end
disp([j,res,x(end)])
assert(res < 1e-9 && abs(c'*x(1:n))<1e-9)
assert(abs(x(end)-c'*b(1:n))<1e-9)
