m = 8; a = 2; b = 18;
xi = cos(pi*(0:m)/m);
t = (a+b-(b-a)*xi)/2;
x = [(a+b-2*t)/(b-a), (a+b)/(b-a)];
u = ones(size(x)); v = x;
for j = 1:m-1
    w = 2*x.*v-u; u = v; v = w;
end
d = v(end);
values = v(1:end-1)/d;
disp(max(abs(values)));
assert(max(abs(values*d-(-1).^(0:m))) < 1e-12);
rho = (sqrt(b)-sqrt(a))/(sqrt(b)+sqrt(a));
assert(abs(1/d-2*rho^m/(1+rho^(2*m))) < 1e-14);
