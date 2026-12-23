n = 20; x = linspace(-1,1,4001)';
f = @(s) 1./(1+16*s.^2);
nodes = [linspace(-1,1,n+1); cos(pi*(0:n)/n)];
errors = zeros(1,2);
for k = 1:2
    t = nodes(k,:);
    w = (-1).^(0:n);
    if k == 1
        for j = 0:n
            w(j+1) = w(j+1)*nchoosek(n,j);
        end
    else
        w([1,end]) = w([1,end])/2;
    end
    % Exact node hits bypass the quotient.
    D = x-t; hit = (D==0);
    other = ~any(hit,2);
    W = w./D(other,:);
    y = zeros(size(x));
    y(other) = (W*f(t)') ./ sum(W,2);
    [ii,jj] = find(hit); y(ii) = f(t(jj));
    errors(k) = max(abs(y-f(x)));
end
disp(errors)
assert(errors(2) < errors(1)/10)
