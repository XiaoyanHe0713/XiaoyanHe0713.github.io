n = 24;
A = eye(n)-diag(ones(n-1,1),-1);
b = zeros(n,1); b(1)=1;
for m = [3,12,24]
    x = zeros(n,1);
    for cycle = 1:n/m
        r = b-A*x; beta = norm(r);
        assert(beta>0)
        Q = zeros(n,m+1); H = zeros(m+1,m);
        Q(:,1) = r/beta;
        for j = 1:m
            w = A*Q(:,j);
            for i = 1:j
                H(i,j) = Q(:,i)'*w;
                w = w-H(i,j)*Q(:,i);
            end
            H(j+1,j) = norm(w);
            if j<m
                assert(H(j+1,j)>1e-14)
                Q(:,j+1) = w/H(j+1,j);
            end
        end
        g = zeros(m+1,1); g(1)=beta;
        x = x + Q(:,1:m)*(H\g);
    end
    err = norm(b-A*x);
    disp([m,err])
    assert(err<=1 && (m<n || err<1e-12))
end
