q = sin(1); x = 1;
for k = 1:500
    y = cos(x);
    bound = q*abs(y-x)/(1-q);
    x = y;
    if bound <= 1e-10, break; end
end
disp([k x bound]);
assert(bound <= 1e-10);
res_bound = abs(x-cos(x))/(1-q);
assert(abs(x-0.7390851332151607) <= min(bound,res_bound)+1e-15);
