(() => {
  const example = (title, prompt, ...steps) => ({title, prompt, steps});
  const question = (prompt, options, correct, hint, solution) => ({prompt, options, correct, hint, solution});
  const graph = (title, description, label, min, max, step, start, evaluate) =>
    ({title, description, label, min, max, step, start, evaluate});
  const curve = (lo, hi, f) => Array.from({length: 81}, (_, i) => {
    const x = lo + (hi - lo) * i / 80;
    return [x, f(x)];
  });
  const terms = (count, f) => Array.from({length: count}, (_, i) => [i + 1, f(i + 1)]);
  const dec = (x) => Number(x.toFixed(4)).toString();
  globalThis.courseLessons.push(...[
    {
      id: 11,
      intro: "Look for a chain rule or a product rule hidden in the integrand.",
      concepts: [
        {
          "title": "Substitution",
          "body": "Use an inner function whose derivative appears as a factor, up to a constant.",
          "rule": "$u=g(x)$ gives $du=g'(x)\\,dx$. On $[a,b]$, the new bounds are $g(a),g(b)$.",
          "check": {
            "q": "In $\\int_0^2 x e^{x^2+1}\\,dx$, what integral does $u=x^2+1$ give?",
            "a": "$\\tfrac12\\int_1^5 e^u\\,du$, since $du=2x\\,dx$."
          }
        },
        {
          "title": "Integration by parts",
          "body": "Choose a factor $u$ that simplifies when differentiated and a factor $dv$ you can integrate.",
          "rule": "$\\int u\\,dv=uv-\\int v\\,du$. For definite integrals, evaluate $uv$ at both bounds.",
          "check": {
            "q": "Which choice of $u$ and $dv$ simplifies $\\int x\\cos x\\,dx$?",
            "a": "$u=x$, $dv=\\cos x\\,dx$. The remaining integral is $\\int\\sin x\\,dx$."
          }
        }
      ],
      examples: [
        example("A composition with new bounds", "Evaluate $\\int_0^1 2x(1+x^2)^3\\,dx$.", "Set $u=1+x^2$, so $du=2x\\,dx$.", "At $x=0$ we have $u=1$. At $x=1$ we have $u=2$. The integral becomes $\\int_1^2u^3\\,du$.", "Evaluate $[u^4/4]_1^2=(16-1)/4=15/4$."),
        example("A logarithm acting as a factor", "Evaluate $\\int_1^e x\\ln x\\,dx$.", "Choose $u=\\ln x$ and $dv=x\\,dx$. Then $du=dx/x$ and $v=x^2/2$.", "The boundary term is $[x^2\\ln(x)/2]_1^e=e^2/2$. The integral to subtract is $\\frac12\\int_1^e x\\,dx=(e^2-1)/4$.", "The result is $e^2/2-(e^2-1)/4=(e^2+1)/4$.")
      ],
      lab: graph("Watch a boundary term change", "Move the upper limit of $\\int_0^b xe^x\\,dx$. Compare the product at the endpoint with the correction from integration by parts.", "Upper limit b", 0.25, 3, 0.25, 1.5, b => ({
        answer: "$\\int_0^{"+b+"} xe^x\\,dx \\approx "+dec((b-1)*Math.exp(b)+1)+"$",
        detail: "The boundary term is "+dec(b*Math.exp(b))+" and the correction to subtract is "+dec(Math.exp(b)-1)+". The curve shows accumulated area $F(x)=(x-1)e^x+1$.",
        points:curve(0,b,x=>(x-1)*Math.exp(x)+1), xLabel:"Upper limit x", yLabel:"Accumulated area", plotLabel:"Integral of t exp(t) from 0 to x"
      })),
      practice: [
        question("Which choice turns $\\int x(2+x^2)^5\\,dx$ into a power integral in one step?", ["$u=x^5$","$u=2+x^2$","$dv=(2+x^2)^5\\,dx$","$u=(2+x)^2$"], 1, "Look for an inner function whose derivative supplies the remaining factor.", "$du=2x\\,dx$ leaves $\\tfrac12\\int u^5\\,du$."),
        question("Find an antiderivative of $xe^{2x}$.", ["$xe^{2x}/2+e^{2x}/4$","$x^2e^{2x}/2$","$xe^{2x}/2-e^{2x}/4$","$xe^{2x}-e^{2x}$"], 2, "Take $dv=e^{2x}\\,dx$ and keep the factor of one-half in $v$.", "Parts gives $xe^{2x}/2-\\frac12\\int e^{2x}\\,dx=xe^{2x}/2-e^{2x}/4+C$."),
        question("What is $\\int_0^\\pi x\\sin x\\,dx$?", ["$\\pi$","$0$","$2\\pi$","$-\\pi$"], 0, "The antiderivative of sine has a minus sign.", "Parts gives $[-x\\cos x+\\sin x]_0^\\pi=\\pi$.")
      ]
    },
    {
      id: 12,
      intro: "Count the powers of sine and cosine before choosing a substitution or a half-angle identity.",
      concepts: [
        {
          "title": "Odd sine or cosine powers",
          "body": "Save one factor from an odd power and rewrite the remaining pairs using $\\sin^2x+\\cos^2x=1$.",
          "rule": "For odd sine use $u=\\cos x$. For odd cosine use $u=\\sin x$.",
          "check": {
            "q": "With $u=\\cos x$, what does $\\sin^3x\\,dx$ become?",
            "a": "$-(1-u^2)\\,du$, since $du=-\\sin x\\,dx$."
          }
        },
        {
          "title": "Even powers and half-angle identities",
          "body": "When both powers are even, reduce the exponent by doubling the angle.",
          "rule": "$\\sin^2x=\\tfrac12(1-\\cos 2x)$ and $\\cos^2x=\\tfrac12(1+\\cos 2x)$.",
          "check": {
            "q": "What is $\\int_0^\\pi \\cos^2x\\,dx$?",
            "a": "$\\pi/2$. The $\\cos 2x$ term integrates to zero."
          }
        },
        {
          "title": "Square roots of trig squares",
          "body": "After using a double-angle identity under a radical, check the sign on the interval.",
          "rule": "$\\sqrt{1+\\cos(2x)}=\\sqrt2\\,|\\cos x|$.",
          "check": {
            "q": "For $\\pi/2<x<\\pi$, simplify $\\sqrt{1+\\cos(2x)}$.",
            "a": "$-\\sqrt2\\cos x$, because $\\cos x<0$."
          }
        }
      ],
      examples: [
        example("Keep one factor of sine", "Find $\\int\\sin^3x\\cos^4x\\,dx$.", "Write $\\sin^3x=(1-\\cos^2x)\\sin x$.", "Set $u=\\cos x$, so the integral is $-\\int (u^4-u^6)\\,du$.", "Restore the angle to obtain $-\\cos^5x/5+\\cos^7x/7+C$."),
        example("Reduce a product of squares", "Evaluate $\\int_0^{\\pi/2}\\sin^2x\\cos^2x\\,dx$.", "The identity $2\\sin x\\cos x=\\sin 2x$ converts the integrand to $\\sin^2(2x)/4$.", "Power reduction gives $(1-\\cos 4x)/8$, with antiderivative $x/8-\\sin(4x)/32$.", "The sine term vanishes at both endpoints, leaving $\\pi/16$.")
      ],
      lab: graph("Where does the mass of a sine power collect?", "Raise the exponent in $I_m=\\int_0^{\\pi/2}\\sin^m x\\,dx$. Compare the curve near zero with the curve near $\\pi/2$.", "Power m", 1, 10, 1, 3, m => {
        let area=m%2 ? 1 : Math.PI/2;
        for(let k=m%2 ? 3 : 2;k<=m;k+=2) area*=(k-1)/k;
        return {answer:"$I_{"+m+"}\\approx "+dec(area)+"$",detail:"Since $0\\leq\\sin x\\leq1$, increasing the exponent shrinks the area. The values obey $I_m=(m-1)I_{m-2}/m$ for $m\\geq2$.",points:curve(0,Math.PI/2,x=>Math.sin(x)**m), xLabel:"Angle x (radians)",yLabel:"Sine power",plotLabel:"Sine raised to power "+m};
      }),
      practice: [
        question("For $\\int\\sin^4x\\cos^3x\\,dx$, which substitution produces a polynomial immediately?", ["$u=\\tan x$","$u=\\cos x$","$u=2x$","$u=\\sin x$"],3,"Set aside one factor from the odd power.", "$\\cos^3x\\,dx=(1-\\sin^2x)\\cos x\\,dx$, so the integral becomes $\\int u^4(1-u^2)\\,du$."),
        question("Evaluate $\\int_0^{\\pi/2}\\sin^5x\\cos x\\,dx$.",["$1/5$","$1/6$","$\\pi/6$","$5/6$"],1,"The cosine supplies the differential.", "With $u=\\sin x$, the bounds become 0 and 1. Integrating $u^5$ gives $1/6$."),
        question("Find $\\int_0^{\\pi/4}\\cos^2(2x)\\,dx$.",["$\\pi/4$","$1/4$","$\\pi/8$","$\\pi/16$"],2,"Write the square using $\\cos(4x)$.", "An antiderivative is $x/2+\\sin(4x)/8$. The oscillating term vanishes at both endpoints.")
      ]
    },
    {
      id: 13,
      intro: "In a tangent–secant product, reserve the factors that form a differential.",
      concepts: [
        {
          "title": "Even secant powers",
          "body": "Save two secants from a positive even power and rewrite the other pairs in terms of tangent.",
          "rule": "$d(\\tan x)=\\sec^2x\\,dx$ and $\\sec^2x=1+\\tan^2x$.",
          "check": {
            "q": "With $u=\\tan x$, what does $\\sec^4x\\,dx$ become?",
            "a": "$(1+u^2)\\,du$. One secant pair supplies $du$."
          }
        },
        {
          "title": "Odd tangent powers",
          "body": "When an odd tangent power comes with a secant, reserve one of each.",
          "rule": "$d(\\sec x)=\\sec x\\tan x\\,dx$ and $\\tan^2x=\\sec^2x-1$.",
          "check": {
            "q": "With $u=\\sec x$, rewrite $\\tan^3x\\sec x\\,dx$.",
            "a": "$(u^2-1)\\,du$. The two remaining tangents give $u^2-1$."
          }
        },
        {
          "title": "Pure tangent powers",
          "body": "Peel off a tangent pair to create an integrable derivative and a lower power.",
          "rule": "$\\tan^n x=\\tan^{n-2}x\\,(\\sec^2x-1)$ for integers $n\\ge2$.",
          "check": {
            "q": "Find an antiderivative of $\\tan^2x$.",
            "a": "$\\tan x-x$, by integrating $\\sec^2x-1$."
          }
        }
      ],
      examples: [
        example("Integrate a pure odd tangent power", "Evaluate $\\int\\tan^3x\\,dx$ on $(-\\pi/2,\\pi/2)$.", "Split $\\tan^3x=\\tan x\\sec^2x-\\tan x$.", "The first term integrates to $\\tan^2x/2$ via $u=\\tan x$. The second uses $\\int\\tan x\\,dx=-\\ln|\\cos x|$.", "The result is $\\tan^2x/2+\\ln|\\cos x|+C$."),
        example("Switch to secant", "Find $\\int \\tan^3x\\sec x\\,dx$.", "Reserve the product $\\sec x\\tan x\\,dx$.", "With $u=\\sec x$, the remaining $\\tan^2x$ becomes $u^2-1$.", "Thus $\\int(u^2-1)\\,du=\\sec^3x/3-\\sec x+C$.")
      ],
      lab: graph("Accumulation under a secant power", "Slide the upper angle in $\\int_0^b \\sec^4x\\,dx$. Observe how quickly the slope grows as the angle increases toward $\\pi/2$.", "Upper angle (radians)", 0.1, 1.3, 0.1, 0.7, b=>({
        answer:"$\\int_0^{"+dec(b)+"}\\sec^4x\\,dx\\approx "+dec(Math.tan(b)+Math.tan(b)**3/3)+"$",
        detail:"Saving $\\sec^2x\\,dx$ changes the integral to $\\int_0^{\\tan b}(1+u^2)\\,du$. The graph records this integral as its upper angle changes.",
        points:curve(0,b,x=>Math.tan(x)+Math.tan(x)**3/3),xLabel:"Upper angle (radians)",yLabel:"Accumulated area",plotLabel:"Accumulation function for secant to the fourth power"
      })),
      practice: [
        question("For $\\int\\tan^6x\\sec^4x\\,dx$, which differential makes the remaining expression a polynomial?",["$du=\\sec^2x\\,dx$ for $u=\\tan x$","$du=\\cos x\\,dx$ for $u=\\sin x$","$du=2x\\,dx$ for $u=x^2$","$du=-\\sin x\\,dx$ for $u=\\cos x$"],0,"Save one secant pair.", "The remaining $\\sec^2x$ becomes $1+u^2$ and the integral is $\\int u^6(1+u^2)\\,du$."),
        question("What is $\\int_0^{\\pi/4}\\tan^2x\\,dx$?",["$1+\\pi/4$","$\\pi/4-1$","$1-\\pi/4$","$1$"],2,"Convert $\\tan^2x$ to $\\sec^2x-1$.", "Evaluate $[\\tan x-x]_0^{\\pi/4}=1-\\pi/4$."),
        question("Find $\\int_0^{\\pi/8}\\tan^3(2x)\\sec^2(2x)\\,dx$.",["$1/2$","$1/4$","$1/16$","$1/8$"],3,"Include the derivative of $2x$ when computing the differential.", "Set $u=\\tan(2x)$. The integral becomes $\\frac12\\int_0^1u^3\\,du=1/8$.")
      ]
    },
    {
      id: 14,
      intro: "Match the radical to a trig identity and choose an angle range on which its sign is known.",
      concepts: [
        {
          "title": "Sine substitution",
          "body": "For $\\sqrt{a^2-x^2}$ with $a>0$, choose $x=a\\sin\\theta$ and $|\\theta|\\le\\pi/2$ so $\\cos\\theta\\ge0$.",
          "rule": "$\\sqrt{a^2-x^2}=a\\cos\\theta$ and $dx=a\\cos\\theta\\,d\\theta$.",
          "check": {
            "q": "If $x=6\\sin\\theta$ on the principal branch, what angle corresponds to $x=-3$?",
            "a": "$\\theta=-\\pi/6$, since $\\sin\\theta=-1/2$."
          }
        },
        {
          "title": "Tangent substitution",
          "body": "For $\\sqrt{a^2+x^2}$ with $a>0$, choose $x=a\\tan\\theta$ on $|\\theta|<\\pi/2$.",
          "rule": "$\\sqrt{a^2+x^2}=a\\sec\\theta$ and $dx=a\\sec^2\\theta\\,d\\theta$.",
          "check": {
            "q": "If $x=4\\tan\\theta$ with $|\\theta|<\\pi/2$, express $\\sin\\theta$ in terms of $x$.",
            "a": "$\\sin\\theta=\\tan\\theta/\\sec\\theta=x/\\sqrt{16+x^2}$."
          }
        }
      ],
      examples: [
        example("Area under a circular arc", "Evaluate $\\int_0^{\\sqrt3}\\sqrt{4-x^2}\\,dx$.", "Set $x=2\\sin\\theta$. The bounds become $0$ and $\\pi/3$, and $\\sqrt{4-x^2}\\,dx=4\\cos^2\\theta\\,d\\theta$.", "Use $4\\cos^2\\theta=2(1+\\cos 2\\theta)$. An antiderivative is $2\\theta+\\sin 2\\theta$.", "At $\\pi/3$ this gives $2\\pi/3+\\sqrt3/2$. Both terms vanish at zero."),
        example("A tangent substitution and a triangle", "Evaluate $\\int (9+x^2)^{-3/2}\\,dx$.", "Set $x=3\\tan\\theta$. The differential contributes $3\\sec^2\\theta$, while the denominator becomes $27\\sec^3\\theta$.", "The new integral is $\\frac19\\int\\cos\\theta\\,d\\theta=\\sin\\theta/9+C$.", "Since $\\tan\\theta=x/3$, use $\\sin\\theta=x/\\sqrt{x^2+9}$. The answer is $x/(9\\sqrt{x^2+9})+C$.")
      ],
      lab: graph("Trace the sine substitution", "Choose the upper angle on the radius-three circle. The endpoint has coordinates $x=3\\sin\\theta$ and $y=\\sqrt{9-x^2}=3\\cos\\theta$.", "Upper angle (degrees)", 10, 90, 5, 45, deg=>{
        const angle=deg*Math.PI/180, b=3*Math.sin(angle), y=3*Math.cos(angle);
        return {answer:"Endpoint $("+dec(b)+", "+dec(y)+")$",detail:"The area from 0 to this x-coordinate is approximately "+dec(4.5*(angle+Math.sin(angle)*Math.cos(angle)))+". Substitution gives $9\\int_0^\\theta\\cos^2t\\,dt$, with angles in radians.",points:curve(0,b,x=>Math.sqrt(Math.max(0,9-x*x))),equalScale:true,bounds:[0,3,0,3],xLabel:"Horizontal position x",yLabel:"Height y",plotLabel:"Portion of the upper semicircle of radius three"};
      }),
      practice: [
        question("Which choice reduces $\\sqrt{25+4x^2}$ to $5\\sec\\theta$ for $|\\theta|<\\pi/2$?",["$x=5\\sin\\theta$","$x=2\\tan\\theta$","$x=(5/2)\\tan\\theta$","$x=(2/5)\\sec\\theta$"],2,"Match $4x^2$ with $25\\tan^2\\theta$.","Taking $2x=5\\tan\\theta$ gives $25+4x^2=25\\sec^2\\theta$."),
        question("Under $x=4\\sin\\theta$ on the principal interval, which angular limits correspond to $x=-2$ and $x=2$?",["$-\\pi/6,\\ \\pi/6$","$-\\pi/3,\\ \\pi/3$","$0,\\ \\pi/2$","$-\\pi/4,\\ \\pi/4$"],0,"Divide each bound by four before applying inverse sine.","The sine values are $-1/2$ and $1/2$. Their principal angles are $-\\pi/6$ and $\\pi/6$."),
        question("Evaluate $\\int_0^2 (4+x^2)^{-3/2}\\,dx$.",["$\\sqrt2/4$","$1/2$","$\\pi/8$","$\\sqrt2/8$"],3,"Use $x=2\\tan\\theta$ and transform the upper limit.","The transformed integral is $\\frac14\\int_0^{\\pi/4}\\cos\\theta\\,d\\theta=\\sqrt2/8$.")
      ]
    },
    {
      id: 15,
      intro: "Complete a square to expose the radical pattern, then choose an angle range that respects its sign.",
      concepts: [
        {
          "title": "Secant substitution",
          "body": "For $\\sqrt{x^2-a^2}$ with $a>0$, use $x=a\\sec\\theta$ in quadrant I for $x>a$ or quadrant II for $x<-a$.",
          "rule": "$\\sqrt{x^2-a^2}=a|\\tan\\theta|$ and $dx=a\\sec\\theta\\tan\\theta\\,d\\theta$.",
          "check": {
            "q": "If $x=2\\sec\\theta$ with $\\pi/2<\\theta<\\pi$, simplify $\\sqrt{x^2-4}$.",
            "a": "$-2\\tan\\theta$, because tangent is negative in quadrant II."
          }
        },
        {
          "title": "Completing the square",
          "body": "Shift the variable to center the quadratic at zero, carrying both endpoints through the shift.",
          "rule": "$x^2+bx+c=(x+b/2)^2+c-b^2/4$.",
          "check": {
            "q": "Which shift turns $x^2+6x+13$ into a sum of squares, and where does $[0,2]$ move?",
            "a": "$u=x+3$ gives $u^2+4$ on $[3,5]$."
          }
        }
      ],
      examples: [
        example("Secant with explicit limits", "Compute $\\int_{2\\sqrt2}^{4}\\frac{dx}{x\\sqrt{x^2-4}}$.", "Set $x=2\\sec\\theta$ on the positive branch. Then $dx=2\\sec\\theta\\tan\\theta\\,d\\theta$ and the root is $2\\tan\\theta$.", "Cancellation leaves $\\tfrac12\\,d\\theta$. At $x=2\\sqrt2$ the angle is $\\pi/4$; at $x=4$ it is $\\pi/3$.", "The value is $\\tfrac12(\\pi/3-\\pi/4)=\\pi/24$."),
        example("Move the center of a radical", "Find $\\int \\frac{dx}{\\sqrt{12+4x-x^2}}$ for $-2<x<6$.", "Complete the square to get $12+4x-x^2=16-(x-2)^2$.", "Set $x-2=4\\sin\\theta$ on the principal sine branch. The numerator and denominator both supply $4\\cos\\theta$, so the integral becomes $\\int d\\theta$.", "Return to $x$ to obtain $\\arcsin((x-2)/4)+C$.")
      ],
      lab: graph("Measure a shifted circular cap", "Change the right endpoint of a region under $y=\\sqrt{9-(x-2)^2}$, starting at the vertical line $x=2$. Track how completion of the square identifies the center.", "Right endpoint b", 2.25, 5, 0.25, 4, b=>{
        const u=b-2;
        const area=(u*Math.sqrt(9-u*u)+9*Math.asin(u/3))/2;
        return {answer:"Area $\\approx "+dec(area)+"$",detail:"With $x-2=3\\sin\\theta$, the upper angle is approximately "+dec(Math.asin(u/3))+" radians. At $b=5$ the region is a quarter disk of area $9\\pi/4$.",points:curve(2,b,x=>Math.sqrt(Math.max(0,9-(x-2)**2))),equalScale:true,bounds:[0,5,0,3],xLabel:"Horizontal position x",yLabel:"Height y",plotLabel:"Upper circular arc from centerline to the right endpoint"};
      }),
      practice: [
        question("On the branch $\\pi/2<\\theta<\\pi$, let $x=5\\sec\\theta$. What is $\\sqrt{x^2-25}$?",["$5\\tan\\theta$","$-5\\tan\\theta$","$5\\sin\\theta$","$-5\\sec\\theta$"],1,"Check the sign of tangent in quadrant II.","The radical is $5|\\tan\\theta|$. In this quadrant $\\tan\\theta<0$, giving $-5\\tan\\theta$."),
        question("Which substitution turns $\\sqrt{x^2-8x+25}$ into $3\\sec\\theta$ on the principal tangent branch?",["$x=4+3\\sin\\theta$","$x=8+5\\tan\\theta$","$x=4+3\\tan\\theta$","$x=3+4\\sec\\theta$"],2,"Complete the square before matching terms.","The radicand is $(x-4)^2+9$. Setting $x-4=3\\tan\\theta$ supplies $9(1+\\tan^2\\theta)$."),
        question("Evaluate $\\int_3^5\\frac{dx}{(x-3)^2+4}$.",["$\\pi/8$","$\\pi/4$","$1/2$","$\\pi/16$"],0,"Translate by 3, then scale the new variable by 2.","An antiderivative is $\\frac12\\arctan((x-3)/2)$. At the bounds this gives $\\tfrac12(\\pi/4-0)=\\pi/8$.")
      ]
    },
    {
      id: 16,
      intro: "Factor the denominator of a proper fraction, whose numerator has smaller degree, before splitting it into simpler terms.",
      concepts: [
        {
          "title": "Linear factors and multiplicity",
          "body": "A linear factor of multiplicity $m$ needs a constant numerator over each of its first $m$ powers.",
          "rule": "$(x-r)^m$ contributes $\\sum_{j=1}^{m} A_j/(x-r)^j$.",
          "check": {
            "q": "Which denominators appear for a proper fraction with denominator $x(x-3)^2$ in lowest terms?",
            "a": "$x$, $x-3$, and $(x-3)^2$."
          }
        },
        {
          "title": "Partial fraction coefficients",
          "body": "For distinct roots $r,s$, clear denominators, then substitute roots or match coefficients in the resulting identity.",
          "rule": "$\\dfrac{P(x)}{(x-r)(x-s)}=\\dfrac A{x-r}+\\dfrac B{x-s}$ gives $P(x)=A(x-s)+B(x-r)$.",
          "check": {
            "q": "If $2x+7=A(x+4)+B(x+1)$, what is $A$?",
            "a": "Set $x=-1$. Then $5=3A$, so $A=5/3$."
          }
        },
        {
          "title": "Integrating linear factors",
          "body": "On intervals avoiding $r$, the denominator power tells you which antiderivative to use.",
          "rule": "For $(x-r)^{-j}$, use $\\ln|x-r|$ if $j=1$ and $(x-r)^{1-j}/(1-j)$ if $j>1$.",
          "check": {
            "q": "Find an antiderivative of $4/(x+2)^2$.",
            "a": "$-4/(x+2)$ by the power rule."
          }
        }
      ],
      examples: [
        example("Two distinct linear factors", "Find $\\int \\frac{5x+2}{(x+2)(x-1)}\\,dx$.", "Write $A/(x+2)+B/(x-1)$ and clear denominators to get $5x+2=A(x-1)+B(x+2)$.", "At $x=-2$, $A=8/3$. At $x=1$, $B=7/3$. Their sum is 5, agreeing with the coefficient of $x$.", "Integrating gives $\\frac83\\ln|x+2|+\\frac73\\ln|x-1|+C$ on each interval avoiding the poles."),
        example("A repeated pole", "Evaluate $\\int\\frac{3x+5}{(x+1)^2}\\,dx$.", "The form is $A/(x+1)+B/(x+1)^2$. Clear denominators to obtain $3x+5=A(x+1)+B$.", "Comparing coefficients yields $A=3$ and $B=2$.", "Integrate to get $3\\ln|x+1|-2/(x+1)+C$. Differentiating the rational term restores the positive second-order pole.")
      ],
      lab: graph("Change a partial-fraction coefficient", "Vary the constant $c$ in $(2x+c)/[(x+1)(x+3)]$. Watch the coefficients redistribute while their sum stays fixed.", "Constant c", 0, 8, 1, 4, c=>{
        const A=(c-2)/2,B=(6-c)/2;
        return {answer:"$A="+A+",\\quad B="+B+"$",detail:"Here $A$ belongs to $1/(x+1)$ and $B$ to $1/(x+3)$. Expanding $A(x+3)+B(x+1)$ gives $A+B=2$ and $3A+B=c$.",points:curve(0,5,x=>A/(x+1)+B/(x+3)),xLabel:"Input x",yLabel:"Function value",plotLabel:"Sum of the two partial fractions on the positive axis"};
      }),
      practice: [
        question("Which list contains all denominators needed for a proper fraction over $x(x+2)^3$ in lowest terms?",["$x,(x+2)^3$","$x,x+2,(x+2)^3$","$x^3,x+2$","$x,x+2,(x+2)^2,(x+2)^3$"],3,"Include every positive power through the multiplicity.","The simple root 0 contributes $x$. The triple root $-2$ contributes the three successive powers of $x+2$."),
        question("If $\\frac{4x+5}{(x+1)(x+4)}=\\frac A{x+1}+\\frac B{x+4}$, what is $A+B$?",["$5$","$4$","$1$","$9$"],1,"Compare the coefficients of the highest power after clearing denominators.","The coefficient of $x$ in $A(x+4)+B(x+1)$ is $A+B$, which must equal 4."),
        question("Evaluate $\\int_0^1\\frac{dx}{(x+1)(x+2)}$.",["$\\ln(3/2)$","$\\ln 2$","$\\ln(4/3)$","$\\ln(2/3)$"],2,"Decompose using two terms with opposite coefficients.","The integrand is $1/(x+1)-1/(x+2)$. Evaluating $[\\ln((x+1)/(x+2))]_0^1$ gives $\\ln(4/3)$.")
      ]
    },
    {
      id: 17,
      intro: "Look for a rational integrand, divide if needed, then integrate its simpler pieces.",
      concepts: [
        {
          "title": "Substitution before partial fractions",
          "body": "When an exponential repeats, change variables to turn the integrand into a rational function.",
          "rule": "For $u=e^x$, replace $e^x$ by $u$ and $dx$ by $du/u$.",
          "check": {
            "q": "What does $\\int dx/(e^x+4)$ become under $u=e^x$?",
            "a": "$\\int du/[u(u+4)]$. The factor $1/u$ comes from $dx$."
          }
        },
        {
          "title": "Polynomial long division",
          "body": "Cancel common factors, preserving excluded points. Divide when the numerator degree reaches or exceeds the denominator degree.",
          "rule": "$P/Q=D+R/Q$ with remainder $R=0$ or $\\deg R<\\deg Q$.",
          "check": {
            "q": "What quotient and remainder come from dividing $x^2+2$ by $x+1$?",
            "a": "Quotient $x-1$, remainder $3$, since $(x+1)(x-1)=x^2-1$."
          }
        },
        {
          "title": "Irreducible quadratic factors",
          "body": "A real quadratic factor with no real roots needs a linear numerator for every power through its multiplicity.",
          "rule": "$q(x)^m$ contributes $\\sum_{j=1}^{m}(A_jx+B_j)/q(x)^j$.",
          "check": {
            "q": "What numerators are needed over $x^2+1$ and $(x^2+1)^2$?",
            "a": "Independent linear numerators $Ax+B$ and $Cx+D$."
          }
        },
        {
          "title": "Logarithm and arctangent terms",
          "body": "For a first-power quadratic denominator $q$, split the numerator into a multiple of $q'$ and a constant.",
          "rule": "$\\int q'/q\\,dx=\\ln|q|+C$. For $a>0$, $\\int dx/(x^2+a^2)=a^{-1}\\arctan(x/a)+C$.",
          "check": {
            "q": "Which part of $(6x+1)/(x^2+4)$ produces a logarithm?",
            "a": "$6x/(x^2+4)$ gives $3\\ln(x^2+4)$ because $(x^2+4)'=2x$."
          }
        }
      ],
      examples: [
        example("One pole and a quadratic", "Find $\\int\\frac{2x^2+x+1}{x(x^2+1)}\\,dx$.", "Set the fraction equal to $A/x+(Bx+C)/(x^2+1)$. Clearing denominators gives $2x^2+x+1=(A+B)x^2+Cx+A$.", "Matching coefficients gives $A=1$, $B=1$, and $C=1$. Separate $(x+1)/(x^2+1)$ into two terms.", "The result is $\\ln|x|+\\tfrac12\\ln(x^2+1)+\\arctan x+C_0$ on either side of zero."),
        example("Divide before integrating", "Evaluate $\\int_0^1\\frac{x^3+2x+3}{x^2+1}\\,dx$.", "Polynomial division gives $x+(x+3)/(x^2+1)$.", "Integrating term by term gives $x^2/2+\\tfrac12\\ln(x^2+1)+3\\arctan x$.", "Substitute 1 and 0 to obtain $\\tfrac12+\\tfrac12\\ln2+3\\pi/4$.")
      ],
      lab: graph("Separate logarithm and arctangent", "Change the constant in $(2x+c)/(1+x^2)$ and inspect its accumulation function. The logarithmic contribution stays fixed.", "Constant c", -3, 4, 1, 1, c=>({
        answer:"$F(1)\\approx "+dec(Math.log(2)+c*Math.PI/4)+"$",detail:"With $F(0)=0$, termwise integration gives $F(x)=\\ln(1+x^2)+c\\arctan x$. At $x=1$ the arctangent contribution is $c\\pi/4$.",points:curve(0,2,x=>Math.log1p(x*x)+c*Math.atan(x)),xLabel:"Upper limit x",yLabel:"Accumulated integral",plotLabel:"Logarithm plus scaled arctangent"
      })),
      practice: [
        question("Which terms should appear for the factor $(x^2+9)^2$?",["$A/(x^2+9)^2$","$(Ax+B)/(x^2+9)^2$","$(Ax+B)/(x^2+9)+(Cx+D)/(x^2+9)^2$","$A/(x-3)^2+B/(x+3)^2$"],2,"Use a numerator of degree below two for each power of the irreducible factor.","Both powers require general linear numerators. Coefficient matching may then set some coefficients to zero."),
        question("What should be done first with $(x^4+1)/(x^2+1)$?",["Divide the numerator by the denominator.","Factor the denominator as $(x-1)(x+1)$.","Apply integration by parts twice.","Assign a constant numerator immediately."],0,"Compare the two degrees.","Division gives $x^2-1+2/(x^2+1)$, and each piece now integrates directly."),
        question("Evaluate $\\int_0^1\\frac{2x+2}{x^2+1}\\,dx$.",["$\\ln2+\\pi/4$","$2\\ln2+\\pi/2$","$\\pi/2$","$\\ln2+\\pi/2$"],3,"One numerator term is the derivative of the denominator.","An antiderivative is $\\ln(x^2+1)+2\\arctan x$. At 1 this is $\\ln2+\\pi/2$, and at 0 it is zero.")
      ]
    },
    {
      id: 18,
      intro: "Replace each infinite endpoint or singularity by its own limit and check that every piece converges.",
      concepts: [
        {
          "title": "Infinite intervals",
          "body": "Integrate to a finite cutoff first. A two-sided infinite interval needs separate limits at each end.",
          "rule": "$\\int_a^\\infty f(x)\\,dx=\\lim_{b\\to\\infty}\\int_a^b f(x)\\,dx$ when the limit is finite.",
          "check": {
            "q": "Evaluate $\\int_1^\\infty x^{-3}\\,dx$ by cutting off at $b$.",
            "a": "$\\lim_{b\\to\\infty}(1-b^{-2})/2=1/2$."
          }
        },
        {
          "title": "Infinite discontinuities",
          "body": "Approach a singular endpoint from inside the interval. Split at an interior singularity and test each side.",
          "rule": "At a singularity $c\\in(a,b)$, both $\\int_a^c f(x)\\,dx$ and $\\int_c^b f(x)\\,dx$ must be finite.",
          "check": {
            "q": "Does $\\int_{-1}^{1}1/x^3\\,dx$ converge?",
            "a": "It diverges. The right-hand integral alone grows to $+\\infty$."
          }
        },
        {
          "title": "Improper power integrals",
          "body": "A larger exponent speeds decay at infinity and strengthens a singularity at zero.",
          "rule": "$\\int_1^\\infty x^{-p}\\,dx$ converges iff $p>1$. $\\int_0^1 x^{-p}\\,dx$ converges iff $p<1$.",
          "check": {
            "q": "Where does $x^{-1/2}$ have a finite integral, on $(0,1]$ or on $[1,\\infty)$?",
            "a": "On $(0,1]$ only, since $1/2<1$."
          }
        }
      ],
      examples: [
        example("Infinity in the upper limit", "Evaluate $\\int_1^\\infty\\frac{6}{(x+2)^2}\\,dx$.", "Replace the upper limit by $b>1$ and take the limit as $b\\to\\infty$.", "An antiderivative is $-6/(x+2)$, giving $2-6/(b+2)$.", "The last term tends to zero, so the improper integral converges to 2."),
        example("A substitution at an improper endpoint", "Evaluate $\\int_0^{\\pi/4}\\frac{\\sec^2 x}{(\\tan x)^{1/3}}\\,dx$.", "The denominator vanishes at zero. Use a lower endpoint $\\varepsilon>0$ and let it approach zero from the right.", "With $u=\\tan x$, the finite integral becomes $\\int_{\\tan\\varepsilon}^1 u^{-1/3}\\,du=\\tfrac32(1-(\\tan\\varepsilon)^{2/3})$.", "As $\\varepsilon\\to0^+$ the value approaches $3/2$. The exponent at zero is below 1.")
      ],
      lab: graph("Find the threshold at infinity", "Change $p$ in $\\int_1^b x^{-p}\\,dx$. The displayed interval ends at $b=30$. Use the antiderivative to predict what continuing to infinity would do.", "Exponent p", 0.5, 2, 0.25, 1.25, p=>{
        const F=x=>p===1 ? Math.log(x) : (x**(1-p)-1)/(1-p);
        return {answer:p>1?"Converges to $1/(p-1)\\approx "+dec(1/(p-1))+"$":"Diverges as the upper bound grows",detail:"At $b=30$ the integral is approximately "+dec(F(30))+". "+(p===1?"Here the growth is logarithmic.":p>1?"The missing tail is approximately "+dec(30**(1-p)/(p-1))+".":"The positive power of the upper bound grows without bound."),points:curve(1,30,F),xLabel:"Upper bound b",yLabel:"Accumulated integral",plotLabel:"Truncated power integral as a function of its upper bound"};
      }),
      practice: [
        question("Does $\\int_{-1}^{1}1/x\\,dx$ converge as an improper integral?",["Yes, to zero","Yes, to one","It diverges","Yes, to two"],2,"An interior singularity requires two separate limits.","The left integral tends to $-\\infty$ and the right to $+\\infty$. Neither is finite, even though symmetric truncations cancel."),
        question("For which value of $p$ do both $\\int_0^1 x^{-p}\\,dx$ and $\\int_1^\\infty x^{-(p+1)}\\,dx$ converge?",["$p=-1$","$p=1/2$","$p=1$","$p=2$"],1,"Write one inequality for each endpoint.","The first integral needs $p<1$. The second needs $p+1>1$. Of the choices, only $1/2$ lies in $(0,1)$."),
        question("Evaluate $\\int_0^\\infty\\frac{3}{(x+2)^2}\\,dx$.",["$2/3$","$3$","It diverges","$3/2$"],3,"Truncate the upper endpoint and integrate the negative power.","The finite integral is $3/2-3/(b+2)$. Its limit is $3/2$.")
      ]
    },
    {
      id: 19,
      intro: "Keep track of both the individual terms and their running totals.",
      concepts: [
        {
          "title": "Explicit and recursive sequences",
          "body": "An explicit rule uses the index directly. A recurrence advances from the stated initial term.",
          "rule": "$a_n=f(n)$ is explicit. $a_{n+1}=g(a_n)$ is recursive and needs a starting value.",
          "check": {
            "q": "If $a_0=2$ and $a_{n+1}=3a_n-1$, what is $a_2$?",
            "a": "$a_1=5$, then $a_2=14$."
          }
        },
        {
          "title": "Terms and partial sums",
          "body": "The change between consecutive running totals gives the newly added term.",
          "rule": "$S_N=\\sum_{n=1}^{N}a_n$ and $a_N=S_N-S_{N-1}$, with $S_0=0$.",
          "check": {
            "q": "If $S_7=3/2$ and $S_8=5/4$, what is $a_8$?",
            "a": "$a_8=5/4-3/2=-1/4$."
          }
        },
        {
          "title": "Series as a limit",
          "body": "An infinite series converges when its finite running totals approach a single finite value.",
          "rule": "$\\sum_{n=1}^\\infty a_n=\\lim_{N\\to\\infty}S_N$ whenever the limit is finite.",
          "check": {
            "q": "A series has $S_N=2-1/(N+1)$ for $N\\ge1$. What is its sum?",
            "a": "$2$, since $1/(N+1)\\to0$."
          }
        }
      ],
      examples: [
        example("A recurrence with a changing increment", "Let $a_1=2$ and $a_{n+1}=a_n+2n+1$. Find the first four terms and verify a formula.", "Starting from 2, the successive increments are 3, 5, and 7. The terms are $2,5,10,17$.", "Subtracting one from each term gives $1,4,9,16$, suggesting $a_n=n^2+1$.", "The formula gives $a_1=2$ and $(n+1)^2+1-(n^2+1)=2n+1$. It satisfies both defining conditions."),
        example("Recover the terms from the totals", "If $S_N=3N/(N+2)$ for $N\\ge1$, find $a_N$ and the infinite sum.", "The same formula gives $S_0=0$. Subtract $S_{N-1}=3(N-1)/(N+1)$ from $S_N$.", "With a common denominator the numerator is $3[N(N+1)-(N-1)(N+2)]=6$. Thus $a_N=6/[(N+1)(N+2)]$.", "The infinite sum is $\\lim_{N\\to\\infty}S_N=3$.")
      ],
      lab: graph("Follow a ball through its rebounds", "A ball drops 2 m and rebounds to half the preceding height each time. Count the initial drop and then choose how many complete up-and-down rebound trips to include.", "Complete rebounds", 1, 10, 1, 3, N=>{
        const distance=n=>6-4*0.5**n;
        return {answer:"Distance after "+N+" rebounds is "+dec(distance(N))+" m",detail:"The latest trip adds "+dec(4*0.5**N)+" m. The distances form $2+4\\sum_{k=1}^N (1/2)^k$, approaching 6 m as the number of rebounds grows.",points:Array.from({length:N+1},(_,n)=>[n,distance(n)]),mode:"dots",xLabel:"Complete rebounds",yLabel:"Total distance (m)",plotLabel:"Discrete cumulative travel after complete rebound trips"};
      }),
      practice: [
        question("With $a_0=3$ and $a_{n+1}=2a_n-1$, what is $a_3$?",["$9$","$15$","$17$","$33$"],2,"Begin at index zero and apply the rule three times.","The successive values are $3,5,9,17$, starting with $a_0=3$."),
        question("A series has $S_4=7$ and $S_5=23/3$. Find $a_5$.",["$2/3$","$23/3$","$14/3$","$7/3$"],0,"The latest term is the change in the running total.","Subtracting the totals gives $a_5=23/3-7=2/3$."),
        question("For $a_n=(-1)^{n+1}$ starting at $n=1$, what do the partial sums do?",["They approach 1.","They grow without bound.","They approach 1/2.","They alternate between 1 and 0."],3,"Write the first four running totals.","The totals are $1,0,1,0,\\ldots$. Their two subsequences have different limits, so the series diverges.")
      ]
    },
    {
      id: 20,
      intro: "A limit must describe every sufficiently late term, including the even and odd terms.",
      concepts: [
        {
          "title": "Sequence limit laws",
          "body": "If $a_n=f(n)$ and $f(x)\\to L$ as $x\\to\\infty$, then $a_n\\to L$.",
          "rule": "If $a_n\\to A$ and $b_n\\to B$, then $a_nb_n\\to AB$ and $a_n/b_n\\to A/B$ when $B\\ne0$.",
          "check": {
            "q": "If $a_n\\to-3$, what does $|a_n|$ approach?",
            "a": "$3$. Continuity gives $|a_n|\\to|A|$ whenever $a_n\\to A$."
          }
        },
        {
          "title": "Squeeze theorem",
          "body": "Bound an oscillating sequence above and below by sequences with the same limit.",
          "rule": "If $l_n\\le a_n\\le u_n$ eventually and $l_n,u_n\\to L$, then $a_n\\to L$.",
          "check": {
            "q": "Why does $\\cos n/\\sqrt n$ tend to zero?",
            "a": "Its absolute value is at most $1/\\sqrt n$, which tends to zero."
          }
        },
        {
          "title": "Subsequence limits",
          "body": "To disprove convergence, find two infinite selections of terms that approach different values.",
          "rule": "If $a_n\\to L$, every subsequence $a_{n_k}$ also tends to $L$.",
          "check": {
            "q": "Does $a_n=2+(-1)^n$ converge?",
            "a": "It diverges. The even terms equal $3$ and the odd terms equal $1$."
          }
        },
        {
          "title": "Monotone convergence and fixed points",
          "body": "A nondecreasing sequence bounded above converges, as does a nonincreasing sequence bounded below.",
          "rule": "If $a_{n+1}=g(a_n)$ converges to $L$ and $g$ is continuous at $L$, then $L=g(L)$.",
          "check": {
            "q": "A convergent sequence satisfies $a_{n+1}=(a_n+6)/2$. What is its limit?",
            "a": "$L=(L+6)/2$ gives $L=6$."
          }
        }
      ],
      examples: [
        example("Squeeze an oscillating term", "Determine $\\lim_{n\\to\\infty}(3+\\cos n)/\\sqrt n$.", "Since $-1\\le\\cos n\\le1$, the numerator is between 2 and 4.", "Therefore $2/\\sqrt n\\le(3+\\cos n)/\\sqrt n\\le4/\\sqrt n$.", "Both bounds tend to 0. The squeeze theorem gives limit 0."),
        example("Establish convergence before solving", "Let $a_1=1$ and $a_{n+1}=\\sqrt{2+a_n}$. Find its limit.", "If $1\\le a_n\\le2$, then $1\\le\\sqrt{2+a_n}\\le2$. Induction keeps every term in this interval.", "On $[1,2]$, $2+x-x^2=(2-x)(x+1)\\ge0$, so $\\sqrt{2+x}\\ge x$. The sequence increases and is bounded above, hence converges.", "Continuity gives $L=\\sqrt{2+L}$. Squaring gives $L=2$ or $-1$, and only 2 is in $[1,2]$.")
      ],
      lab: graph("Change the starting point of a recurrence", "Choose $a_1$ and examine the first eight iterates of $a_{n+1}=\\sqrt{2+a_n}$. Decide whether the approach to 2 is increasing, decreasing, or constant.", "Initial term", 0, 5, 0.25, 0.5, start=>{
        let a=start;
        const points=[[1,a]];
        for(let n=2;n<=8;n++){a=Math.sqrt(2+a);points.push([n,a]);}
        return {answer:"$a_8\\approx "+dec(a)+"$",detail:start===2?"Starting at the fixed point makes every term equal to 2.":start<2?"The terms increase while staying below 2. The sign of $2+x-x^2$ on $[0,2]$ explains the direction.":"The terms decrease while staying above 2. For $x>2$, the update lies strictly between 2 and $x$.",points,mode:"dots",xLabel:"Index n",yLabel:"Term value",plotLabel:"Eight discrete recurrence values"};
      }),
      practice: [
        question("Which sequence is bounded and divergent?",["$n/(n+1)$","$(-1)^n$","$1/n$","$2^{-n}$"],1,"Inspect the even and odd subsequences.","The terms $(-1)^n$ remain in $[-1,1]$, but its even and odd subsequences approach 1 and $-1$ separately."),
        question("Find $\\lim_{n\\to\\infty}(\\sqrt{n^2+4n}-n)$.",["$0$","$4$","It is unbounded.","$2$"],3,"Multiply by the conjugate and divide by $n$.","Rationalizing gives $4n/(\\sqrt{n^2+4n}+n)=4/(\\sqrt{1+4/n}+1)\\to2$."),
        question("Suppose $a_n\\to 3$ and $b_n\\to 0$. Which conclusion always follows?",["$a_nb_n\\to0$","$a_n/b_n$ has a finite limit.","$\\sum b_n$ converges.","$b_n$ is eventually positive."],0,"Check the hypotheses of each limit law.","The product law gives $3\\cdot0=0$. The quotient law requires a nonzero denominator limit, while term convergence alone determines neither summability nor eventual sign.")
      ]
    },
    {
      id: 21,
      intro: "A fixed ratio makes a series geometric, while cancellation between shifted terms makes a series telescope.",
      concepts: [
        {
          "title": "Geometric series",
          "body": "Identify the first term $a$ at the actual starting index and the common ratio $r$. For $a\\ne0$, convergence requires $|r|<1$.",
          "rule": "$S_N=a(1-r^N)/(1-r)$ for $r\\ne1$. If $|r|<1$, the sum is $a/(1-r)$.",
          "check": {
            "q": "What is $\\sum_{n=2}^\\infty(1/3)^n$?",
            "a": "The first term is $1/9$, so the sum is $(1/9)/(1-1/3)=1/6$."
          }
        },
        {
          "title": "Telescoping series",
          "body": "Cancel inside a finite partial sum, keeping all boundary terms before taking the limit.",
          "rule": "$\\sum_{n=1}^{N}(b_n-b_{n+1})=b_1-b_{N+1}$.",
          "check": {
            "q": "Which terms survive in $\\sum_{n=1}^N(b_n-b_{n+2})$ for $N\\ge2$?",
            "a": "$b_1+b_2-b_{N+1}-b_{N+2}$."
          }
        }
      ],
      examples: [
        example("Begin at the indicated index", "Find $\\sum_{n=2}^\\infty 6(-1/3)^n$.", "At $n=2$, the first term is $6/9=2/3$. The common ratio is $-1/3$.", "Its magnitude is below 1, so the finite sums approach a limit.", "The sum is $(2/3)/(1+1/3)=1/2$."),
        example("A two-step cancellation", "Evaluate $\\sum_{n=1}^\\infty 2/[n(n+2)]$.", "Decompose $2/[n(n+2)]=1/n-1/(n+2)$.", "Through index $N$, cancellation gives $S_N=1+1/2-1/(N+1)-1/(N+2)$.", "The last two fractions tend to zero. The sum is $3/2$.")
      ],
      lab: graph("How many boundary terms survive?", "Change the shift $m$ in $\\sum_{n=1}^{N}(1/n-1/(n+m))$. Compare the first sixteen partial sums and the value they approach.", "Index shift m", 1, 6, 1, 2, m=>{
        let sum=0, limit=0;
        for(let n=1;n<=m;n++)limit+=1/n;
        const points=terms(16,n=>{sum+=1/n-1/(n+m);return sum;});
        return {answer:"Sum to infinity $\\approx "+dec(limit)+"$",detail:"After cancellation, $S_N=H_m-\\sum_{j=1}^m 1/(N+j)$ where $H_m=\\sum_{j=1}^m1/j$. At $N=16$, the missing tail is approximately "+dec(limit-sum)+".",points,mode:"dots",xLabel:"Number of terms N",yLabel:"Partial sum",plotLabel:"Partial sums of a telescoping series with shift "+m};
      }),
      practice: [
        question("What is $\\sum_{n=1}^\\infty3(2/5)^n$?",["$5$","$6/5$","$3$","$2$"],3,"The initial index is 1, so compute the first term explicitly.","The first term is $6/5$ and the ratio is $2/5$. The sum is $(6/5)/(3/5)=2$."),
        question("What is $\\sum_{n=2}^\\infty [1/n-1/(n+1)]$?",["$1$","$1/2$","$1/3$","It diverges."],1,"Identify the first uncanceled term.","The partial sum ending at $N$ is $1/2-1/(N+1)$, with limit $1/2$."),
        question("Write $0.2\\overline{36}=0.2363636\\ldots$ as a fraction.",["$26/99$","$23/99$","$13/55$","$2/9$"],2,"Separate the first tenth contribution from the repeated two-digit block.","The expansion is $1/5+(36/1000)/(1-1/100)=1/5+2/55=13/55$.")
      ]
    },
    {
      id: 22,
      intro: "Check the term limit first, then use a decreasing positive function to test convergence or bound a tail.",
      concepts: [
        {
          "title": "Divergence test",
          "body": "Convergence forces the individual terms to vanish. A zero term limit leaves convergence undecided.",
          "rule": "If $a_n$ fails to tend to zero, then $\\sum a_n$ diverges.",
          "check": {
            "q": "What does the divergence test tell you about $\\sum_{n=1}^\\infty n/(2n+1)$?",
            "a": "It diverges because the terms tend to $1/2$."
          }
        },
        {
          "title": "Integral test and p-series",
          "body": "Match $a_n=f(n)$ with a continuous, positive, decreasing function for $x\\ge N$.",
          "rule": "$\\sum_{n=N}^\\infty a_n$ and $\\int_N^\\infty f(x)\\,dx$ converge together. In particular, $\\sum_{n=1}^\\infty n^{-p}$ converges iff $p>1$.",
          "check": {
            "q": "Does $\\sum_{n=1}^\\infty 1/\\sqrt n$ converge?",
            "a": "It diverges by the integral test with $p=1/2$."
          }
        },
        {
          "title": "Integral remainder bounds",
          "body": "For a convergent series meeting the integral test conditions, adjacent tail integrals bracket the omitted sum.",
          "rule": "For $R_N=\\sum_{n=N+1}^\\infty a_n$, $\\int_{N+1}^\\infty f(x)\\,dx\\le R_N\\le\\int_N^\\infty f(x)\\,dx$.",
          "check": {
            "q": "For $\\sum_{n=1}^\\infty n^{-3}$, give an upper bound for the error after 10 terms.",
            "a": "$R_{10}\\le\\int_{10}^\\infty x^{-3}\\,dx=1/200$."
          }
        }
      ],
      examples: [
        example("A logarithm in the numerator", "Does $\\sum_{n=3}^\\infty (\\ln n)/n^2$ converge?", "For $x\\ge3$, the function $f(x)=(\\ln x)/x^2$ is positive and continuous. Its derivative $(1-2\\ln x)/x^3$ is negative, so the integral test applies.", "Integrating by parts gives $\\int_3^b(\\ln x)/x^2\\,dx=(\\ln3+1)/3-(\\ln b+1)/b$.", "The final term tends to zero. The comparison integral is finite, so the series converges. Its sum need not equal the integral."),
        example("Choose a partial sum for a target error", "How many terms suffice, by the integral upper bound, to approximate $\\sum_{n=1}^\\infty 1/n^3$ within $0.001$?", "For $f(x)=x^{-3}$ the hypotheses hold on $[1,\\infty)$. The tail after $N$ terms satisfies $R_N\\le\\int_N^\\infty x^{-3}\\,dx$.", "The integral is $1/(2N^2)$. Requiring it to be below $0.001$ gives $N^2>500$.", "The least integer meeting this bound is 23. Using 23 terms guarantees the requested accuracy.")
      ],
      lab: graph("Bracket the tail of a convergent series", "Choose how many terms of $\\sum_{n=1}^\\infty1/n^2$ to keep. Compare the actual tail, computed using the known sum $\\pi^2/6$, with the two integral estimates.", "Terms kept N", 2, 30, 1, 6, N=>{
        let partial=0;
        const points=terms(N,n=>{partial+=1/(n*n);return Math.PI**2/6-partial;});
        return {answer:"Tail $\\approx "+dec(Math.PI**2/6-partial)+"$",detail:"The lower estimate $1/(N+1)$ is "+dec(1/(N+1))+" and the upper estimate $1/N$ is "+dec(1/N)+". Both decrease as more terms are kept.",points,mode:"dots",xLabel:"Terms kept",yLabel:"Remaining sum",plotLabel:"Actual remaining tail of the reciprocal-squares series"};
      }),
      practice: [
        question("What does the divergence test alone say about $\\sum_{n=1}^\\infty n/(3n+2)$?",["It diverges because the terms approach $1/3$.","It converges to $1/3$.","It is inconclusive because the terms are bounded.","It converges because the terms are positive."],0,"Divide the numerator and denominator by $n$.","The term limit is $1/(3+0)=1/3$. Convergence of the sum would require a zero term limit."),
        question("For which $p$ does $\\sum_{n=2}^\\infty1/[n(\\ln n)^p]$ converge?",["$p\\ge1$","$p>0$","$p>1$","$p<1$"],2,"For fixed real $p$, the function is eventually positive and decreasing. Substitute $u=\\ln x$ in the comparison integral.","The integral becomes $\\int_{\\ln2}^\\infty u^{-p}\\,du$, which converges exactly for $p>1$. A finite initial segment has no effect."),
        question("Which interval bounds $R_{10}$ for $\\sum_{n=1}^\\infty n^{-2}$?",["$[1/12,1/11]$","$[1/11,1/10]$","$[1/100,1/81]$","$[1/10,1/9]$"],1,"Integrate $x^{-2}$ from 11 and from 10 to infinity.","Because $x^{-2}$ decreases, $\\int_{11}^\\infty x^{-2}\\,dx\\le R_{10}\\le\\int_{10}^\\infty x^{-2}\\,dx$. The endpoints are $1/11$ and $1/10$.")
      ]
    }
  ]);
})();
