for n = [20 80 320]
    h = 1/n; a = zeros(2,1); b = [h;h];
    for j = 1:n-1
        c = [(4*b(1)-a(1))/3; 2*b(2)-a(2)];
        a = b; b = c;
    end
    disp([n b']);
    assert(abs(b(1)) <= 1.51*h && abs(b(2)-1) < 1e-11);
end
