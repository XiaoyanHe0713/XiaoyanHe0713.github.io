n = 27; j = (0:n-1)'; h = 2*pi/n; x = h*j;
u = 1+cos(x); v = 2+sin(x);
w = h*real(ifft(fft(u).*fft(v)));
direct = zeros(n,1);
for k = 0:n-1
    direct(k+1) = h*(u.'*v(1+mod(k-j,n)));
end
err = max(norm(w-direct,inf),norm(w-4*pi-pi*sin(x),inf));
disp(err); assert(err < 1e-12);
