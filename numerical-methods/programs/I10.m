L = 4; N = 2^L;
w = zeros(N+1,L+1);
for j = 0:L
    w(1:2^(L-j):end,j+1) = 2^(-j);
    w([1,end],j+1) = w([1,end],j+1)/2;
end
S = zeros(N+1); used = false(N+1);
for s = [4,3]
    for i = 0:s
        W = w(:,i+1)*w(:,s-i+1)';
        S = S + (-1)^(4-s)*W;
        used = used | (W~=0);
    end
end
T = w(:,4)*w(:,4)';
for k = 1:2
    if k==1, W=S; mask=used; else, W=T; mask=(T~=0); end
    assert(nnz(mask)==81 && abs(sum(W(:))-1)<1e-12)
    [r,c] = find(mask); x=(r-1)/N; y=(c-1)/N;
    errors = [W(mask)'*(x.^2+y.^2)-2/3, W(mask)'*abs(x-y)-1/3];
    expected = [1/768,1/96;1/192,1/384];
    assert(max(abs(errors-expected(k,:))) < 1e-12)
    disp(errors)
end
