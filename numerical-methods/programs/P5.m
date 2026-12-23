n = 31; x = (1:n)'/(n+1);
A = (n+1)^2*(2*eye(n)-diag(ones(n-1,1),1)-diag(ones(n-1,1),-1));
u = A\ones(n,1);
w = (eye(n)+0.02*A)\u;
err = max(abs(u-x.*(1-x)/2));
disp([err,norm(w)/norm(u)]);
assert(err < 1e-13 && norm(w) < norm(u));
assert(norm(w) <= norm(u)/(1+0.02*min(eig(A)))+1e-13);
