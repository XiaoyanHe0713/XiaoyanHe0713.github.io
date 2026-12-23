A = diag([1,1e-3,1e-8]);
star = ones(3,1);
b = A*star + [0;0;1e-5];
[U,S,V] = svd(A,'econ'); s = diag(S);
tols = [1e-2,1e-6,1e-10];
errors = zeros(1,3);
for j = 1:3
    keep = s > tols(j);
    x = V(:,keep)*((U(:,keep)'*b)./s(keep));
    errors(j) = norm(x-star);
    disp([sum(keep),norm(A*x-b),errors(j)])
end
[~,i] = min(errors);
assert(i==2)
assert(norm(errors-[sqrt(2),1,1000],inf)<1e-9)
