for n = [32 64 128 256]
    h = 1/n; z = -2*h;
    r = [1+z, 1/(1-z), 1+z+z*z/2, (1+z/2)/(1-z/2)];
    local = abs(exp(z)-r); final = abs(exp(-2)-r.^n);
    if n>32
        p = log2(old./final); q = log2(start./local); disp([n p q]);
    end
    old = final; start = local;
end
assert(max(abs(p-[1 1 2 2])) < 0.04);
assert(max(abs(q-[2 2 3 3])) < 0.04);
