t = 10.^(-12:-4);
z = t;
for k = 1:4
    z = z - (z.^3 + z - t)./(3*z.^2+1);
end
assert(max(abs((z.^3+z-t)./t)) < 1e-14)
branches = [z; t.^(1/3)];
rates = [1,1/3];
for j = 1:2
    q = polyfit(log(t),log(branches(j,:)),1);
    disp(q(1))
    assert(abs(q(1)-rates(j)) < 1e-7)
end
