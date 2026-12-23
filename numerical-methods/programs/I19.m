t = linspace(-3,3,101)';
for d = [0.7,0.15]
    star = [1.2;0.8;0.1];
    b = exp(-(t-star(3)-[-d,d]).^2)*star(1:2);
    p = [1.19;0.81;0.101];
    for k = 1:12
        z = t-p(3)-[-d,d]; G = exp(-z.^2);
        J = [G,(2*z.*G)*p(1:2)];
        step = J\(b-G*p(1:2));
        p = p+step;
        if norm(step)<1e-12, break, end
    end
    z = t-p(3)-[-d,d]; G = exp(-z.^2);
    J = [G,(2*z.*G)*p(1:2)];
    r = G*p(1:2)-b;
    disp([d,cond(J),norm(r),norm(J'*r),norm(step)])
    assert(norm(p-star)<1e-8)
end
