import numpy as np
for N in (16,32,64):
    j = np.arange(1,N)
    F = np.diag(np.ones(N-2),1)
    A = N*N*(2*np.eye(N-1)-F-F.T)
    P = np.maximum(0,1-abs(j[:,None]-np.arange(2,N,2))/2)
    C = np.eye(N-1)-P@np.linalg.solve(P.T@A@P,P.T@A)
    S = np.eye(N-1)-A/(3*N*N)
    E = S@C@S
    v = np.sin(np.pi*j/N)+.1*np.sin((N-1)*np.pi*j/N)
    y = E@v
    ratio = np.sqrt((y@A@y)/(v@A@v))
    R = np.linalg.cholesky(A).T
    scaled = np.linalg.solve(R.T,(R@E).T).T
    sharp = np.linalg.norm(scaled,2)
    print(N,ratio,sharp)
    assert abs(sharp-1/9) < 1e-11 and ratio <= sharp+1e-11
    assert np.linalg.norm(C@P) < 1e-11
