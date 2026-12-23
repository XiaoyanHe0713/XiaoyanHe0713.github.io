n = 32; I = eye(n); v = ones(n-1,1);
A = 2*I-diag(v,1)-diag(v,-1);
L = chol(A,'lower');
P = kron(eye(4),ones(n/4,1));
for pad = [0,2,5]
    B = zeros(n);
    parts = {I(1:n/2+pad,:),I(n/2+1-pad:end,:)};
    for j = 1:2
        R = parts{j};
        B = B + R'*((R*A*R')\R);
    end
    for coarse = [0,1]
        if coarse, B = B + P*((P'*A*P)\P'); end
        C = L'*B*L;
        lam = eig((C+C')/2);
        disp([pad,coarse,max(lam)/min(lam)])
        assert(min(lam)>0 && max(lam)<=3+1e-10)
    end
end
