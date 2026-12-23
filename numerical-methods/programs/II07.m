h = 0.02; B = [-1 40; 0 -1]; I = eye(2);
S = (I-h*B/2)\(I+h*B/2);
v = [0;1]; peak = 0; err = 0;
for j = 1:250
    v = S*v; t = j*h;
    peak = max(peak,norm(v));
    err = max(err,norm(v-exp(-t)*[40*t;1]));
end
disp([peak err]);
assert(max(abs(eig(S))) < 1 && peak > 14 && err < 0.003);
