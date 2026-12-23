n = 5; h = 1/n; t = (0:n)'*h; y = t.^3;
x = linspace(0,1,301)';
for clamp = [0,1]
    A = diag(4*ones(n+1,1)) + diag(ones(n,1),1) + diag(ones(n,1),-1);
    rhs = [0;6*diff(y,2)/h^2;0];
    if clamp
        A(1,1) = 2; A(end,end) = 2;
        rhs(1) = 6*(y(2)-y(1))/h^2;
        rhs(end) = 6*(3-(y(end)-y(end-1))/h)/h;
    else
        A(1,2) = 0; A(end,end-1) = 0;
    end
    M = A\rhs; i = min(n,1+floor(x/h)); u = (x-t(i))/h; v = 1-u;
    s = v.*y(i)+u.*y(i+1)+h^2/6*((v.^3-v).*M(i)+(u.^3-u).*M(i+1));
    d = (y(i+1)-y(i))/h+h/6*((1-3*v.^2).*M(i)+(3*u.^2-1).*M(i+1));
    dd = v.*M(i)+u.*M(i+1);
    errors = max(abs([s-x.^3,d-3*x.^2,dd-6*x]));
    disp(errors)
    assert(max(abs(s(1:60:end)-y)) < 1e-13)
    if clamp, assert(max(errors)<1e-11), else, assert(errors(3)>5), end
end
