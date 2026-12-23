n = 63; omega = 2/3;
for j = [1,32,63]
    theta = j*pi/(n+1);
    v = sin(theta*(1:n)'); u = v;
    for k = 1:4
        z = [0;u;0];
        u = (1-omega)*u + omega*(z(1:end-2)+z(3:end))/2;
    end
    ratio = norm(u)/norm(v);
    disp([j ratio])
    assert(abs(ratio-(1-omega*(1-cos(theta)))^4) < 1e-12)
end
