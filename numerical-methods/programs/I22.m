lap = @(n) (n+1)^2*(2*eye(n)-diag(ones(n-1,1),-1)-diag(ones(n-1,1),1));
F = @(A,u) A*u+u.^3;
m = 7; n = 15;
A = lap(n); C = lap(m);
P = max(0,1-abs((1:n)'-2*(1:m))/2); R = P'/2;
star = sin(pi*(1:n)'/(n+1)); f = F(A,star);
I = eye(n);
assert(norm(R*A-C*I(2:2:end,:)) < 1e-12)
drift = zeros(1,2);
for test = 1:3
    v = star; count = 1;
    if test==3, v = zeros(n,1); count = 8; end
    for it = 1:count
        for sweep = 1:2
            v = v+(2/3)*(f-F(A,v))./(diag(A)+3*v.^2);
        end
        u = v(2:2:end); g = R*f;
        if test~=2, g=F(C,u)+R*(f-F(A,v)); end
        w = u;
        for k = 1:12
            defect = g-F(C,w);
            if norm(defect)<1e-11, break, end
            w = w+(C+diag(3*w.^2))\defect;
        end
        assert(norm(g-F(C,w))<1e-10)
        v = v+P*(w-u);
        for sweep = 1:2
            v = v+(2/3)*(f-F(A,v))./(diag(A)+3*v.^2);
        end
    end
    if test<3, drift(test)=norm(v-star); end
end
disp([drift norm(v-star)])
assert(drift(1)<1e-12 && drift(2)>1e-12 && norm(v-star)<1e-5)
