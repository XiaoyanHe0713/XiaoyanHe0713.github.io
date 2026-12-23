ze = -1+1.5i; zi = 4i;
stage = (1+ze/2)/(1-zi/2);
assert(abs(1+ze+ze^2/2)<1 && abs((1+zi/2)/(1-zi/2))<=1+1e-14);
assert(abs(abs(1+(ze+zi)*stage)-3.625/sqrt(5))<1e-14);
A = diag([-1 -4]);
for j = 1:2
    if j==1, B = diag([0.2 -0.5]); else, B = [0 -2;2 0]; end
    exact = expm(A+B);
    for n = [10 20 40 80]
        X = expm(A/(2*n)); Y = expm(B/n);
        err = [norm((Y*X*X)^n-exact,'fro') norm((X*Y*X)^n-exact,'fro')];
        if n==40, old = err; end
    end
    if norm(A*B-B*A)==0
        disp(err); assert(max(err)<1e-12);
    else
        p = log2(old./err); disp(p); assert(max(abs(p-[1 2]))<0.08);
    end
end
