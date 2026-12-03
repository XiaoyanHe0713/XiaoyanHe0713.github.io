// Original lessons keyed to the supplied course outline, sections 10.5–12.3.
(() => {
  const m = String.raw;
  const example = (title, prompt, ...steps) => ({title, prompt, steps});
  const question = (prompt, options, correct, hint, solution) => ({prompt, options, correct, hint, solution});
  const lab = (title, description, label, min, max, step, start, evaluate) => ({title, description, label, min, max, step, start, evaluate});
  const graph = (answer, detail, points, xLabel, yLabel, plotLabel) => ({
    answer, detail, points, xLabel, yLabel, plotLabel,
    mode: ['Index n', 'Index k', 'Number of terms', 'Terms included'].includes(xLabel) ? 'dots' : 'line'
  });
  function samples(start, end, count, fn) {
    return Array.from({length: count}, (_, i) => {
      const x = start + (end - start) * i / (count - 1);
      return [x, fn(x)];
    });
  }
  function partialSums(count, term) {
    let sum = 0;
    return Array.from({length: count}, (_, i) => [i + 1, sum += term(i + 1)]);
  }
  function factorial(n) {
    let product = 1;
    for (let i = 2; i <= n; i++) product *= i;
    return product;
  }
  function polar(x) { return x.map(([theta, r]) => [r * Math.cos(theta), r * Math.sin(theta)]); }
  const fmt = value => Number(value.toPrecision(5)).toString().replace(/e([+-]?\d+)$/, (_, exponent) => m`\times 10^{${Number(exponent)}}`);

  globalThis.courseLessons.push(...[
    {
      id:23,
      intro: "Compare the tail of a positive series with a series whose behavior you know.",
      concepts: [
        {
          "title": "Direct comparison",
          "body": "A convergent upper bound proves convergence. A divergent lower bound proves divergence.",
          "rule": "Use $0\\le a_n\\le b_n$ for all sufficiently large $n$.",
          "check": {
            "q": "Does $0<a_n\\le 1/n$ prove $\\sum a_n$ converges?",
            "a": "No. Both $1/n$ and $1/n^2$ satisfy that bound."
          }
        },
        {
          "title": "Limit comparison",
          "body": "For a positive rational or radical term, the leading powers suggest a comparison series.",
          "rule": "If $a_n/b_n\\to L$ with $0<L<\\infty$, the series converge or diverge together.",
          "check": {
            "q": "Which power of $n$ matches $a_n=(4n+1)/(n^3+2)$?",
            "a": "Use $b_n=1/n^2$. The ratio tends to $4$, so the series converges."
          }
        }
      ],
      examples:[
        example('A bounded numerator',m`Does $\sum_{n=1}^{\infty}(2+\cos n)/n^2$ converge?`,m`Because $-1\le\cos n\le1$, the numerator lies between 1 and 3.`,m`Thus $0\le(2+\cos n)/n^2\le 3/n^2$.`,m`The upper comparison converges because it is a constant times a $p$-series with $p=2$. Direct comparison proves convergence.`),
        example('Find the power hidden in a radical',m`Classify $\sum_{n=1}^{\infty}\sqrt{4n^2+3}/(n^2+5)$.`,m`The numerator grows like $2n$ and the denominator like $n^2$. Try $b_n=1/n$.`,m`The ratio is $n\sqrt{4n^2+3}/(n^2+5)=\sqrt{4+3/n^2}/(1+5/n^2)\to2$.`,m`All terms are positive, and the harmonic series diverges. The given series therefore diverges.`)
      ],
      lab:lab('Find the comparison constant',m`Change the coefficient $c$ in $a_n=(cn+1)/(n^3+4)$. Plot $a_n/(1/n^2)$ and predict its limiting height.`,'Coefficient c',1,6,1,3,c=>{
        const ratio=n=>(c+1/n)/(1+4/n**3);
        return graph(m`The limiting ratio is $${c}$.`,m`At $n=40$ the ratio is $${fmt(ratio(40))}$. Dividing top and bottom by $n^3$ gives $(c+1/n)/(1+4/n^3)\to c$. Every displayed choice gives a convergent series.`,samples(1,40,40,ratio),'Index n','Term ratio','Ratio to the comparison term');
      }),
      practice:[
        question(m`Which upper bound proves convergence of $\sum_{n=1}^{\infty}1/(n^3+n)$?`,[m`$1/n$`,m`$1/n^3$`,m`$1$`,m`$n$`],1,m`Increasing the denominator of a positive fraction decreases the fraction.`,m`Since $n^3+n\ge n^3$, the terms are at most $1/n^3$. The comparison series converges because $3>1$.`),
        question(m`For $a_n=(5n^2+1)/(n^3+2)$, which benchmark and conclusion follow by limit comparison?`,[m`$1/n^2$, convergence`,m`$1/n$, convergence`,m`$1/n$, divergence`,m`$1/n^3$, convergence`],2,m`Keep the largest power in each polynomial.`,m`The ratio to $1/n$ is $(5+1/n^2)/(1+2/n^3)\to5$. The harmonic series diverges.`),
        question(m`Suppose $0<a_n\le1/n$ for every $n$. What follows about $\sum a_n$?`,['It converges absolutely.','It diverges.','Its sum is at most 1.','Either convergence or divergence is possible.'],3,m`Try two familiar series satisfying the same inequality.`,m`Both $a_n=1/n^2$ and $a_n=1/n$ satisfy the bound. One series converges and the other diverges, so this upper bound cannot decide.`)
      ]
    },
    {
      id:24,
      intro: "Check the magnitudes of alternating terms to classify the sum and bound its error.",
      concepts: [
        {
          "title": "Alternating series test",
          "body": "Alternating signs give cancellation when the magnitudes eventually decrease to zero.",
          "rule": "If $b_n\\ge0$ and $b_n\\downarrow0$ eventually, then $\\sum(-1)^n b_n$ converges.",
          "check": {
            "q": "Does the alternating series test apply to $\\sum_{n=1}^\\infty(-1)^n n/(n+1)$?",
            "a": "No. The magnitude tends to $1$, so the series diverges by the term test."
          }
        },
        {
          "title": "Absolute and conditional convergence",
          "body": "Test the sum of magnitudes as a separate series.",
          "rule": "Absolute convergence means $\\sum |a_n|$ converges. Conditional convergence means $\\sum a_n$ converges and $\\sum |a_n|$ diverges.",
          "check": {
            "q": "How does $\\sum_{n=1}^\\infty(-1)^n/\\sqrt n$ converge?",
            "a": "Conditionally. The magnitudes decrease to zero, but $\\sum 1/\\sqrt n$ is a divergent $p$-series."
          }
        },
        {
          "title": "Alternating series remainder",
          "body": "Once the alternating magnitudes decrease to zero, consecutive partial sums bracket the sum.",
          "rule": "For the sum $S$ and partial sum $S_N$, $|S-S_N|\\le b_{N+1}$.",
          "check": {
            "q": "For $\\sum_{n=1}^\\infty(-1)^{n-1}/n$, how far above $S_4$ can $S$ lie?",
            "a": "At most $1/5$. The first omitted term is positive."
          }
        }
      ],
      examples:[
        example('Two convergence decisions',m`Classify $\sum_{n=1}^{\infty}(-1)^{n-1}/\sqrt{n+2}$.`,m`The magnitudes decrease to zero, so the alternating-series test gives convergence.`,m`Compared to $1/\sqrt n$, the magnitude ratio $\sqrt{n/(n+2)}$ tends to 1.`,m`The $p=1/2$ series diverges. The original series converges conditionally.`),
        example('Guarantee a decimal accuracy',m`How many terms of $\sum_{n=1}^{\infty}(-1)^{n-1}/n^2$ guarantee error at most $0.0025$ by the alternating bound?`,m`The first omitted magnitude after $N$ terms is $1/(N+1)^2$.`,m`Require $1/(N+1)^2\le1/400$, or $N+1\ge20$.`,m`Take $N=19$. This is the smallest count certified by this bound.`)
      ],
      lab:lab('Bracket an alternating sum',m`Move the truncation point for $1-1/2+1/3-1/4+\cdots$. The last two plotted sums bracket $\ln2$.`,'Terms retained, N',2,30,1,7,n=>{
        const points=partialSums(n+1,k=>(-1)**(k-1)/k), a=points[n-1][1], b=points[n][1];
        return graph(m`$S_{${n}}\approx${fmt(a)}$ and $S_{${n+1}}\approx${fmt(b)}$`,m`The exact sum lies between these two partial sums. The bracket has width $1/${n+1}$, the magnitude of the first term omitted from $S_{${n}}$.`,points,'Index k','Partial sum','Successive partial sums');
      }),
      practice:[
        question(m`How does $\sum_{n=1}^{\infty}(-1)^n/(n+4)^3$ converge?`,['Absolutely','Conditionally','It diverges by the term test.','It diverges by comparison.'],0,m`Take absolute values and compare to a familiar series.`,m`Its magnitudes are bounded above by $1/n^3$, so their sum converges.`),
        question(m`For $\sum_{n=1}^{\infty}(-1)^{n-1}/(2n+1)$, what is the alternating error bound after 8 terms?`,[m`$1/8$`,m`$1/17$`,m`$1/19$`,m`$1/21$`],2,m`Use the index of the first omitted term.`,m`The first omitted index is 9, giving magnitude $1/(2\cdot9+1)=1/19$.`),
        question(m`What happens to $\sum_{n=1}^{\infty}(-1)^n n/(3n+1)$?`,['It converges conditionally.','It diverges by the term test.','It converges absolutely.','It sums to zero.'],1,m`Check the magnitudes before using alternation.`,m`The magnitudes tend to $1/3$. Therefore the signed terms fail to approach zero and the series diverges.`)
      ]
    },
    {
      id:25,
      intro: "A ratio cancels factorials, while an nth root removes an nth power.",
      concepts: [
        {
          "title": "Ratio test",
          "body": "For eventually nonzero terms, simplify $|a_{n+1}/a_n|$ before taking its limit $L$.",
          "rule": "$L<1$ gives absolute convergence. $L>1$, including $L=\\infty$, gives divergence. $L=1$ is inconclusive.",
          "check": {
            "q": "For $a_n=3^n/n!$, what does the ratio test give?",
            "a": "The ratio $3/(n+1)\\to0$, so the series converges absolutely."
          }
        },
        {
          "title": "Root test",
          "body": "Take the limit of $\\sqrt[n]{|a_n|}$ when the general term has a power depending on $n$.",
          "rule": "A root limit below $1$ gives absolute convergence, above $1$ gives divergence, and equal to $1$ calls for another test.",
          "check": {
            "q": "For $a_n=(2+1/n)^n$, what does the root test give?",
            "a": "The nth root tends to $2>1$, so the series diverges."
          }
        }
      ],
      examples:[
        example('Cancel the factorial',m`Test $\sum_{n=1}^{\infty}4^n/n!$.`,m`The ratio is $\dfrac{4^{n+1}}{(n+1)!}\dfrac{n!}{4^n}$.`,m`Cancel $4^n$ and use $(n+1)!=(n+1)n!$ to get $4/(n+1)$.`,m`The limit is 0, so the series converges absolutely.`),
        example('A limit inside a power',m`Test $\sum_{n=4}^{\infty}(1-3/n)^{n^2}$.`,m`All terms are positive. The nth root is $(1-3/n)^n$.`,m`Its logarithm is $n\ln(1-3/n)\to-3$ because $\ln(1+u)/u\to1$.`,m`The root limit is $e^{-3}<1$. The series converges absolutely.`)
      ],
      lab:lab('When does a factorial win?',m`For $a_n=c^n/n!$, change $c$ and inspect $a_{n+1}/a_n$. A series may grow at first and still converge.`,'Base c',1,10,1,6,c=>graph(m`The first ratio strictly below 1 occurs at $n=${c}$.`,m`For indices starting at 1, $a_{n+1}/a_n=${c}/(n+1)<1$ exactly when $n+1>${c}$. The limiting ratio is 0.`,samples(1,20,20,n=>c/(n+1)),'Index n','Successive ratio','Ratio of adjacent terms')),
      practice:[
        question(m`What root limit is obtained for $\sum_{n=1}^{\infty}((2n+1)/(5n+4))^n$?`,[m`$5/2$`,m`$0$`,m`$1$`,m`$2/5$`],3,m`The nth root removes precisely the outer nth power.`,m`The remaining fraction tends to $2/5<1$. The series converges absolutely.`),
        question(m`For $a_n=n!/7^n$, what does the ratio test give?`,['Divergence','Absolute convergence','Conditional convergence','An inconclusive ratio of 1'],0,m`Write out the quotient of consecutive terms.`,m`The ratio $(n+1)/7$ grows without bound, so the series diverges.`),
        question(m`The ratio test gives $L=1$ for $\sum 1/n^4$. Which conclusion is justified?`,['The ratio test proves convergence.','The ratio test proves divergence.','The ratio test is inconclusive, and the p-series test proves convergence.','The series converges conditionally.'],2,m`A limit equal to the threshold leaves other tests available.`,m`The exponent is $p=4>1$, so the positive series converges despite the inconclusive ratio test.`)
      ]
    },
    {
      id:26,
      intro: "Choose a convergence test by inspecting the terms, their size, and their signs.",
      concepts: [
        {
          "title": "Divergence test",
          "body": "Check the term limit first. A zero limit leaves the question open.",
          "rule": "If $a_n$ fails to approach $0$, then $\\sum a_n$ diverges.",
          "check": {
            "q": "Which test settles $\\sum_{n=1}^\\infty n/(3n+2)$ immediately?",
            "a": "Use the term test because $n/(3n+2)\\to1/3$."
          }
        },
        {
          "title": "Choosing a positive-series test",
          "body": "Compare dominant powers, take ratios for factorials, or take roots for nth powers.",
          "rule": "$\\sum_{n=0}^\\infty r^n$ converges exactly when $|r|<1$. $\\sum_{n=1}^\\infty n^{-p}$ converges exactly when $p>1$.",
          "check": {
            "q": "Which benchmark fits $\\sum_{n=1}^\\infty\\sqrt n/(n^2+1)$?",
            "a": "Compare with $1/n^{3/2}$. The ratio tends to $1$, giving convergence."
          }
        },
        {
          "title": "Choosing a signed-series test",
          "body": "Try absolute convergence first. If it fails, inspect the signs for cancellation.",
          "rule": "$\\sum|a_n|<\\infty$ guarantees convergence for any pattern of signs.",
          "check": {
            "q": "How can you show $\\sum_{n=1}^\\infty\\cos(n)/n^2$ converges?",
            "a": "$|\\cos(n)/n^2|\\le1/n^2$, so it converges absolutely."
          }
        }
      ],
      examples:[
        example('An oscillation without alternating signs',m`Classify $\sum_{n=1}^{\infty}\sin(2n)/(n^2+4)$.`,m`The signs do not follow an explicit $(-1)^n$ pattern. Test the absolute values.`,m`For each $n$, $|\sin(2n)|/(n^2+4)\le1/n^2$.`,m`Direct comparison proves absolute convergence.`),
        example('The exponent makes a borderline case',m`Test $\sum_{n=2}^{\infty}1/(n\ln n)$.`,m`The terms approach zero, while comparison from above by $1/n$ cannot settle convergence.`,m`The function $1/(x\ln x)$ is continuous, positive, and decreasing on $[2,\infty)$.`,m`The integral through $T$ is $\ln(\ln T)-\ln(\ln2)$ and tends to infinity. The integral test gives divergence.`)
      ],
      lab:lab('A single exponent changes the verdict',m`Choose $p$ in $\sum n^{-p}$. Compare the first 80 partial sums as $p$ passes through 1. Use the p-series criterion to decide convergence.`,'Exponent p',0.5,2,0.25,1,p=>{
        const points=partialSums(80,n=>n**(-p));
        return graph(p>1?'Convergent by the p-series test.':'Divergent by the p-series test.',m`$S_{80}\approx${fmt(points[79][1])}$. The ratio of consecutive terms tends to 1 for every displayed exponent. The integral of $x^{-p}$ on $[1,\infty)$ is finite exactly when $p>1$.`,points,'Number of terms','Partial sum','Growth of the partial sums');
      }),
      practice:[
        question(m`Which series is forced to diverge by the term test? All start at $n=1$.`,[m`$\sum1/n$`,m`$\sum n/(4n+3)$`,m`$\sum (-1)^n/n$`,m`$\sum1/n^2$`],1,m`The term test detects a failure of the terms to approach zero.`,m`Only $n/(4n+3)$ has a nonzero limit, namely $1/4$. The harmonic series also diverges, but needs another argument.`),
        question(m`For which pair do both series converge (all sums start at $n=1$)?`,[m`$\sum 1/n,\quad\sum1/n^3$`,m`$\sum n!/2^n,\quad\sum1/n^2$`,m`$\sum(-1)^n,\quad\sum1/n^4$`,m`$\sum 2^n/n!,\quad\sum\cos n/n^2$`],3,m`Factorials favor ratios. Bounded trigonometric numerators favor absolute comparison.`,m`For the final pair the ratio $2/(n+1)$ tends to zero and $|\cos n|/n^2\le1/n^2$. Each other pair contains a divergent series.`),
        question(m`Classify $\sum_{n=2}^{\infty}(-1)^n/\ln n$.`,['Conditionally convergent','Absolutely convergent','Divergent by the term test','Divergent by the ratio test'],0,m`Test the signed and absolute series separately.`,m`The magnitudes decrease to zero, giving alternating convergence. As $\ln n\le n$, their sum dominates the harmonic tail and diverges.`)
      ]
    },
    {
      id:27,
      intro: "Choose a nearby center where the function and its derivatives are easy to evaluate.",
      concepts: [
        {
          "title": "Linear approximation and differentials",
          "body": "The tangent line estimates the change in the function for a small input change.",
          "rule": "For $h=x-a$, $f(a+h)\\approx f(a)+f'(a)h$ and $dy=f'(a)h$.",
          "check": {
            "q": "Use $a=4$ to estimate $\\sqrt{4.08}$ from its tangent line.",
            "a": "$2+(1/4)(0.08)=2.02$."
          }
        },
        {
          "title": "Taylor polynomial",
          "body": "Match derivatives through order $n$ at the center $a$.",
          "rule": "$P_n(x)=\\sum_{k=0}^n \\dfrac{f^{(k)}(a)}{k!}(x-a)^k$.",
          "check": {
            "q": "If $f^{(3)}(2)=-18$, what is the coefficient of $(x-2)^3$?",
            "a": "$\\dfrac{-18}{3!}=-3$."
          }
        }
      ],
      examples:[
        example('Estimate a square root',m`Use a tangent line at $x=16$ to estimate $\sqrt{16.4}$.`,m`For $f(x)=\sqrt{x}$, $f(16)=4$ and $f'(16)=1/8$.`,m`The displacement is $0.4$, so the predicted change is $0.4/8=0.05$.`,m`Thus $\sqrt{16.4}\approx4.05$. The graph is concave down, so this tangent-line estimate is high.`),
        example('Keep the quadratic term',m`Approximate $\ln(1.2)$ with the quadratic Taylor polynomial of $\ln x$ at 1.`,m`At $a=1$ the function and first two derivative values are $0,1,-1$.`,m`Hence $P_2(x)=(x-1)-(x-1)^2/2$.`,m`At $x=1.2$, the estimate is $0.2-0.2^2/2=0.18$.`)
      ],
      lab:lab('Move away from the center',m`For $f(x)=\sqrt{x}$, the quadratic model at 4 is $P_2(4+h)=2+h/4-h^2/64$. The graph shows the signed error from the center to the selected displacement.`,'Displacement h',-2,2,0.25,1,h=>{
        const estimate=t=>2+t/4-t*t/64, err=t=>Math.sqrt(4+t)-estimate(t);
        const points=samples(0,h,40,err);
        return graph(m`$P_2(${fmt(4+h)})\approx${fmt(estimate(h))}$`,m`The actual value is approximately $${fmt(Math.sqrt(4+h))}$. The signed error (actual minus model) is approximately $${fmt(err(h))}$.`,points,'Displacement h','Signed error','Error of the quadratic model');
      }),
      practice:[
        question(m`For $f(x)=1/x$, find the linear approximation at $a=2$.`,[m`$1/2+(x-2)/4$`,m`$2-(x-2)/4$`,m`$1/2-(x-2)/4$`,m`$1/2-(x-2)/2$`],2,m`Find the value and slope at 2.`,m`$f(2)=1/2$ and $f'(2)=-1/4$, giving $P_1(x)=1/2-(x-2)/4$.`),
        question(m`If $f(1)=2$, $f'(1)=3$, and $f''(1)=8$, what is the coefficient of $(x-1)^2$ in $P_2$?`,[m`$8$`,m`$4$`,m`$3$`,m`$2$`],1,m`The quadratic coefficient includes a factorial.`,m`It equals $f''(1)/2!=8/2=4$.`),
        question(m`Using $P_3(x)=x-x^3/6$ for $\sin x$ at 0, estimate $\sin(0.3)$ (radians).`,[m`$0.2955$`,m`$0.3045$`,m`$0.273$`,m`$0.255$`],0,m`Cube the displacement before dividing by 6.`,m`Substitution gives $0.3-0.027/6=0.2955$.`)
      ]
    },
    {
      id:28,
      intro: "Use the next derivative to certify the error of a Taylor approximation.",
      concepts: [
        {
          "title": "Lagrange remainder",
          "body": "Assume $f$ has $n+1$ continuous derivatives between the center $a$ and the evaluation point $x$.",
          "rule": "$f(x)-P_n(x)=\\dfrac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$ for some $c$ between $a$ and $x$.",
          "check": {
            "q": "Which derivative controls the error of a cubic Taylor polynomial?",
            "a": "The fourth derivative, one order beyond the cubic."
          }
        },
        {
          "title": "Taylor error bound",
          "body": "For each candidate degree $n$, bound $|f^{(n+1)}|$ by $M_n$ throughout the interval. Use the farthest $x$ for a uniform bound.",
          "rule": "$|f(x)-P_n(x)|\\le M_n|x-a|^{n+1}/(n+1)!$. The first degree meeting the tolerance is the smallest this bound certifies.",
          "check": {
            "q": "For $\\sin x$ on $[0,0.2]$, bound the error of the linear Taylor polynomial at $0$ using $M_1=1$.",
            "a": "$1(0.2)^2/2!=0.02$."
          }
        }
      ],
      examples:[
        example('Certify a cubic estimate',m`Bound the error in replacing $e^{-0.4}$ by the cubic Maclaurin polynomial of $e^{-x}$ at $x=0.4$.`,m`The fourth derivative is $e^{-x}$, at most 1 on $[0,0.4]$.`,m`The Lagrange bound is $0.4^4/4!=0.0256/24<0.00107$.`,m`The cubic gives $1-0.4+0.4^2/2-0.4^3/6\approx0.66933$. The fourth derivative is positive, so the true value is higher.`),
        example('Choose an order in advance',m`What is the smallest $n$ certified by the derivative bound $M=1$ for approximating $\sin(0.2)$ with error below $10^{-5}$?`,m`Every derivative has magnitude at most 1, giving $B_n=0.2^{n+1}/(n+1)!$.`,m`At $n=3$, $B_3\approx6.67\cdot10^{-5}$. At $n=4$, $B_4\approx2.67\cdot10^{-6}$.`,m`The bounds decrease with $n$, so the first sufficient order is 4. The fourth-degree coefficient vanishes, and $P_4$ equals the cubic polynomial.`)
      ],
      lab:lab('Compare a bound with the actual error',m`Approximate $e^{-x}$ on $[0,1]$ with a Maclaurin polynomial of order $n$. Plot the Lagrange bound $x^{n+1}/(n+1)!$ and compare it with the actual error at $x=1$.`,'Polynomial order n',1,8,1,3,n=>{
        let estimate=0;
        for(let k=0;k<=n;k++) estimate+=(-1)**k/factorial(k);
        const bound=x=>x**(n+1)/factorial(n+1);
        return graph(m`At $x=1$, the error is at most $1/${factorial(n+1)}$.`,m`The bound is $${fmt(bound(1))}$ and the absolute error is about $${fmt(Math.abs(Math.exp(-1)-estimate))}$. Here the derivative bound 1 holds throughout the interval.`,samples(0,1,45,bound),'x','Error bound','Certified error bound');
      }),
      practice:[
        question(m`For $P_2$ of $e^x$ at 0, which derivative controls the Lagrange remainder?`,['The first derivative','The second derivative','The fourth derivative','The third derivative'],3,m`Go one derivative beyond the approximation order.`,m`$R_2(x)=f^{(3)}(c)x^3/3!$.`),
        question(m`If $|f^{(4)}|\le6$ between 2 and 2.5, what error bound follows for the cubic approximation at 2?`,[m`$1/64$`,m`$1/16$`,m`$1/4$`,m`$3/32$`],0,m`Use the displacement $1/2$ and the factorial $4!$.`,m`The error is at most $6(1/2)^4/24=1/64$.`),
        question(m`Using $|f^{(n+1)}|\le1$ for $f(x)=e^{-x}$ on $[0,1]$, what is the smallest order guaranteeing error below $0.01$ throughout?`,[m`$2$`,m`$3$`,m`$4$`,m`$5$`],2,m`At the farthest point the bound is $1/(n+1)!$.`,m`For order 3 the bound is $1/24>0.01$. For order 4 it is $1/120<0.01$.`)
      ]
    },
    {
      id:29,
      intro: "Find the radius of convergence first, then test each finite endpoint.",
      concepts: [
        {
          "title": "Center and radius of convergence",
          "body": "For $\\sum c_n(x-a)^n$, measure distance from the center $a$. Use ratios or roots to find the radius $R$.",
          "rule": "$|x-a|<R$ gives absolute convergence. $|x-a|>R$ gives divergence.",
          "check": {
            "q": "What do $R=0$ and $R=\\infty$ mean for a power series centered at $a$?",
            "a": "For $R=0$, only $a$ works. For $R=\\infty$, every real $x$ works."
          }
        },
        {
          "title": "Endpoint tests",
          "body": "For $0<R<\\infty$, substitute each endpoint into the original series and test the resulting numerical series.",
          "rule": "Check $x=a-R$ and $x=a+R$ separately.",
          "check": {
            "q": "Which endpoints belong for $\\sum_{n=1}^\\infty (x/3)^n/n$?",
            "a": "$x=-3$ gives an alternating harmonic sum. $x=3$ gives the divergent harmonic sum. The interval is $[-3,3)$."
          }
        },
        {
          "title": "Geometric power series",
          "body": "Rewrite a rational function using a geometric ratio $u$ and solve the convergence condition in $x$.",
          "rule": "$\\dfrac1{1-u}=\\sum_{n=0}^\\infty u^n$ for $|u|<1$.",
          "check": {
            "q": "Which powers appear in the expansion of $1/(1+9x^2)$ about zero?",
            "a": "Only even powers, since $u=-9x^2$. The expansion begins $1-9x^2+81x^4$."
          }
        }
      ],
      examples:[
        example('One endpoint survives',m`Find the interval for $\sum_{n=1}^{\infty}(x+2)^n/(4^n n)$.`,m`The successive magnitude ratio tends to $|x+2|/4$. Absolute convergence holds for $-6<x<2$.`,m`At $x=-6$ the series becomes $\sum(-1)^n/n$, which converges conditionally. At $x=2$ it is harmonic and diverges.`,m`The center is $-2$, the radius is 4, and the interval is $[-6,2)$.`),
        example('A coefficient with its own nth power',m`Find the radius for $\sum_{n=1}^{\infty}(1+2/n)^{n^2}(x-3)^n$.`,m`The nth root of the magnitude is $(1+2/n)^n|x-3|$.`,m`Its limit is $e^2|x-3|$, which is below 1 when $|x-3|<e^{-2}$.`,m`The radius is $e^{-2}$. The root test alone leaves both endpoints undecided.`),
        example('A geometric expansion with missing powers',m`Write $1/(1+2x^2)$ as a power series about zero and find its interval.`,m`Use $1/(1-u)=\sum_{n=0}^\infty u^n$ with $u=-2x^2$.`,m`The expansion is $\sum_{n=0}^\infty(-2)^n x^{2n}=1-2x^2+4x^4-\cdots$. It contains only even powers.`,m`Require $2x^2<1$. At either endpoint the terms alternate between 1 and $-1$ and do not approach zero. The interval is $(-1/\sqrt2,1/\sqrt2)$.`)
      ],
      lab:lab('Approach both endpoints',m`Choose $x$ in $\sum_{k=1}^{\infty}(x/2)^k/k$ and watch the first 30 partial sums. Compare $x=-2$ with $x=2$.`,'Input x',-2.5,2.5,0.25,1.5,x=>{
        const points=partialSums(30,k=>(x/2)**k/k);
        let reason;
        if(Math.abs(x)<2) reason=m`The ratio limit is $${fmt(Math.abs(x/2))}<1$.`;
        if(x===0) reason='At the center every term vanishes, so every partial sum is zero.';
        if(x===-2) reason='At the left endpoint the terms alternate with magnitudes decreasing to zero, while the absolute-value series is harmonic.';
        if(x===2) reason='At the right endpoint the partial sums are harmonic and grow without bound.';
        if(Math.abs(x)>2) reason=m`The magnitude ratio tends to $${fmt(Math.abs(x/2))}>1$, so the terms eventually grow in magnitude.`;
        const verdict=Math.abs(x)<2?'Absolute convergence':x===-2?'Conditional convergence':'Divergence';
        return graph(verdict,reason,points,'Terms included','Partial sum','Partial sums at the selected input');
      }),
      practice:[
        question(m`What are the center and radius of $\sum_{n=0}^{\infty}((x-5)/3)^n$?`,[m`$a=-5,\ R=3$`,m`$a=5,\ R=3$`,m`$a=3,\ R=5$`,m`$a=5,\ R=1/3$`],1,m`Set the magnitude of the geometric ratio below 1.`,m`$|(x-5)/3|<1$ gives $|x-5|<3$.`),
        question(m`Find the interval of convergence of $\sum_{n=1}^{\infty}(x-1)^n/(2^n n^2)$.`,[m`$(-1,3)$`,m`$[-1,3)$`,m`$(-1,3]$`,m`$[-1,3]$`],3,m`At each endpoint, examine the magnitude of the resulting terms.`,m`The open interval is $|x-1|<2$. At both endpoints the magnitude series is $\sum1/n^2$, which converges.`),
        question(m`Which series has infinite radius? All sums begin at $n=1$.`,[m`$\sum x^n/n!$`,m`$\sum n!x^n$`,m`$\sum (2x)^n$`,m`$\sum x^n/n$`],0,m`Find which consecutive magnitude ratio tends to zero for every fixed nonzero input.`,m`For $x^n/n!$ that ratio is $|x|/(n+1)\to0$. At $x=0$ every term vanishes.`)
      ]
    },
    {
      id:30,
      intro: "Generate a new power series by transforming one whose coefficients you know.",
      concepts: [
        {
          "title": "Substitution and multiplication",
          "body": "Substitute into every term, multiply through by the same factor, and translate the original convergence condition.",
          "rule": "If $f(u)=\\sum c_nu^n$, then $x^m f(g(x))=\\sum c_n x^m g(x)^n$ wherever the expansion holds.",
          "check": {
            "q": "What are the first two nonzero terms of $x^2/(1-3x)$ near zero?",
            "a": "$x^2(1+3x+\\cdots)=x^2+3x^3+\\cdots$."
          }
        },
        {
          "title": "Termwise differentiation",
          "body": "Differentiate inside the radius of convergence. The derivative series keeps the radius, and each endpoint needs a fresh test.",
          "rule": "If $f(x)=\\sum_{n=0}^\\infty c_n(x-a)^n$, then $f'(x)=\\sum_{n=1}^\\infty n c_n(x-a)^{n-1}$.",
          "check": {
            "q": "Differentiate $\\sum_{n=0}^\\infty x^n$ for $|x|<1$. What does the new series sum to?",
            "a": "$\\sum_{n=1}^\\infty nx^{n-1}=1/(1-x)^2$."
          }
        },
        {
          "title": "Termwise integration",
          "body": "Integrating from the center fixes the constant. The radius stays the same, but endpoint convergence can change.",
          "rule": "$\\int_a^x\\sum_{n=0}^\\infty c_n(t-a)^n\\,dt=\\sum_{n=0}^\\infty\\dfrac{c_n(x-a)^{n+1}}{n+1}$ for $|x-a|<R$.",
          "check": {
            "q": "If $f(x)=2+3x^2+\\cdots$ near zero, how does $\\int_0^x f(t)\\,dt$ begin?",
            "a": "$2x+x^3+\\cdots$. The constant is zero at the lower limit."
          }
        }
      ],
      examples:[
        example('Sum a weighted geometric series',m`Evaluate $\sum_{n=1}^{\infty}n/4^{n-1}$.`,m`For $|u|<1$, $\sum_{n=0}^{\infty}u^n=1/(1-u)$.`,m`Differentiate to get $\sum_{n=1}^{\infty}nu^{n-1}=1/(1-u)^2$.`,m`Insert $u=1/4$ to obtain $1/(3/4)^2=16/9$.`),
        example('Integrate to make a logarithm',m`Find the power series of $\ln(1+2x)$ and its interval.`,m`Expand the derivative as $2/(1+2x)=2\sum_{k=0}^{\infty}(-2x)^k$ for $|x|<1/2$.`,m`Integrate from 0 to $x$. Since $\ln 1=0$, the result is $\sum_{n=1}^{\infty}(-1)^{n-1}(2x)^n/n$.`,m`At $x=-1/2$ it is negative harmonic and diverges. At $x=1/2$ it is alternating harmonic and converges. The interval is $(-1/2,1/2]$.`)
      ],
      lab:lab('Differentiate a geometric series',m`Approximate $1/(1-x)^2$ by the first $N$ terms of its differentiated geometric series. On $0\le x\le0.85$, the graph shows the remaining positive tail.`,'Terms N',1,25,1,7,n=>{
        const tail=x=>x**n*((n+1)-n*x)/(1-x)**2;
        return graph(m`At $x=1/2$, the error is $${fmt(tail(0.5))}$.`,m`The finite sum is $\sum_{k=1}^{${n}}kx^{k-1}$. At $x=0.85$, closer to the radius 1, its error is about $${fmt(tail(0.85))}$.`,samples(0,0.85,55,tail),'x','Tail error','Positive error after differentiation');
      }),
      practice:[
        question(m`Expand $1/(1+4x^2)$ about 0.`,[m`$\sum_{n=0}^{\infty}(4x^2)^n$`,m`$\sum_{n=1}^{\infty}(-4x^2)^n$`,m`$\sum_{n=0}^{\infty}(-4x^2)^n$`,m`$\sum_{n=0}^{\infty}(-4x)^n$`],2,m`Write the denominator as $1-u$.`,m`Here $u=-4x^2$. The expansion begins at $n=0$ and holds for $|x|<1/2$.`),
        question(m`What can change when a power series is integrated term by term?`,['Its center must change.','Its endpoint convergence can change.','Its radius always doubles.','It must lose an endpoint.'],1,m`Compare the geometric series with its integral.`,m`The center and radius are preserved. For instance integration introduces a factor $1/(n+1)$ that allows alternating convergence at one endpoint of the integrated geometric series.`),
        question(m`Evaluate $\sum_{n=1}^{\infty}n(1/5)^n$.`,[m`$25/16$`,m`$1/4$`,m`$4/25$`,m`$5/16$`],3,m`Multiply the differentiated geometric series by $x$.`,m`$\sum nx^n=x/(1-x)^2$. Setting $x=1/5$ gives $(1/5)/(4/5)^2=5/16$.`)
      ]
    },
    {
      id:31,
      intro: "Taylor coefficients recover derivatives at a center, and the remainder determines where the series represents the function.",
      concepts: [
        {
          "title": "Taylor and Maclaurin coefficients",
          "body": "In a Taylor series centered at $a$, the coefficient of $(x-a)^n$ records the $n$th derivative. A Maclaurin series has $a=0$.",
          "rule": "$c_n=f^{(n)}(a)/n!$, so $f^{(n)}(a)=n!\\,c_n$.",
          "check": {
            "q": "If the coefficient of $(x-4)^4$ is $1/8$ in the Taylor expansion of $f$, what is $f^{(4)}(4)$?",
            "a": "$4!/8=3$."
          }
        },
        {
          "title": "Exponential series",
          "body": "Every derivative of $e^x$ equals $e^x$, so its Maclaurin coefficients come directly from the factorials.",
          "rule": "$e^x=\\sum_{k=0}^\\infty x^k/k!$ for all real $x$.",
          "check": {
            "q": "What is the coefficient of $x^3$ in $e^{-2x}$?",
            "a": "$\\dfrac{(-2)^3}{3!}=-\\dfrac43$."
          }
        },
        {
          "title": "Maclaurin series for sine and cosine",
          "body": "Sine has odd powers and cosine has even powers. Both signs alternate and both series converge for all real inputs.",
          "rule": "$\\sin x=\\sum_{k=0}^\\infty(-1)^kx^{2k+1}/(2k+1)!$, $\\cos x=\\sum_{k=0}^\\infty(-1)^kx^{2k}/(2k)!$.",
          "check": {
            "q": "Which term follows $1-2x^2$ in the Maclaurin series for $\\cos(2x)$?",
            "a": "$(2x)^4/4!=2x^4/3$."
          }
        },
        {
          "title": "Equality with the Taylor series",
          "body": "At a fixed input, the Taylor polynomials must approach the original function value.",
          "rule": "$R_n(x)=f(x)-P_n(x)\\to0$ exactly when the Taylor series equals $f(x)$ there.",
          "check": {
            "q": "Why do the Maclaurin polynomials for $\\sin x$ converge to $\\sin x$ at $x=2$?",
            "a": "Every derivative has magnitude at most $1$, so $|R_n(2)|\\le2^{n+1}/(n+1)!\\to0$."
          }
        }
      ],
      examples:[
        example('Shift the exponential center',m`Expand $e^{2x}$ at $a=1$ through the cubic term and give the infinite series.`,m`The nth derivative at 1 is $2^ne^2$. Insert this in the Taylor coefficient formula.`,m`The first terms are $e^2[1+2(x-1)+2(x-1)^2+\tfrac43(x-1)^3]$.`,m`The full series is $e^2\sum_{n=0}^{\infty}2^n(x-1)^n/n!$, valid for all real $x$ by the exponential series at $2(x-1)$.`),
        example('Substitute into cosine',m`Find the first three nonzero terms of the Maclaurin series for $x\cos(3x)$.`,m`Use $\cos u=1-u^2/2!+u^4/4!-\cdots$.`,m`Substitute $u=3x$ and multiply every term by $x$.`,m`The result begins $x-\tfrac92x^3+\tfrac{27}{8}x^5$. The substitution is valid for every real input.`)
      ],
      lab:lab('Recenter a Taylor expansion',m`Use the cubic Taylor polynomial $P_{3,a}(x)$ of $e^x$ centered at $a$. Slide the center and see where the approximation error vanishes on $[-1,1]$.`,'Center a',-1,1,0.25,0,a=>{
        const model=x=>{const h=x-a; return Math.exp(a)*(1+h+h*h/2+h**3/6);};
        return graph(m`At the center, $P_{3,a}(a)=e^a\approx${fmt(Math.exp(a))}$.`,m`At the fixed target $x=1$, the cubic gives about $${fmt(model(1))}$ and the absolute error is $${fmt(Math.abs(Math.E-model(1)))}$.`,samples(-1,1,97,x=>Math.abs(Math.exp(x)-model(x))),'Input x','Absolute error','Accuracy around the selected center');
      }),
      practice:[
        question(m`If $f(x)=2+5(x-1)-3(x-1)^2+7(x-1)^3+\cdots$ is a Taylor expansion, find $f^{(3)}(1)$.`,[m`$7$`,m`$21$`,m`$42$`,m`$6$`],2,m`Read off the cubic coefficient and multiply by a factorial.`,m`$f^{(3)}(1)/3!=7$, so $f^{(3)}(1)=42$.`),
        question(m`What is the coefficient of $x^5$ in the Maclaurin series for $x^2\sin(2x)$?`,[m`$-4/3$`,m`$-1/6$`,m`$4/3$`,m`$2$`],0,m`Only the cubic term of the sine series can contribute.`,m`$x^2[2x-(2x)^3/3!+\cdots]=2x^3-(4/3)x^5+\cdots$.`),
        question(m`Which fact establishes that the Maclaurin series of $e^{-x}$ equals $e^{-x}$ for every fixed real $x$?`,['Every coefficient has magnitude at most 1.','The terms alternate for every x.','The function is differentiable at zero.','The Taylor remainder tends to zero.'],3,m`A series represents the function exactly when the error after truncation vanishes in the limit.`,m`On the segment from 0 to $x$, every derivative is bounded by $e^{|x|}$. Thus $|R_n(x)|\le e^{|x|}|x|^{n+1}/(n+1)!\to0$.`)
      ]
    },
    {
      id:32,
      intro: "Use the first surviving Taylor terms to compute a limit or approximate an integral.",
      concepts: [
        {
          "title": "Leading terms in limits",
          "body": "Expand past cancellation. Near zero, $O(x^m)$ means the remainder has magnitude at most $C|x|^m$ for some constant $C$.",
          "rule": "If $f(x)=Ax^k+O(x^{k+1})$ near $0$, then $\\lim_{x\\to0}f(x)/x^k=A$.",
          "check": {
            "q": "Given $\\sin x=x-x^3/6+O(x^5)$, what is $\\lim_{x\\to0}(x-\\sin x)/x^3$?",
            "a": "The linear terms cancel, leaving $x^3/6+O(x^5)$. The limit is $1/6$."
          }
        },
        {
          "title": "Definite integrals of Taylor series",
          "body": "On a closed interval inside the radius, integrate each term and evaluate both bounds.",
          "rule": "A term $c_n t^n$ contributes $c_n(b^{n+1}-a^{n+1})/(n+1)$ to $\\int_a^b f(t)\\,dt$.",
          "check": {
            "q": "If $f(t)=1-t^4+O(t^8)$ near zero, what are the first two terms of $\\int_0^x f(t)\\,dt$?",
            "a": "$x-x^5/5$."
          }
        },
        {
          "title": "Truncation error for an alternating sum",
          "body": "After integration, check that the resulting numerical terms alternate and their magnitudes decrease to zero.",
          "rule": "If $t$ is the first omitted term, then $|\\text{integral}-\\text{partial sum}|\\le |t|$.",
          "check": {
            "q": "Using $\\int_0^1 e^{-t^2}\\,dt=\\sum_{k=0}^\\infty(-1)^k/[k!(2k+1)]$, bound the error after keeping the first two terms.",
            "a": "The first omitted magnitude is $1/(2!\\cdot5)=1/10$."
          }
        }
      ],
      examples:[
        example('Resolve a cancellation',m`Find $\lim_{x\to0}(\sin(3x)-3x)/x^3$.`,m`Expand $\sin(3x)=3x-(3x)^3/6+O(x^5)$.`,m`After subtracting $3x$ and dividing by $x^3$, the quotient is $-27/6+O(x^2)$.`,m`The limit is $-9/2$.`),
        example('Integrate a Gaussian near zero',m`Estimate $\int_0^{1/2}e^{-t^2}\,dt$ using three terms and give an error bound.`,m`Use $e^{-t^2}=\sum_{k=0}^{\infty}(-1)^kt^{2k}/k!$. The expansion converges for all real $t$.`,m`Integration gives $\sum_{k=0}^{\infty}(-1)^k(1/2)^{2k+1}/[(2k+1)k!]$. The first three terms sum to $1/2-1/24+1/320=443/960$.`,m`The term magnitudes decrease to zero. The first omitted term has magnitude $(1/2)^7/(7\cdot3!)=1/5376$, which bounds the error.`)
      ],
      lab:lab('Integrate a series one term at a time',m`Approximate $F(x)=\int_0^x\cos(t^2)\,dt$ on $[0,1]$. Change the number of retained terms in the integrated cosine series.`,'Nonzero terms N',1,6,1,2,n=>{
        const approx=x=>{let s=0;for(let k=0;k<n;k++) s+=(-1)**k*x**(4*k+1)/(factorial(2*k)*(4*k+1));return s;};
        const bound=1/(factorial(2*n)*(4*n+1));
        return graph(m`$F(1)\approx${approx(1).toFixed(13)}$`,m`Each term is $(-1)^k x^{4k+1}/[(2k)!(4k+1)]$. At 1 the difference between the exact integral and the unrounded finite sum is at most $1/${factorial(2*n)*(4*n+1)}\approx${fmt(bound)}$.`,samples(0,1,60,approx),'Upper limit x','Integral estimate','Integrated Taylor polynomial');
      }),
      practice:[
        question(m`Evaluate $\lim_{x\to0}(\cos(2x)-1)/x^2$.`,[m`$0$`,m`$-2$`,m`$-1$`,m`$2$`],1,m`Write the constant and quadratic terms of cosine.`,m`$\cos(2x)=1-2x^2+O(x^4)$. Subtract 1 and divide by $x^2$.`),
        question(m`The function $G(x)=\int_0^x\sin(t^2)\,dt$ has which first two nonzero terms?`,[m`$x^2-x^6/6$`,m`$x^3/3-x^7/7$`,m`$x^3/3-x^7/42$`,m`$x^2/2-x^6/36$`],2,m`First expand the integrand in powers of $t$.`,m`Since $\sin(t^2)=t^2-t^6/6+\cdots$, integrating gives $x^3/3-x^7/42+\cdots$.`),
        question(m`If $H(x)=4x^4+x^6/2+O(x^8)$ near zero, find $\lim_{x\to0}H(3x)/H(x)$.`,[m`$81$`,m`$3$`,m`$9$`,m`$27$`],0,m`Identify how substitution scales the leading power.`,m`The numerator begins $4\cdot3^4x^4$ and the denominator begins $4x^4$. All higher powers disappear in the limit.`)
      ]
    },
    {
      id:33,
      intro: "A polar point uses a signed radius and an angle measured from the positive horizontal axis.",
      concepts: [
        {
          "title": "Polar and Cartesian coordinates",
          "body": "For a positive radius, use the signs of both Cartesian coordinates to choose the angle’s quadrant.",
          "rule": "$x=r\\cos\\theta$, $y=r\\sin\\theta$, and $\\sqrt{x^2+y^2}=|r|$.",
          "check": {
            "q": "Give a positive-radius polar representation of $(-2,2)$.",
            "a": "$(2\\sqrt2,3\\pi/4)$, since the point lies in quadrant II."
          }
        },
        {
          "title": "Negative radius and equivalent angles",
          "body": "A negative radius places the point on the opposite ray. At the pole, every angle gives the same point.",
          "rule": "$(r,\\theta)\\equiv(r,\\theta+2\\pi)\\equiv(-r,\\theta+\\pi)$.",
          "check": {
            "q": "Where is the point $(-3,\\pi)$ in Cartesian coordinates?",
            "a": "$(3,0)$. The ray points left and the negative radius reverses direction."
          }
        },
        {
          "title": "Converting polar equations",
          "body": "Replace products by Cartesian coordinates. Check the pole separately whenever dividing by the radius.",
          "rule": "$r^2=x^2+y^2$, $\\;r\\cos\\theta=x$, $\\;r\\sin\\theta=y$.",
          "check": {
            "q": "What Cartesian curve does $r=4\\sin\\theta$ trace?",
            "a": "$x^2+y^2=4y$, a circle centered at $(0,2)$ with radius $2$."
          }
        }
      ],
      examples:[
        example('A negative radius',m`Convert $(-4,\pi/6)$ to Cartesian coordinates and give a positive-radius polar name.`,m`The direction at $\pi/6$ has cosine $\sqrt3/2$ and sine $1/2$.`,m`Multiply by $-4$ to get $(x,y)=(-2\sqrt3,-2)$, in quadrant III.`,m`Reverse the radius and add $\pi$ to the angle. Another polar name is $(4,7\pi/6)$.`),
        example('A circle written in polar form',m`Describe the graph of $r=-8\sin\theta$.`,m`Multiply by $r$ to get $r^2=-8r\sin\theta$, hence $x^2+y^2=-8y$.`,m`Complete the square to get $x^2+(y+4)^2=16$.`,m`The graph is the circle centered at $(0,-4)$ with radius 4. The original polar equation also reaches the origin, for instance at $\theta=0$.`)
      ],
      lab:lab('Cross the pole',m`Fix $\theta=\pi/6$ and slide the signed radius through zero. The segment connects the origin to the Cartesian point.`,'Signed radius r',-5,5,0.5,3,r=>{
        const x=r*Math.cos(Math.PI/6), y=r*0.5;
        return {...graph(m`$(x,y)\approx(${fmt(x)},${fmt(y)})$`,r<0?m`A positive-radius representation is $(${fmt(-r)},7\pi/6)$. The point lies on the opposite ray.`:r>0?m`The point is $${fmt(r)}$ units from the origin in the direction $\pi/6$.`:'At the pole the angle can take any value.',[[0,0],[x,y]],'Cartesian x','Cartesian y','Displacement from the origin'),equalScale:true,bounds:[-5,5,-5,5]};
      }),
      practice:[
        question(m`Give positive-radius polar coordinates for $(-3,3\sqrt3)$ with $0\le\theta<2\pi$.`,[m`$(6,\pi/3)$`,m`$(3,2\pi/3)$`,m`$(6,4\pi/3)$`,m`$(6,2\pi/3)$`],3,m`The point lies in quadrant II and has reference angle $\pi/3$.`,m`Its radius is $\sqrt{9+27}=6$. The signs place the angle at $\pi-\pi/3=2\pi/3$.`),
        question(m`Which polar equation represents the line $y=-3$?`,[m`$r=-3\csc\theta$`,m`$r=-3\sin\theta$`,m`$r=-3\cos\theta$`,m`$\theta=-3$`],0,m`Start from $r\sin\theta=y$.`,m`$r\sin\theta=-3$ gives $r=-3/\sin\theta$ for the angles that meet this line.`),
        question(m`Which other polar coordinates give the same point as $(2,-\pi/4)$?`,[m`$(-2,-\pi/4)$`,m`$(-2,3\pi/4)$`,m`$(2,3\pi/4)$`,m`$(2,\pi/4)$`],1,m`If the radius changes sign, adjust the angle by a half-turn.`,m`The equivalent negative-radius angle is $-\pi/4+\pi=3\pi/4$.`)
      ]
    },
    {
      id:34,
      intro: "Trace a polar curve in angle order, marking zeros, extrema, and negative radii.",
      concepts: [
        {
          "title": "Polar symmetry",
          "body": "A transformation that preserves both the polar equation and its domain proves symmetry. Equivalent polar coordinates can establish it too.",
          "rule": "Across the horizontal axis use $(r,-\\theta)$, across the vertical axis $(r,\\pi-\\theta)$, and through the origin $(-r,\\theta)$.",
          "check": {
            "q": "Which axis of symmetry follows immediately for $r=1+2\\cos\\theta$?",
            "a": "The horizontal axis, because cosine is even."
          }
        },
        {
          "title": "Limaçon inner loops",
          "body": "Track the sign of the radius between consecutive visits to the pole.",
          "rule": "For $r=a+b\\cos\\theta$ with $a,b>0$, $a<b$ gives an inner loop and $a=b$ gives a cardioid.",
          "check": {
            "q": "Does $r=2+3\\cos\\theta$ have an inner loop?",
            "a": "Yes. Its minimum radius is $2-3=-1$, so it crosses the pole and doubles back."
          }
        },
        {
          "title": "Rose petals",
          "body": "For $r=A\\sin(k\\theta)$ or $A\\cos(k\\theta)$, assume $A\\ne0$ and $k$ a positive integer. Negative radii may retrace petals.",
          "rule": "Odd $k$ gives $k$ petals. Even $k$ gives $2k$ petals.",
          "check": {
            "q": "How many distinct petals does $r=4\\cos(5\\theta)$ have?",
            "a": "Five, since $5$ is odd. Each reaches distance $4$ from the pole."
          }
        },
        {
          "title": "Lemniscate branches",
          "body": "When the equation gives a squared radius, keep angles where the right side is nonnegative and trace both signs.",
          "rule": "For $r^2=g(\\theta)$, use $r=\\pm\\sqrt{g(\\theta)}$ when $g(\\theta)\\ge0$.",
          "check": {
            "q": "At $\\theta=0$, which points lie on $r^2=4\\cos(2\\theta)$?",
            "a": "$r=\\pm2$ gives the two tips $(2,0)$ and $(-2,0)$ in Cartesian coordinates."
          }
        }
      ],
      examples:[
        example('Locate an inner loop',m`Which angles trace the inner loop of $r=2+4\cos\theta$ during $0\le\theta\le2\pi$?`,m`The pole crossings satisfy $\cos\theta=-1/2$, at $2\pi/3$ and $4\pi/3$.`,m`Between these angles the radius is negative. At $\theta=\pi$, $r=-2$ gives the point $(2,0)$.`,m`The trace starts at the pole, passes through $(2,0)$, and returns to the pole on $[2\pi/3,4\pi/3]$. This is the inner loop.`),
        example('Trace a sideways lemniscate',m`Find the directions and tips of the lobes of $r^2=9\cos(2\theta)$.`,m`Real radii require $\cos(2\theta)\ge0$. On $[-\pi/4,\pi/4]$ choose the positive square root.`,m`This trace starts and ends at the pole and reaches $r=3$ at $\theta=0$. It forms the right lobe.`,m`Taking $r<0$ over the same interval gives the reflected left lobe. Its tip is $(-3,0)$ and the right tip is $(3,0)$.`)
      ],
      lab:lab('Grow an inner loop',m`Change $a$ in $r=a+2\cos\theta$. See where the curve passes through the pole and use the minimum radius to predict the inner loop.`,'Offset a',0.5,4,0.25,1.25,a=>{
        const minR=a-2;
        const detail=a<2?m`The minimum is $${fmt(minR)}<0$ at $\theta=\pi$. Negative radii form the inner loop.`:a===2?m`The minimum is 0 at $\theta=\pi$. Here the limaçon becomes a cardioid with a cusp at the pole.`:m`The minimum is $${fmt(minR)}>0$. Every ray has a positive radius throughout the turn.`;
        return {...graph(a<2?'An inner loop is present.':a===2?'A cusp reaches the pole.':'The radius stays positive.',detail,polar(samples(0,2*Math.PI,241,t=>a+2*Math.cos(t))),'Cartesian x','Cartesian y','Limaçon for the selected offset'),equalScale:true,bounds:[-2.3,6.4,-4.7,4.7]};
      }),
      practice:[
        question(m`How many petals does $r=5\sin(4\theta)$ have?`,[m`$4$`,m`$5$`,m`$8$`,m`$10$`],2,m`The amplitude controls petal length. The frequency controls their number.`,m`The frequency 4 is even. There are $2\cdot4=8$ petals, each reaching distance 5.`),
        question(m`Which curve has an inner loop?`,[m`$r=4+\sin\theta$`,m`$r=2+2\cos\theta$`,m`$r=5+3\sin\theta$`,m`$r=2+3\cos\theta$`],3,m`In this family, the radius must change sign.`,m`Only $2+3\cos\theta$ takes both positive and negative values. Its two pole crossings delimit an inner loop.`),
        question(m`Which symmetries does $r=2+\cos\theta$ have among the horizontal axis, vertical axis, and origin?`,['Horizontal axis only','Vertical axis only','Both axes and the origin','Origin only'],0,m`Compare the radii to the right and left. Then compare angles of opposite sign.`,m`Cosine is even, so the curve is symmetric about the horizontal axis. Its positive-axis tip $(3,0)$ would reflect to $(-3,0)$ under either of the other symmetries, but the curve reaches only $(-1,0)$ there.`)
      ]
    },
    {
      id:35,
      intro: "Choose an angle interval that traces the desired region or arc exactly once.",
      concepts: [
        {
          "title": "Polar area",
          "body": "Sum narrow sectors. For one petal, find consecutive zeros around its tip.",
          "rule": "$A=\\tfrac12\\int_{\\alpha}^{\\beta}r(\\theta)^2\\,d\\theta$ for a single sweep in radians.",
          "check": {
            "q": "What bounds sweep the right-facing petal of $r=2\\cos(3\\theta)$ once?",
            "a": "$-\\pi/6\\le\\theta\\le\\pi/6$, between the nearest zeros on either side of $\\theta=0$."
          }
        },
        {
          "title": "Area between polar curves",
          "body": "On each ray, identify nonnegative outer and inner radii. Split the interval where their order changes.",
          "rule": "$A=\\tfrac12\\int_{\\alpha}^{\\beta}(r_{\\rm outer}^2-r_{\\rm inner}^2)\\,d\\theta$.",
          "check": {
            "q": "Find the area between $r=3$ and $r=1$ over $0\\le\\theta\\le\\pi/2$.",
            "a": "$\\tfrac12(9-1)(\\pi/2)=2\\pi$."
          }
        },
        {
          "title": "Polar arc length",
          "body": "Combine radial change and angular motion to get speed along a smooth polar curve.",
          "rule": "$L=\\int_{\\alpha}^{\\beta}\\sqrt{r^2+(dr/d\\theta)^2}\\,d\\theta$.",
          "check": {
            "q": "For $r=e^{2\\theta}$, what is the speed per radian?",
            "a": "$\\sqrt{e^{4\\theta}+4e^{4\\theta}}=\\sqrt5\\,e^{2\\theta}$."
          }
        }
      ],
      examples:[
        example('Area between two circles',m`Find the area inside $r=2\cos\theta$ and outside $r=1$.`,m`The outer radius exceeds 1 when $\cos\theta\ge1/2$. Use $-\pi/3\le\theta\le\pi/3$.`,m`The area is $\tfrac12\int_{-\pi/3}^{\pi/3}(4\cos^2\theta-1)\,d\theta$. The integrand inside parentheses simplifies to $1+2\cos(2\theta)$.`,m`Using symmetry gives $[\theta+\sin(2\theta)]_0^{\pi/3}=\pi/3+\sqrt3/2$.`),
        example('Length of a growing spiral',m`Find the length of $r=3e^{2\theta}$ from $\theta=0$ to $\theta=\ln 2$.`,m`The derivative is $r'=6e^{2\theta}$.`,m`The speed is $\sqrt{9e^{4\theta}+36e^{4\theta}}=3\sqrt5\,e^{2\theta}$.`,m`Integrating gives $L=(3\sqrt5/2)(e^{2\ln2}-1)=9\sqrt5/2$.`)
      ],
      lab:lab('Sweep out a rose petal',m`Sweep part of the first petal of $r=3\sin(2\theta)$ by changing its ending angle. The final radial segment closes the swept region.`,'Ending angle (degrees)',5,90,5,45,degrees=>{
        const t=degrees*Math.PI/180;
        const area=9*t/4-9*Math.sin(4*t)/16;
        const points=polar(samples(0,t,101,v=>3*Math.sin(2*v)));
        points.push([0,0]);
        return {...graph(m`Swept area $\approx${fmt(area)}$ square units.`,m`For $T=${degrees}\pi/180$ radians, the area is $\tfrac12\int_0^T9\sin^2(2\theta)\,d\theta=9T/4-9\sin(4T)/16$. A complete petal has area $9\pi/8$.`,points,'Cartesian x','Cartesian y','Boundary of the swept region'),equalScale:true,bounds:[-0.2,2.8,-0.2,2.8]};
      }),
      practice:[
        question(m`What is the area of one petal of $r=2\cos(3\theta)$?`,[m`$\pi/6$`,m`$\pi/3$`,m`$2\pi/3$`,m`$\pi$`],1,m`The petal on the positive horizontal axis runs from $-\pi/6$ to $\pi/6$.`,m`Its area is $2\int_{-\pi/6}^{\pi/6}\cos^2(3\theta)\,d\theta$. The average of the squared cosine on this interval is $1/2$, so the area is $\pi/3$.`),
        question(m`Find the length of $r=4$ for $\pi/6\le\theta\le5\pi/6$.`,[m`$2\pi/3$`,m`$4\pi/3$`,m`$16\pi/3$`,m`$8\pi/3$`],3,m`The radius is constant, so the speed per radian is the radius.`,m`With $r'=0$, the speed is 4 and the angle swept is $2\pi/3$. Their product is $8\pi/3$.`),
        question(m`Which integral gives the total enclosed area for $r=3+\sin(2\theta)$?`,[m`$\tfrac12\int_0^{2\pi}(3+\sin(2\theta))^2\,d\theta$`,m`$\int_0^{2\pi}(3+\sin(2\theta))\,d\theta$`,m`$\tfrac12\int_0^{\pi}(3+\sin(2\theta))^2\,d\theta$`,m`$\int_0^{2\pi}\sqrt{r^2+(r')^2}\,d\theta$`],0,m`A positive radius at every angle means the full turn visits each direction once.`,m`Use the sector-area integral through $2\pi$. Although the radial values repeat after $\pi$, those angles point along opposite rays.`)
      ]
    }
  ]);
})();
