for n = [15 16]
    j = (0:n-1)'; k = j; k(k>floor(n/2)) = k(k>floor(n/2))-n;
    d = 1i*k; u = cos(4*pi*j/n);
    if mod(n,2)==0
        d(n/2+1) = 0; u = u + 0.25*(-1).^j;
    end
    c = fft(u); f = real(ifft(k.^2.*c));
    assert(abs(mean(f)) < 1e-12);
    v = zeros(n,1); b = fft(f); v(2:end) = b(2:end)./k(2:end).^2;
    gap = norm(f+ifft(d.^2.*c),inf); disp([n gap]);
    assert(abs(gap-16*(n==16)) < 1e-11);
    assert(norm(u-ifft(v),inf) < 1e-12);
end
