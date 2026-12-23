for ste = [0.25, 1, 2]
    t = 0.1;
    g = @(z) sqrt(pi)*z*exp(z*z)*erf(z) - ste;
    lam = fzero(g,[0,3]);
    front = 2*lam*sqrt(t);
    x = linspace(0,front,4097);
    u = 1-erf(x/(2*sqrt(t)))/erf(lam);
    sensible = trapz(x,u);
    heat = 2*sqrt(t/pi)/erf(lam);
    defect = sensible + front/ste - heat;
    assert(abs(g(lam)) < 1e-12 && abs(defect) < 1e-8)
    fprintf('%.2f  %.10f  %.3e\n',ste,front,defect);
end
