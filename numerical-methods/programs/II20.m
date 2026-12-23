N = 160; lam = 0.2; x = ((0:N-1)'+0.5)/N;
u0 = -0.5+1.5*((x>0.2)&(x<0.6));
tv = @(v) sum(abs(v-circshift(v,1)));
for limited = 0:1
    u = u0;
    for j = 1:80
        v = u;
        for stage = 1:2
            a = v-circshift(v,1); b = circshift(a,-1);
            s = limited*0.5*(sign(a)+sign(b)).*min(abs(a),abs(b));
            l = v+s/2; r = circshift(v-s/2,-1);
            flux = 0.5*max(max(l,0).^2,min(r,0).^2);
            v = v-lam*(flux-circshift(flux,1));
        end
        v = 0.5*(u+v); assert(tv(v)<=tv(u)+1e-11);
        assert(min(v)>=-0.5-1e-12 && max(v)<=1+1e-12); u = v;
    end
    disp([limited mean(u) tv(u) max(abs(u-circshift(u,1)))]);
    assert(abs(mean(u)-mean(u0))<1e-12);
end
