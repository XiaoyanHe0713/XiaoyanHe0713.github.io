X = [0 0;1 0;1 1;0 1;0.5 0.5]; K = zeros(5); M = K;
for i = 1:4
    v = [i mod(i,4)+1 5]; C = [ones(3,1) X(v,:)];
    area = abs(det(C))/2; W = C\eye(3); B = W(2:3,:);
    K(v,v) = K(v,v)+area*(B'*B);
    M(v,v) = M(v,v)+area*(eye(3)+1)/12;
end
assert(abs(K(5,:)*(1+2*X(:,1)-X(:,2)))<1e-13);
u = [0;0;0;0;1];
for j = 1:2
    H = M; if j==2, H = diag(sum(M,2)); end
    assert(norm((H-M)*ones(5,1))<1e-13 && 0.01*max(eig(K,H))<=2);
    y = u-0.01*(H\(K*u)); disp([y(5),sum(M*y)]);
    assert(abs(sum(M*(y-u)))<1e-13);
end
