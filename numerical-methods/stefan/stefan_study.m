function stefan_study(outdir)
%STEFAN_STUDY Run all tabulated melting cases. No toolboxes are required.
%   stefan_study('matlab_runs') saves two summary tables. See README.md.
if nargin==0, outdir='matlab_runs'; end
if ~exist(outdir,'dir'), mkdir(outdir); end
lambda=fzero(@(z) sqrt(pi)*z*exp(z*z)*erf(z)-1,[0,3]);
assert(abs(lambda-.6200626333135956)<1e-13);
A=[];
for m=[40000,80000]
    for n=[6,12,24]
        A=[A; fitted(n,m,.2,lambda)]; %#ok<AGROW>
    end
end
for n=[512,1024]
    for m=[20,40,80,160]
        A=[A; fitted(n,m,.2,lambda)]; %#ok<AGROW>
    end
end
A=[A; fitted(128,4000,1,lambda)];
header='n,steps,dt,time,s,level,exact,front_err,max_front_err,lambda_err,temp_err,level_gap';
write_table(fullfile(outdir,'refinement.csv'),header,A);
fprintf('1D complete. Front at t = 1: %.10f\n',A(end,5))
B=[];
% Case 1=planar, 2=wave, 3=disk. Method 1=track, 2=level, 3=enthalpy.
for test=1:3
    for n=[32,64,96]
        for method=1:3
            if test==3
                if method==2, continue, end
                row=ring(method,n);
            else
                row=cart(test,method,n,lambda);
            end
            B=[B;row]; %#ok<AGROW>
            fprintf('case %d, method %d, N %d. Melt fraction %.9f\n',test,method,n,row(7))
        end
    end
end
header='case,method,n,steps,dt,t,melt,energy,flux,defect,spread,t_spread,front_err,temp_err,exact,radius';
write_table(fullfile(outdir,'comparison.csv'),header,B);
end

function write_table(path,header,A)
fid=fopen(path,'wt');
assert(fid>=0,'Cannot open output file')
fprintf(fid,'%s\n',header);
fprintf(fid,[repmat('%.17g,',1,size(A,2)-1) '%.17g\n'],A.');
fclose(fid);
end

function [s,u]=similarity(t,x,lam)
s=2*lam*sqrt(t);
u=max(0,1-erf(x/(2*sqrt(t)))/erf(lam));
end

function row=fitted(n,m,tfinal,lam)
% Freeze the old interface geometry. Advance the interior implicitly.
dt=(tfinal-.04)/m;
z=(0:n)'/n;
s=2*lam*sqrt(.04);
u=1-erf(lam*z)/erf(lam);
phiL=-s; phiR=1.5-s;
gap=0; peak=0;
d=n-1; e=ones(d,1); eyeD=speye(d);
L=spdiags([-e,2*e,-e],-1:1,d,d);
C=spdiags(z(2:n),0,d,d)*spdiags([e,-e],[-1,1],d,d);
for k=1:m
    v=(4*u(n)-u(n-1))*n/(2*s);
    a=dt*n^2/s^2;
    b=dt*v*n/(2*s);
    assert(isfinite(v) && v>=0 && max(abs(b*z(2:n)))<=a)
    rhs=u(2:n);
    rhs(1)=rhs(1)+a-b*z(2);
    u(2:n)=(eyeD+a*L+b*C)\rhs;
    s=s+dt*v;
    phiL=phiL-dt*v;
    phiR=phiR-dt*v;
    level=1.5*(-phiL)/(phiR-phiL);
    gap=max(gap,abs(level-s));
    peak=max(peak,abs(s-2*lam*sqrt(.04+k*dt)));
end
x=(0:2048)'*1.5/2048;
[exact,T]=similarity(tfinal,x,lam);
fit=interp1(z*s,u,x,'linear',0);
assert(gap<1e-10 && all(isfinite(u)))
row=[n,m,dt,tfinal,s,level,exact,abs(s-exact),peak,abs(s/(2*sqrt(tfinal))-lam),max(abs(fit-T)),gap];
end

function row=cart(test,method,n,lam)
h=1/n;
x=(0:n)*h;
y=((1:n)'-.5)*h;
J=(1:n)'; jm=max(1,J-1); jp=min(n,J+1);
if test==1
    start=.04;
    [s0,initial]=similarity(start,x,lam);
    s=repmat(s0,n,1);
    T=repmat(initial,n,1);
else
    start=0;
    s=.5+.1*sin(2*pi*y);
    T=max(0,1-x./s);
end
steps=40*ceil((.1-start)*n^2/4);
dt=(.1-start)/steps; r=dt*n^2;
if method==3
    f=min(1,max(0,(s-x)*n+.5));
    H=f+T;
    T=max(0,H-1);
    s=(sum(min(H,1),2)-.5)*h;
end
phi=x-s;
E0=mean((sum(T,2)-.5)*h+s);
Q=0;
for k=1:steps
    Q=Q+dt*n*mean(1-T(:,2)-T(:,end-1));
    if method==3
        H(:,2:n)=H(:,2:n)+r*(T(:,1:n-1)+T(:,3:n+1)+T(jm,2:n)+T(jp,2:n)-4*T(:,2:n));
        T=max(0,H-1);
        s=(sum(min(H,1),2)-.5)*h;
    else
        m=floor(s*n-.5);
        assert(min(m)>=1 && max(m)<=n-2)
        q=T(J+m*n)./(s-m*h);
        assert(all(isfinite(q)) && all(q>=0))
        inside=(0:n)<=m;
        W=q.*(s-x); W(inside)=T(inside);
        step=W(:,2:n)+r*(W(:,1:n-1)+W(:,3:n+1)+W(jm,2:n)+W(jp,2:n)-4*W(:,2:n));
        a=inside(:,2:n);
        T(:,2:n)=a.*step+(~a).*max(0,W(:,2:n));
        slope=(s(jp)-s(jm))*(.5*n);
        if method==1
            s=s+dt*q.*(1+slope.^2);
        else
            speed=q.*sqrt(1+slope.^2);
            dm=max(n*(phi-phi(jm,:)),0);
            dp=min(n*(phi(jp,:)-phi),0);
            phi=phi-dt*speed.*sqrt(1+max(dm.^2,dp.^2));
            s=-phi(:,1);
        end
    end
end
assert(all(isfinite(T(:))) && min(T(:))>-1e-9 && max(T(:))<=1.000001)
E=mean((sum(T,2)-.5)*h+s);
spread=max(s)-min(s);
ts=max(max(T,[],1)-min(T,[],1));
if method==3, assert(abs(E-E0-Q)<1e-10), end
if test==1
    assert(spread<1e-12 && ts<1e-12)
    [exact,field]=similarity(.1,x,lam);
    check=[max(abs(s-exact)),max(max(abs(T-field))),exact];
else
    check=[NaN,NaN,NaN];
end
row=[test,method,n,steps,dt,.1,mean(s),E,Q,E-E0-Q,spread,ts,check,NaN];
end

function row=ring(method,n)
h=1/n;
v=(0:n)/n;
[X,Y]=meshgrid(v-.5);
D=hypot(X,Y);
count=4*n;
angle=2*pi*(0:count-1)'/count;
c=cos(angle); b=sin(angle);
frac=mod(atan2(Y,X)/(2*pi),1)*count;
idx=floor(frac);
f=frac-idx;
a=mod(idx,count)+1; d=mod(idx+1,count)+1;
scatter_angle=@(r) (1-f).*r(a)+f.*r(d);
R=.4*ones(count,1);
T=double(D>.4);
H=2*T;
weights=ones(n+1,1)/n; weights([1,end])=.5/n;
W2=weights*weights';
integrate=@(u) sum(sum(u.*W2));
steps=40*ceil(.05*n*n/4);
dt=.05/steps; r=dt*n*n;
if method==3, E0=integrate(H); else, E0=integrate(T)+1-pi*.4^2; end
Q=0;
for k=1:steps
    Q=Q+dt*sum(4-T(2,2:n)-T(n,2:n)-T(2:n,2).'-T(2:n,n).');
    if method==3
        H(2:n,2:n)=H(2:n,2:n)+r*(T(3:n+1,2:n)+T(1:n-1,2:n)+T(2:n,3:n+1)+T(2:n,1:n-1)-4*T(2:n,2:n));
        T=max(H-1,0);
    else
        assert(all(R+1.75*h<=.5))
        q=interp2(v,v,T,.5+(R+1.75*h).*c,.5+(R+1.75*h).*b,'linear')/(1.75*h);
        assert(all(isfinite(q)) && all(q>=0))
        pad=D-scatter_angle(R);
        W=scatter_angle(q).*pad;
        use=pad>=.5*h;
        W(use)=T(use);
        val=W(2:n,2:n)+r*(W(3:n+1,2:n)+W(1:n-1,2:n)+W(2:n,3:n+1)+W(2:n,1:n-1)-4*W(2:n,2:n));
        inner=use(2:n,2:n);
        T(2:n,2:n)=inner.*val+(~inner).*max(W(2:n,2:n),0);
        tangent=(circshift(R,-1)-circshift(R,1))*count/(4*pi);
        R=R-dt*q.*(1+(tangent./R).^2);
        assert(min(R)>2*h)
    end
end
if method==3, area=integrate(min(1,H)); else, area=1-pi*mean(R.^2); end
E=area+integrate(T);
assert(all(isfinite(T(:))) && min(T(:))>-1e-9 && max(T(:))<=1.000001)
if method==3, assert(abs(E-E0-Q)<1e-10), end
row=[3,method,n,steps,dt,.05,area,E,Q,E-E0-Q,NaN,NaN,NaN,NaN,NaN,sqrt((1-area)/pi)];
end
