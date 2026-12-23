t = [-1;0;1]; b = [1;2;6]; w = [1;4;1];
B = [ones(3,1),t];
[Q,R] = qr(diag(sqrt(w))*B,0);
c = R \ (Q'*(sqrt(w).*b));
residual = b-B*c;
disp(c); disp(B'*(w.*residual));
assert(norm(B'*(w.*residual)) < 1e-12);
assert(norm(c-[2.5;2.5]) < 1e-12);
assert(abs(residual'*(w.*residual)-3) < 1e-12);
