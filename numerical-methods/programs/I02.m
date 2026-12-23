h = 10.^(-(1:18));
central = (exp(1+h)-exp(1-h))./(2*h);
cs = imag(exp(1+1i*h))./h;
[best,i] = min(abs(central-exp(1)));
disp([h(i),best,abs(cs(end)-exp(1))])
assert(best < 1e-8 && central(end)==0)
assert(abs(cs(end)-exp(1)) < 1e-13)
assert(imag(abs(1+1i*h(end)))==0)
assert(1+h(end)==1 && 1-h(end)==1)
assert(1-2^(-53) < 1 && 1+2^(-53)==1)
