for q = [0.5,0.95,0.995]
    v = ones(2,1);
    for k = 1:25
        v = [1;q].*v;
        v = v/norm(v);
    end
    disp([q,v(2)/v(1)])
    assert(abs(v(2)/v(1)-q^25) < 1e-13)
end
A = [2,1;1e-10,2];
shifts = abs(eig(A)-2);
assert(max(abs(shifts-1e-5)) < 1e-11)
v = [1;1e-5];
assert(norm(A*v-(2+1e-5)*v) < 1e-14)
