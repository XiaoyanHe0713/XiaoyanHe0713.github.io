m = 12;
A = 2*eye(m+1); A(1,1) = m+1;
A(2:end,1) = -1; A(1,2:end) = -1;
b = (1:m+1)'; x = zeros(size(b));
orders = [1:m+1; 2:m+1,1];
counts = zeros(1,2);
for k = 1:2
    p = orders(k,:);
    L = chol(A(p,p),'lower');
    x(p) = L'\(L\b(p));
    counts(k) = nnz(abs(L)>1e-13);
    assert(norm(L*L'-A(p,p),'fro') < 1e-12)
    assert(norm(b-A*x) < 1e-10)
end
disp(counts)
assert(isequal(counts,[91,25]))
