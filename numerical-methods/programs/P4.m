for n = [32 128]
    x = 2*pi*(0:n-1)/n;
    u = cos(3*x) + 0.5*cos(35*x);
    a = fft(u)/n;
    energy = mean(u.^2);
    disp([n energy abs(a(4))]);
    assert(abs(energy-sum(abs(a).^2)) < 1e-13);
    expected = 0.625;
    if n == 32, expected = 1.125; end
    assert(abs(energy-expected) < 1e-13);
    assert(abs(a(4)-(0.5 + 0.25*(n==32))) < 1e-13);
end
