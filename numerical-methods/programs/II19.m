edges = linspace(-2,2,102); h = edges(2)-edges(1); t = 0.37;
pos = @(x) max(x,0);
for l = [2 -1]
    r = 1-l;
    if l>r
        G = l*edges+(r-l)*pos(edges-(l+r)*t/2);
    else
        G = l*edges+(pos(edges-l*t).^2-pos(edges-r*t).^2)/(2*t);
    end
    u = diff(G)/h; mass = h*sum(u);
    expected = 2*(l+r)+t*(l*l-r*r)/2;
    assert(abs(u(51)-l*(l>r))<1e-12);
    disp([l r mass u(51)]); assert(abs(mass-expected)<1e-12);
    assert(min(u)>min(l,r)-1e-12 && max(u)<max(l,r)+1e-12);
end
