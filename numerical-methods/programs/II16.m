N = 24; p = 2; q = 19; j = (1:N-1)';
S = diag(ones(N-2,1),1); D = N^2*(S+S'-2*eye(N-1));
U = sin(p*pi*j/N)*sin(q*pi*j/N)';
a = 0.005; L = eye(N-1)-a*D; R = eye(N-1)+a*D;
W = L\(U*R); V = (L\((R*W)'))';
z = -4*a*N^2*sin(pi*[p q]/(2*N)).^2; g = prod((1+z)./(1-z));
disp([norm(W,'fro')/norm(U,'fro') g]);
assert(norm(V-g*U,'fro')<1e-11 && abs(g)<=1);
