// Lessons 1–10. Each plot returns ordered points in its labelled coordinates.
(() => {
  const m = String.raw;
  const short = x => Number(x.toFixed(3)).toString();
  const sample = (a, b, n, point) => Array.from({length:n+1}, (_,i) => point(a + (b-a)*i/n));
  const example = (title, prompt, ...steps) => ({title, prompt, steps});
  const question = (prompt, options, correct, hint, solution) => ({prompt, options, correct, hint, solution});

  globalThis.courseLessons.push(...[
    {
      id: 1,
      intro: "Use components to describe a trip, combine motions, or recover a direction.",
      concepts: [
        {
          "title": "Displacement and vector addition",
          "body": "A displacement records the change in each coordinate from start $P$ to finish $Q$.",
          "rule": "$\\overrightarrow{PQ}=Q-P$. For two legs, $\\overrightarrow{PQ}+\\overrightarrow{QR}=\\overrightarrow{PR}$.",
          "check": {
            "q": "Move from $(2,-1)$ to $(5,1)$, then one unit west. What is the total displacement?",
            "a": "$\\langle3,2\\rangle+\\langle-1,0\\rangle=\\langle2,2\\rangle$."
          }
        },
        {
          "title": "Magnitude and unit vectors",
          "body": "Divide a nonzero vector by its length to keep its direction and make its length one.",
          "rule": "For $\\mathbf v=\\langle a,b\\rangle$, $\\|\\mathbf v\\|=\\sqrt{a^2+b^2}$ and $\\widehat{\\mathbf v}=\\mathbf v/\\|\\mathbf v\\|$.",
          "check": {
            "q": "Which unit vector points along $\\langle 5,-12\\rangle$?",
            "a": "The length is $13$, so the direction is $\\langle5/13,-12/13\\rangle$."
          }
        },
        {
          "title": "Components from an angle",
          "body": "Measure the angle $\\theta$ counterclockwise from the positive horizontal axis.",
          "rule": "A vector of length $s$ has components $\\langle s\\cos\\theta,s\\sin\\theta\\rangle$.",
          "check": {
            "q": "What are the components of a length-$4$ vector at $120^\\circ$?",
            "a": "$\\langle4(-1/2),4(\\sqrt3/2)\\rangle=\\langle-2,2\\sqrt3\\rangle$."
          }
        },
        {
          "title": "Circle intersections",
          "body": "Compare the center distance $d$ with the sum and difference of the positive radii $R,r$.",
          "rule": "Two intersections if $|R-r|<d<R+r$, tangency at either bound for distinct centers, and none outside. If $d=0$ and $R=r$, the circles coincide.",
          "check": {
            "q": "Two circles have radii $7$ and $2$ and centers $4$ units apart. How many boundary points do they share?",
            "a": "None. Since $4<7-2$, the smaller circle lies strictly inside the larger."
          }
        }
      ],
      examples: [
        example('A return route', m`A hiker goes from $P=(-2,1)$ to $Q=(2,4)$. Find a unit vector pointing back toward $P$.`,
          m`The return trip begins at $Q$, so its displacement is $P-Q=\langle-4,-3\rangle$.`,
          m`Its length is $\sqrt{(-4)^2+(-3)^2}=5$. Divide both components by 5.`,
          m`The direction is $\langle-4/5,-3/5\rangle$. Both components are negative because the return route runs left and down.`),
        example('Crossing a moving river', m`A kayak moves at $4$ km/h due north relative to water flowing east at $3$ km/h. Find its ground velocity and bearing east of north.`,
          m`Choose east and north as the positive axes. The velocities are $\langle0,4\rangle$ and $\langle3,0\rangle$.`,
          m`Their sum $\langle3,4\rangle$ km/h has magnitude $\sqrt{3^2+4^2}=5$ km/h.`,
          m`Measured from north, the angle satisfies $\tan\theta=3/4$. The bearing is about $36.9^\circ$ east of north.`)
      ],
      lab: {title:'Close a displacement triangle', description:m`Follow $\langle3,1\rangle$, then $\langle t,2\rangle$. Vary the second leg's horizontal component. The closing edge connects the finish to the start.`,
        label:'Horizontal component t', min:-5, max:5, step:1, start:-2,
        evaluate(t) { const x=3+t; return {answer:m`Resultant $\langle${x},3\rangle$`,detail:m`Its length is $\sqrt{${x*x}+9}\approx ${short(Math.hypot(x,3))}$. When $t=-3$, the horizontal displacements cancel.`,points:[[0,0],[3,1],[x,3],[0,0]],bounds:[-2,8,0,3],equalScale:true,xLabel:'Eastward displacement',yLabel:'Northward displacement',plotLabel:'Two legs and their closing edge'}; }
      },
      practice: [
        question(m`A trip runs from $(4,-1)$ to $(-2,7)$. What is the displacement?`,[m`$\langle6,-8\rangle$`,m`$\langle-6,8\rangle$`,m`$\langle2,6\rangle$`,m`$\langle-2,7\rangle$`],1,'Subtract the starting coordinate from the ending coordinate in each slot.',m`The horizontal change is $-2-4=-6$ and the vertical change is $7-(-1)=8$.`),
        question(m`Which vector has length $10$ and points in the direction of $\langle-3,4\rangle$?`,[m`$\langle-30,40\rangle$`,m`$\langle6,-8\rangle$`,m`$\langle-3/2,2\rangle$`,m`$\langle-6,8\rangle$`],3,m`First find the length of $\langle-3,4\rangle$.`,m`Its length is $5$. Scaling both components by $10/5=2$ gives $\langle-6,8\rangle$.`),
        question(m`Two circles have centers $(0,0)$ and $(6,8)$ and radii $4$ and $6$. How do their boundaries meet?`,['Externally tangent','Intersect at two points','Internally tangent','Disjoint with a positive gap'],0,'Compare the distance between the centers to the sum and difference of the radii.',m`The center separation is $\sqrt{6^2+8^2}=10=4+6$. The boundaries meet at one point between the centers.`)
      ]
    },
    {
      id: 2,
      intro: "Use the third coordinate to measure distance in space and describe slices of a sphere.",
      concepts: [
        {
          "title": "Distance in space",
          "body": "Subtract the starting point from the endpoint, then apply the Pythagorean theorem in three coordinates.",
          "rule": "$\\|\\langle a,b,c\\rangle\\|=\\sqrt{a^2+b^2+c^2}$.",
          "check": {
            "q": "How far apart are $(1,2,0)$ and $(3,3,-2)$?",
            "a": "Their displacement is $\\langle2,1,-2\\rangle$, so the distance is $\\sqrt{4+1+4}=3$."
          }
        },
        {
          "title": "Distance to a coordinate plane",
          "body": "The shortest path to a coordinate plane changes only the coordinate perpendicular to it.",
          "rule": "From $(x,y,z)$ the distances to the $xy$, $xz$, and $yz$ planes are $|z|$, $|y|$, and $|x|$.",
          "check": {
            "q": "Which coordinate plane is closest to $(-4,2,-1)$?",
            "a": "The $xy$-plane, one unit away because $|z|=1$."
          }
        },
        {
          "title": "Sphere equation",
          "body": "A sphere consists of points a fixed distance $r$ from its center $(h,k,\\ell)$.",
          "rule": "$(x-h)^2+(y-k)^2+(z-\\ell)^2=r^2$.",
          "check": {
            "q": "What are the center and radius of $(x+1)^2+y^2+(z-4)^2=9$?",
            "a": "The center is $(-1,0,4)$ and the radius is $\\sqrt9=3$."
          }
        },
        {
          "title": "Horizontal sphere slices",
          "body": "For a sphere of radius $r$ centered at height $\\ell$, the plane $z=c$ lies $|c-\\ell|$ units from its center.",
          "rule": "Slice radius squared $=r^2-(c-\\ell)^2$. A positive, zero, or negative result gives a circle, a point, or an empty slice.",
          "check": {
            "q": "What is the radius of the slice of $x^2+y^2+z^2=25$ at $z=-4$?",
            "a": "$\\sqrt{25-(-4)^2}=3$."
          }
        }
      ],
      examples:[
        example('Move a prescribed distance',m`Move $2$ units from $A=(1,0,2)$ toward $B=(3,-2,3)$. Which point do you reach?`,
          m`The travel vector is $\overrightarrow{AB}=\langle2,-2,1\rangle$ and has length $\sqrt{4+4+1}=3$.`,
          m`One unit of travel gives $\mathbf u=\langle2/3,-2/3,1/3\rangle$. Two units give $2\mathbf u=\langle4/3,-4/3,2/3\rangle$.`,
          m`Add the displacement to $A$ to obtain $(7/3,-4/3,8/3)$. This point is two thirds of the way from $A$ to $B$.`),
        example('Recover a sphere from its equation',m`Describe $x^2+y^2+z^2-4x+6z=12$ and its trace in the plane $z=0$.`,
          m`Complete the squares: $x^2-4x=(x-2)^2-4$ and $z^2+6z=(z+3)^2-9$.`,
          m`The result $(x-2)^2+y^2+(z+3)^2=25$ describes a sphere centered at $(2,0,-3)$ with radius $5$.`,
          m`Set $z=0$ to get $(x-2)^2+y^2=16$. The trace has center $(2,0,0)$ and radius $4$.`)
      ],
      lab:{title:'Slice a sphere at different heights',description:m`Intersect $x^2+y^2+z^2=25$ with a horizontal plane $z=h$. The figure looks straight down on the circle of intersection.`,
        label:'Plane height h',min:-5,max:5,step:0.5,start:3,
        evaluate(h){const r=Math.sqrt(25-h*h); return {answer:m`Slice radius $\approx ${short(r)}$`,detail:m`The trace satisfies $x^2+y^2=${short(25-h*h)}$. Opposite heights give the same radius. At $h=\pm5$, the plane touches the sphere at a single point.`,points:sample(0,2*Math.PI,64,t=>[r*Math.cos(t),r*Math.sin(t)]),bounds:[-5,5,-5,5],equalScale:true,xLabel:'x coordinate',yLabel:'y coordinate',plotLabel:'Horizontal trace viewed from above'};}
      },
      practice:[
        question(m`Which point is closest to the $xy$-plane?`,[m`$(1,0,-4)$`,m`$(0,0,3)$`,m`$(8,-2,-1)$`,m`$(0,2,2)$`],2,m`The plane has equation $z=0$.`,m`The perpendicular distance is $|z|$. The four distances are $4,3,1,2$.`),
        question(m`What is the distance from $(2,-1,4)$ to $(-1,3,4)$?`,[m`$5$`,m`$7$`,m`$25$`,m`$\sqrt{41}$`],0,m`The equal third coordinates contribute zero to the squared distance.`,m`The squared length of $\langle-3,4,0\rangle$ is $9+16=25$, so its length is $5$.`),
        question(m`What is the radius of the circle cut from $(x-1)^2+(y+2)^2+(z-3)^2=36$ by $z=5$?`,[m`$2$`,m`$\sqrt{11}$`,m`$6$`,m`$4\sqrt2$`],3,'Substitute the plane height before reading off the radius.',m`At $z=5$, the third square is $4$. The first two squares sum to $32$, so the radius is $\sqrt{32}=4\sqrt2$.`)
      ]
    },
    {
      id:3,
      intro: "Use the dot product to find an angle or isolate the part of a vector acting along a line.",
      concepts: [
        {
          "title": "Dot product and angle",
          "body": "Multiply matching components and add. For nonzero vectors, the sign tells which side of $90^\\circ$ their angle lies on.",
          "rule": "$\\mathbf u\\cdot\\mathbf v=\\sum_i u_i v_i=\\|\\mathbf u\\|\\|\\mathbf v\\|\\cos\\theta$, with $0\\le\\theta\\le\\pi$.",
          "check": {
            "q": "Are $\\langle1,2\\rangle$ and $\\langle2,-1\\rangle$ perpendicular?",
            "a": "Yes. Their dot product is $2-2=0$, so $\\theta=90^\\circ$."
          }
        },
        {
          "title": "Scalar projection",
          "body": "The signed component of $\\mathbf w$ along a nonzero $\\mathbf v$ measures how far $\\mathbf w$ reaches in that direction.",
          "rule": "$\\operatorname{comp}_{\\mathbf v}\\mathbf w=\\dfrac{\\mathbf w\\cdot\\mathbf v}{\\|\\mathbf v\\|}$.",
          "check": {
            "q": "What is the signed component of $\\langle-3,4\\rangle$ along $\\langle2,0\\rangle$?",
            "a": "$(-6)/2=-3$. The negative sign means the projection points left."
          }
        },
        {
          "title": "Vector projection",
          "body": "Project $\\mathbf w$ onto a nonzero $\\mathbf v$ to keep the component along its line. The remainder is perpendicular to $\\mathbf v$.",
          "rule": "$\\operatorname{proj}_{\\mathbf v}\\mathbf w=\\dfrac{\\mathbf w\\cdot\\mathbf v}{\\mathbf v\\cdot\\mathbf v}\\mathbf v$.",
          "check": {
            "q": "Project $\\langle3,1\\rangle$ onto $\\langle1,1\\rangle$.",
            "a": "The multiplier is $(3+1)/(1+1)=2$, so the projection is $\\langle2,2\\rangle$."
          }
        },
        {
          "title": "Work by a constant force",
          "body": "Only the force component along the displacement contributes to work.",
          "rule": "$W=\\mathbf F\\cdot\\mathbf d$ in joules for force $\\mathbf F$ in newtons and displacement $\\mathbf d$ in meters.",
          "check": {
            "q": "A constant force $\\langle-3,4\\rangle$ N acts over displacement $\\langle2,0\\rangle$ m. How much work does it do?",
            "a": "$W=(-3)(2)+4(0)=-6$ J. The force opposes the motion along the path."
          }
        }
      ],
      examples:[
        example('Find a projection and check it',m`Project $\mathbf w=\langle3,-1,2\rangle$ onto $\mathbf v=\langle1,1,0\rangle$.`,
          m`Compute $\mathbf w\cdot\mathbf v=3-1=2$ and $\mathbf v\cdot\mathbf v=2$.`,
          m`The component along the line is $(2/2)\mathbf v=\langle1,1,0\rangle$.`,
          m`Subtract it from $\mathbf w$. The residual $\langle2,-2,2\rangle$ has dot product zero with $\langle1,1,0\rangle$.`),
        example('Work against the motion',m`A constant force $\langle-3,2\rangle$ N acts on an object moving from $(1,2)$ to $(5,3)$ meters. Find the work done by this force.`,
          m`The displacement is $\mathbf d=\langle4,1\rangle$ m.`,
          m`The work is $\langle-3,2\rangle\cdot\langle4,1\rangle=-12+2=-10$ J.`,
          m`The horizontal contribution is negative and larger in magnitude than the positive vertical contribution. The force removes energy from this motion.`)
      ],
      lab:{title:'Watch a projection change sign',description:m`A length-$3$ vector makes an angle $\theta$ with the positive horizontal axis. Its vertical drop to that axis locates its horizontal projection.`,label:'Angle θ (degrees)',min:0,max:180,step:5,start:60,
        evaluate(v){const a=v*Math.PI/180, x=3*Math.cos(a), y=3*Math.sin(a);return {answer:m`Signed horizontal component $\approx ${short(x)}$`,detail:m`The vector projection is $\langle3\cos\theta,0\rangle$. At $90^\circ$ the projection vanishes.`,points:[[0,0],[x,y],[x,0],[0,0]],bounds:[-3,3,0,3],equalScale:true,xLabel:'Horizontal component',yLabel:'Vertical component',plotLabel:'Vector, perpendicular drop, and projection'};}
      },
      practice:[
        question(m`For which $k$ are $\langle2,k,-1\rangle$ and $\langle1,3,2\rangle$ perpendicular?`,[m`$-1$`,m`$0$`,m`$1$`,m`$3$`],1,'Set the sum of the three component products equal to zero.',m`Their dot product is $2+3k-2=3k$. It vanishes at $k=0$.`),
        question(m`What is the angle between $\langle1,1,0\rangle$ and $\langle0,1,1\rangle$?`,[m`$30^\circ$`,m`$45^\circ$`,m`$60^\circ$`,m`$90^\circ$`],2,m`Use $\cos\theta=(\mathbf u\cdot\mathbf v)/(\|\mathbf u\|\|\mathbf v\|)$.`,m`The dot product is $1$ and each length is $\sqrt2$. Hence $\cos\theta=1/2$.`),
        question(m`Find the projection of $\langle0,1,-3\rangle$ onto $\langle2,0,1\rangle$.`,[m`$\langle-6/5,0,-3/5\rangle$`,m`$\langle6/5,0,3/5\rangle$`,m`$\langle0,-3/5,9/5\rangle$`,m`$\langle-6,0,-3\rangle$`],0,'Find the projection coefficient using the squared length of the target vector.',m`The dot product is $-3$ and the target has squared length $5$. Multiply $\langle2,0,1\rangle$ by $-3/5$ to obtain the backward projection.`)
      ]
    },
    {
      id:4,
      intro: "Use an oriented perpendicular to measure area, volume, and the turning effect of a force.",
      concepts: [
        {
          "title": "Cross product and orientation",
          "body": "For $\\mathbf u=\\langle a,b,c\\rangle$ and $\\mathbf v=\\langle d,e,f\\rangle$, curl your right-hand fingers from $\\mathbf u$ toward $\\mathbf v$ to orient a nonzero normal.",
          "rule": "$\\mathbf u\\times\\mathbf v=\\langle bf-ce,cd-af,ae-bd\\rangle$.",
          "check": {
            "q": "In right-handed coordinates, what is $\\mathbf j\\times\\mathbf i$?",
            "a": "$-\\mathbf k$. Reversing $\\mathbf i\\times\\mathbf j=\\mathbf k$ reverses the normal."
          }
        },
        {
          "title": "Parallelogram and triangle areas",
          "body": "Two adjacent side vectors give a base and a perpendicular height through their included angle $\\theta$.",
          "rule": "$A_{\\rm par}=\\|\\mathbf u\\times\\mathbf v\\|=\\|\\mathbf u\\|\\|\\mathbf v\\|\\sin\\theta$ and $A_{\\rm tri}=A_{\\rm par}/2$.",
          "check": {
            "q": "A triangle has sides $3$ and $8$ enclosing $30^\\circ$. What is its area?",
            "a": "$\\tfrac12(3)(8)\\sin30^\\circ=6$ square units."
          }
        },
        {
          "title": "Scalar triple product",
          "body": "For three edge vectors, the dot product with a base normal supplies the perpendicular height factor.",
          "rule": "Parallelepiped volume $V=|\\mathbf w\\cdot(\\mathbf u\\times\\mathbf v)|$.",
          "check": {
            "q": "If $\\mathbf u\\times\\mathbf v=\\langle0,0,4\\rangle$ and $\\mathbf w=\\langle5,1,-2\\rangle$, what volume do the three edges span?",
            "a": "$|4(-2)|=8$ cubic units."
          }
        },
        {
          "title": "Torque and magnetic force",
          "body": "For torque, start with the pivot-to-force vector $\\mathbf r$. For a moving charge $q$, start with velocity $\\mathbf v$.",
          "rule": "$\\boldsymbol\\tau=\\mathbf r\\times\\mathbf F$ and $\\mathbf F_{\\rm mag}=q(\\mathbf v\\times\\mathbf B)$, with magnetic field $\\mathbf B$.",
          "check": {
            "q": "A force $\\mathbf F$ points along a lever from its pivot. How much torque does it produce?",
            "a": "Zero. The lever arm and force are parallel, so $\\mathbf r\\times\\mathbf F=\\mathbf0$."
          }
        }
      ],
      examples:[
        example('Area of a triangle in space',m`Find the area of the triangle with vertices $A=(0,1,0)$, $B=(2,1,0)$, and $C=(0,2,2)$.`,
          m`Choose two sides with common tail $A$: $\overrightarrow{AB}=\langle2,0,0\rangle$ and $\overrightarrow{AC}=\langle0,1,2\rangle$.`,
          m`Their cross product is $\langle0,-4,2\rangle$, with length $\sqrt{20}=2\sqrt5$.`,
          m`The triangle takes half of its parallelogram, giving area $\sqrt5$ square units.`),
        example('Torque about a hinge',m`A force $\langle4,6,0\rangle$ N acts at $\langle0.5,0,0\rangle$ m from a hinge. Find the torque vector.`,
          m`Use position first and force second: $\boldsymbol\tau=\mathbf r\times\mathbf F$.`,
          m`Only the third component survives: $0.5(6)-0(4)=3$. Thus $\boldsymbol\tau=\langle0,0,3\rangle$ N·m.`,
          m`The force along the handle contributes zero. The perpendicular force would rotate the handle counterclockwise when viewed from positive $z$.`)
      ],
      lab:{title:'Flip the orientation of an area',description:m`Span a parallelogram with $\mathbf u=\langle3,0,0\rangle$ and $\mathbf v=\langle1,t,0\rangle$. Drag $t$ through zero and compare its area with its normal's direction.`,label:'Signed height t',min:-4,max:4,step:0.5,start:2,
        evaluate(t){return {answer:m`Area $=${short(3*Math.abs(t))}$ square units`,detail:m`The oriented normal is $\mathbf u\times\mathbf v=\langle0,0,${short(3*t)}\rangle$. The magnitude ignores the sign.`,points:[[0,0],[3,0],[4,t],[1,t],[0,0]],bounds:[0,4,-4,4],equalScale:true,xLabel:'x coordinate',yLabel:'y coordinate',plotLabel:'Parallelogram in the xy-plane'};}
      },
      practice:[
        question(m`Which vector equals $\mathbf j\times\mathbf i$ in a right-handed system?`,[m`$\mathbf i$`,m`$\mathbf j$`,m`$\mathbf k$`,m`$-\mathbf k$`],3,m`Reverse $\mathbf i\times\mathbf j$.`,m`Since $\mathbf i\times\mathbf j=\mathbf k$, reversing the order gives $-\mathbf k$.`),
        question(m`What is $\langle1,2,0\rangle\times\langle0,1,3\rangle$?`,[m`$\langle6,3,1\rangle$`,m`$\langle6,-3,1\rangle$`,m`$\langle-6,3,1\rangle$`,m`$\langle0,2,0\rangle$`],1,'Check your candidate by taking its dot product with both inputs.',m`The components are $2(3)-0(1)=6$, $0(0)-1(3)=-3$, and $1(1)-2(0)=1$.`),
        question(m`Two adjacent sides of a triangle have lengths $4$ and $7$ with included angle $30^\circ$. What is its area?`,[m`$7$`,m`$14$`,m`$7\sqrt3$`,m`$28$`],0,'Start with the area of a parallelogram and take half.',m`The area is $\tfrac12(4)(7)\sin30^\circ=7$.`)
      ]
    },
    {
      id:5,
      intro: "Choose a strip direction, find its length, and integrate over the region.",
      concepts: [
        {
          "title": "Vertical strips",
          "body": "Find intersections or stated endpoints and identify the upper and lower curves on each interval.",
          "rule": "$A=\\int_a^b(\\text{top}-\\text{bottom})\\,dx$.",
          "check": {
            "q": "What is the area between $y=2x$ and $y=x^2$ for $0\\le x\\le2$?",
            "a": "The line is above the parabola, so $A=\\int_0^2(2x-x^2)\\,dx=4/3$."
          }
        },
        {
          "title": "Horizontal strips",
          "body": "Slice horizontally when the left and right edges are easier to describe as functions of height.",
          "rule": "$A=\\int_c^d(\\text{right}-\\text{left})\\,dy$.",
          "check": {
            "q": "Between $x=y$ and $x=y^2$ for $0<y<1$, how wide is a horizontal strip?",
            "a": "The right edge is $x=y$, so the width is $y-y^2$."
          }
        },
        {
          "title": "Crossings and split integrals",
          "body": "Split where the upper or lower boundary changes. A test point between crossings determines the order.",
          "rule": "Over $[a,b]$, $A=\\int_a^b|f(x)-g(x)|\\,dx$.",
          "check": {
            "q": "Where must you split the area between $y=x$ and $y=-x$ on $[-1,2]$?",
            "a": "At $x=0$. The top curve changes from $-x$ to $x$."
          }
        }
      ],
      examples:[
        example('Handle a crossing inside the interval',m`Find the total area between $y=x^3$ and $y=x$ from $x=-1$ to $x=1$.`,
          m`The curves meet at $x=-1,0,1$. At $x=-1/2$, the cubic is higher. At $x=1/2$, the line is higher.`,
          m`The two pieces are mirror images through the origin, so $A=2\int_0^1(x-x^3)\,dx$.`,
          m`Thus $A=2[x^2/2-x^4/4]_0^1=1/2$. Integrating $x-x^3$ straight across would give zero.`),
        example('Turn the strips sideways',m`Find the area enclosed by $x=y^2$ and $x=2-y^2$.`,
          m`The intersections obey $y^2=2-y^2$, hence $y=\pm1$. At $y=0$, the first curve is left of the second.`,
          m`Each horizontal strip extends from $x=y^2$ to $x=2-y^2$. Its width is $2-2y^2$.`,
          m`Integrate $A=\int_{-1}^1(2-2y^2)\,dy=[2y-2y^3/3]_{-1}^1=8/3$.`)
      ],
      lab:{title:'Move the intersection of a line and parabola',description:m`Change the slope $a$ of $y=ax$. The outline follows the line outward and returns along $y=x^2$. Predict how doubling $a$ changes the enclosed area.`,label:'Line slope a',min:0.5,max:4,step:0.5,start:2,
        evaluate(a){return {answer:m`Area $\approx${short(a**3/6)}$ square units`,detail:m`The crossings are at $x=0$ and $x=${a}$. Integrating $ax-x^2$ from $0$ to $a$ gives $a^3/6$, so doubling the slope multiplies the area by eight.`,points:[[0,0],[a,a*a],...sample(a,0,36,x=>[x,x*x]).slice(1)],bounds:[0,4,0,16],xLabel:'x coordinate',yLabel:'y coordinate',plotLabel:'Boundary between the line and parabola'};}
      },
      practice:[
        question(m`For $1\le y\le2$, the left and right boundaries of a region are $x=y-1$ and $x=y^2$. Which integral gives its area?`,[m`$\int_1^2(y^2-y-1)\,dy$`,m`$\int_1^2(y-1-y^2)\,dy$`,m`$\int_1^2(y^2-y+1)\,dy$`,m`$\int_1^2 y^2(y-1)\,dy$`],2,'Write the whole left boundary in parentheses when subtracting.',m`Right minus left is $y^2-(y-1)=y^2-y+1$ throughout the interval.`),
        question(m`What is the area enclosed by $y=3x$ and $y=x^2$?`,[m`$9/2$`,m`$9$`,m`$3/2$`,m`$27/2$`],0,'Find both crossings and check which curve lies above the other between them.',m`The intersections are $0,3$. Then $\int_0^3(3x-x^2)\,dx=[3x^2/2-x^3/3]_0^3=9/2$.`),
        question(m`On $0\le x\le\pi$, where must an area calculation between $y=\sin x$ and $y=\cos x$ switch its top boundary?`,[m`$\pi/2$`,m`$3\pi/4$`,m`$\pi$`,m`$\pi/4$`],3,'Find a crossing and compare the curves on either side.',m`The curves agree at $\pi/4$. Cosine is higher at zero and sine is higher at $\pi/2$. There are no other crossings in the interval.`)
      ]
    },
    {
      id:6,
      intro: "A volume integral adds the areas of slices, each multiplied by its thickness.",
      concepts: [
        {
          "title": "Volume by cross-sections",
          "body": "Sketch one slice perpendicular to the integration axis. Its shape determines the area $A(x)$.",
          "rule": "$V=\\int_a^b A(x)\\,dx$. For width $s$, a square has area $s^2$ and a semicircle of diameter $s$ has area $\\pi s^2/8$.",
          "check": {
            "q": "A solid has semicircular slices of diameter $2x$ for $0\\le x\\le1$. What is its volume?",
            "a": "The slice radius is $x$, so $V=\\int_0^1\\pi x^2/2\\,dx=\\pi/6$."
          }
        },
        {
          "title": "Disk and washer methods",
          "body": "Slice perpendicular to the rotation axis. Measure outer and inner radii $R,r$ from that axis, with $r=0$ for a disk.",
          "rule": "$A=\\pi(R^2-r^2)$. Use $dx$ for a horizontal axis and $dy$ for a vertical axis.",
          "check": {
            "q": "The vertical segment $1\\le y\\le3$ rotates about $y=-1$. What is its washer area?",
            "a": "The radii are $4$ and $2$, giving $\\pi(4^2-2^2)=12\\pi$."
          }
        }
      ],
      examples:[
        example('Triangular cross-sections',m`A base has $0\le x\le2$ and $0\le y\le2-x$. Each perpendicular section at $x$ is an equilateral triangle whose side lies across the base. Find the volume.`,
          m`At position $x$, the triangle has side $s=2-x$. An equilateral triangle has height $\sqrt3\,s/2$.`,
          m`The section has area $A(x)=\sqrt3(2-x)^2/4$. Multiply by the thickness $dx$ and integrate.`,
          m`The volume is $\tfrac{\sqrt3}{4}\int_0^2(2-x)^2\,dx=\tfrac{\sqrt3}{4}\cdot\tfrac83=2\sqrt3/3$.`),
        example('Washers about a shifted axis',m`Revolve the region between $y=x^2$ and $y=x$, $0\le x\le1$, about $y=3$. Find the volume.`,
          m`The axis is above the region. The lower curve is farther from it, so $R=3-x^2$ and $r=3-x$.`,
          m`Use $V=\pi\int_0^1[(3-x^2)^2-(3-x)^2]\,dx$. The integrand inside the brackets expands to $6x-7x^2+x^4$.`,
          m`Integration gives $V=\pi(3-7/3+1/5)=13\pi/15$ cubic units.`)
      ],
      lab:{title:'Build a solid washer by washer',description:m`Revolve the region between $y=x$ and $y=x^2$ on $[0,1]$ about the horizontal axis $y=0$. Move the endpoint to add washers. The plotted height is the area of one washer, and the area under the plotted curve is the volume accumulated so far.`,label:'Endpoint t',min:0.05,max:1,step:0.05,start:0.65,
        evaluate(t){const A=Math.PI*(t*t-t**4), V=Math.PI*(t**3/3-t**5/5);return {answer:m`Volume through $t$ $\approx${V.toFixed(5)}$`,detail:m`The last washer has area $\pi(t^2-t^4)\approx${short(A)}$. The volume is the area under this profile, $\pi(t^3/3-t^5/5)$.`,points:sample(0,t,45,x=>[x,Math.PI*(x*x-x**4)]),bounds:[0,1,0,0.82],xLabel:'Slice position x',yLabel:'Washer area',plotLabel:'Area profile from zero to the selected slice'};}
      },
      practice:[
        question(m`A cross-section is a semicircle whose diameter equals the base width $w$. Which area belongs in the volume integral?`,[m`$\pi w^2$`,m`$\pi w^2/2$`,m`$\pi w^2/4$`,m`$\pi w^2/8$`],3,'Use radius equal to half the width, then take half the disk.',m`The area is $\tfrac12\pi(w/2)^2=\pi w^2/8$.`),
        question(m`Revolve the region $0\le y\le\sqrt{x}$, $0\le x\le4$, about the $x$-axis. Find its volume.`,[m`$4\pi$`,m`$8\pi$`,m`$16\pi$`,m`$16\pi/3$`],1,'Each perpendicular slice is a disk.',m`The squared disk radius is $x$, giving $V=\pi\int_0^4x\,dx=8\pi$.`),
        question(m`The region $0\le x\le y^2$, $0\le y\le1$, is revolved about $x=-1$. Which washer setup is correct?`,[m`$\pi\int_0^1[(1+y^2)^2-1]\,dy$`,m`$\pi\int_0^1 y^4\,dy$`,m`$\pi\int_0^1(1-y^2)^2\,dy$`,m`$2\pi\int_0^1(1+y)y^2\,dy$`],0,'Use horizontal slices and measure both radii from the line one unit to the left.',m`The right edge is $1+y^2$ from the axis. The left edge is $1$ away, which leaves a hole.`)
      ]
    },
    {
      id:7,
      intro: "A strip parallel to the rotation axis sweeps out a cylindrical shell.",
      concepts: [
        {
          "title": "Shell radius and height",
          "body": "Unroll the shell. Its length is the circumference, its height is the strip length, and its thickness is the strip width.",
          "rule": "$dV=2\\pi rh\\,dx$ about a vertical axis $x=c$, with $r=|x-c|$ and $h=\\text{top}-\\text{bottom}$.",
          "check": {
            "q": "A strip at $x=2$ extends from $y=1$ to $y=5$ and rotates about $x=6$. What are $r$ and $h$?",
            "a": "$r=|2-6|=4$ and $h=5-1=4$."
          }
        },
        {
          "title": "Horizontal shells",
          "body": "About a horizontal axis, use horizontal strips and measure each shell’s height from left to right.",
          "rule": "About $y=c$, $V=2\\pi\\int |y-c|\\,[x_{\\rm right}(y)-x_{\\rm left}(y)]\\,dy$ over strips covering the solid once.",
          "check": {
            "q": "The rectangle $0\\le x\\le3$, $0\\le y\\le2$ rotates about $y=0$. What shell integral gives its volume?",
            "a": "$2\\pi\\int_0^2 y(3)\\,dy=12\\pi$."
          }
        },
        {
          "title": "Overlapping shells",
          "body": "Strips on opposite sides of an interior rotation axis can sweep the same part of a shell.",
          "rule": "At each radius, use the combined covered height, counting each overlapping interval once.",
          "check": {
            "q": "The rectangle $-2\\le x\\le2$, $0\\le y\\le1$ rotates about the $y$-axis. Give one $x$-interval that generates every shell once.",
            "a": "$[0,2]$ suffices. The strips at $x$ and $-x$ generate identical shells."
          }
        }
      ],
      examples:[
        example('Shells about a line to the right',m`Revolve $0\le y\le1-x^2$, $0\le x\le1$, about $x=2$. Find the volume.`,
          m`A vertical strip has radius $2-x$ and height $1-x^2$. The outer shells come from strips near $x=0$.`,
          m`Write $V=2\pi\int_0^1(2-x)(1-x^2)\,dx=2\pi\int_0^1(2-x-2x^2+x^3)\,dx$.`,
          m`Evaluating gives $2\pi(2-1/2-2/3+1/4)=13\pi/6$.`),
        example('A horizontal shell',m`The region $y^2\le x\le4$, $0\le y\le2$, rotates about $y=-1$. Find its volume.`,
          m`Use strips parallel to $y=-1$. At height $y$, the shell radius is $y+1$ and the shell height is the horizontal width $4-y^2$.`,
          m`The volume is $2\pi\int_0^2(y+1)(4-y^2)\,dy$. Expand the product to $4y+4-y^3-y^2$.`,
          m`The integral inside is $[2y^2+4y-y^4/4-y^3/3]_0^2=28/3$. Thus $V=56\pi/3$.`)
      ],
      lab:{title:'Move the axis of revolution',description:m`The triangular region under $y=2-x$ on $[0,2]$ rotates about $x=-a$. Move the axis farther left and see which strips gain the most volume.`,label:'Axis offset a',min:0,max:3,step:0.25,start:1,
        evaluate(a){const V=2*Math.PI*(4/3+2*a);return {answer:m`Total volume $\approx${short(V)}$`,detail:m`Each strip contributes $2\pi(x+a)(2-x)\,dx$. Increasing $a$ adds the most to the tallest strips near $x=0$; the integral is $2\pi(4/3+2a)$.`,points:sample(0,2,48,x=>[x,2*Math.PI*(x+a)*(2-x)]),bounds:[0,2,0,38],xLabel:'Strip position x',yLabel:'Volume per unit x',plotLabel:'Shell volume density across the triangle'};}
      },
      practice:[
        question(m`A vertical strip at $x$ in $0\le x\le2$ rotates about $x=5$. What is the shell radius?`,[m`$x$`,m`$5+x$`,m`$5-x$`,m`$2-x$`],2,'The radius is the distance from the strip to the rotation axis.',m`Because $x\le2<5$, the distance $|x-5|$ equals $5-x$.`),
        question(m`The region under $y=x^2$ on $[0,2]$ rotates about the $y$-axis. Find its volume by shells.`,[m`$8\pi$`,m`$4\pi$`,m`$16\pi/3$`,m`$32\pi/5$`],0,m`Multiply $2\pi$ by radius $x$ and height $x^2$.`,m`The volume is $2\pi\int_0^2x^3\,dx=2\pi(4)=8\pi$.`),
        question(m`Revolve the region $0\le x\le1-y^2$, $0\le y\le1$, about $y=0$. Which shell setup works?`,[m`$\pi\int_0^1(1-y^2)^2\,dy$`,m`$2\pi\int_0^1(1-y)(1-y^2)\,dy$`,m`$2\pi\int_0^1y^2(1-y)\,dy$`,m`$2\pi\int_0^1y(1-y^2)\,dy$`],3,'Use horizontal strips. Measure their distance from the horizontal axis.',m`The radius is $y$ and the horizontal length is $1-y^2$. Thus $dV=2\pi y(1-y^2)\,dy$.`)
      ]
    },
    {
      id:8,
      intro: "Measure distance along a curve, then use that distance to find the surface swept out by rotation.",
      concepts: [
        {
          "title": "Arc length",
          "body": "For a smooth graph, a short arc has horizontal and vertical increments $dx$ and $dy$. Choose the simpler derivative.",
          "rule": "$L=\\int ds$, where $ds=\\sqrt{1+(dy/dx)^2}\\,dx$ or $ds=\\sqrt{1+(dx/dy)^2}\\,dy$ along increasing bounds.",
          "check": {
            "q": "How long is $y=3x$ for $0\\le x\\le2$?",
            "a": "The slope is $3$, so $L=\\int_0^2\\sqrt{10}\\,dx=2\\sqrt{10}$."
          }
        },
        {
          "title": "Surface area of revolution",
          "body": "Choose an arc whose rotation covers the surface once. A short piece sweeps a band of circumference $2\\pi r$ and slant width $ds$.",
          "rule": "Lateral area $S=\\int 2\\pi r\\,ds$, where $r$ is the distance to the rotation axis. Add end disks separately if needed.",
          "check": {
            "q": "Rotate $y=2$, $0\\le x\\le3$, about the $x$-axis. What is the lateral area?",
            "a": "Here $r=2$ and $ds=dx$, so $S=\\int_0^3 4\\pi\\,dx=12\\pi$."
          }
        }
      ],
      examples:[
        example('Integrate an arc length',m`Find the length of $y=\tfrac23 x^{3/2}$ on $0\le x\le3$.`,
          m`Differentiate: $y'=\sqrt x$. Squaring first simplifies the length element to $\sqrt{1+x}\,dx$.`,
          m`Thus $L=\int_0^3\sqrt{1+x}\,dx=[\tfrac23(1+x)^{3/2}]_0^3$.`,
          m`The endpoint values give $\tfrac23(8-1)=14/3$ units.`),
        example('Paint a spherical band',m`On a sphere of radius $5$, paint the band between horizontal planes $z=1$ and $z=4$ measured from the center. Find the area.`,
          m`The radial distance from the vertical axis is $r(z)=\sqrt{25-z^2}$. Its derivative is $-z/r$.`,
          m`Then $\sqrt{1+(dr/dz)^2}=\sqrt{(r^2+z^2)/r^2}=5/r$. Multiplication by the circumference $2\pi r$ gives $10\pi\,dz$.`,
          m`So $S=\int_1^4 10\pi\,dz=30\pi$. A band on a radius-$R$ sphere has area $2\pi R$ times its vertical height.`)
      ],
      lab:{title:'Approximate an arc with chords',description:m`Connect equally spaced points of $y=x^2$ on $[0,1]$. Increase the number of segments to compare the polygonal length with the exact arc length.`,label:'Number of chords',min:1,max:16,step:1,start:3,
        evaluate(n){const pts=sample(0,1,n,x=>[x,x*x]);let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);const exact=Math.sqrt(5)/2+Math.asinh(2)/4;return {answer:m`Chord sum $\approx ${L.toFixed(5)}$`,detail:m`The exact length is $\int_0^1\sqrt{1+4x^2}\,dx\approx ${exact.toFixed(5)}$. The shortfall is about $${(exact-L).toFixed(5)}$ units.`,points:pts,bounds:[0,1,0,1],equalScale:true,xLabel:'x coordinate',yLabel:'y coordinate',plotLabel:'Polygonal path connecting points of the parabola'};}
      },
      practice:[
        question(m`For $x=y^2/2$ on $1\le y\le3$, which integral gives the arc length?`,[m`$\int_1^3\sqrt{1+y^4/4}\,dy$`,m`$\int_1^3\sqrt{1+y^2}\,dy$`,m`$\int_1^3(1+y)\,dy$`,m`$\int_1^3 y^2/2\,dy$`],1,m`Use the derivative $dx/dy$ in the length element.`,m`Since $dx/dy=y$, we get $ds=\sqrt{1+y^2}\,dy$.`),
        question(m`The segment $y=2x$, $0\le x\le1$, revolves about the $x$-axis. What is the lateral area?`,[m`$4\pi$`,m`$\pi\sqrt5$`,m`$4\pi\sqrt5$`,m`$2\pi\sqrt5$`],3,m`Use radius $2x$ and $ds=\sqrt5\,dx$.`,m`Integrate $2\pi(2x)\sqrt5$ from $0$ to $1$ to obtain $2\pi\sqrt5$.`),
        question(m`A hemisphere of radius $6$ m rises from an equatorial base. What is the curved area of its highest $2$ vertical meters?`,[m`$12\pi$ m²`,m`$24\pi$ m²`,m`$36\pi$ m²`,m`$48\pi$ m²`],1,'Write the cap as a band whose upper boundary is the top point.',m`For a sphere, $2\pi r\,ds=2\pi R\,dz$. Taking the limit at the top gives area $2\pi(6)(2)=24\pi$ m².`)
      ]
    },
    {
      id:9,
      intro: "Use the quantity that varies along the rod or path to build a mass or work integral.",
      concepts: [
        {
          "title": "Mass from linear density",
          "body": "Linear density $\\lambda(x)$ gives mass per unit length. Integrate over the rod, splitting where its density law changes.",
          "rule": "$m=\\int_a^b\\lambda(x)\\,dx$.",
          "check": {
            "q": "A rod has $1$ m of material at $4$ kg/m followed by $2$ m at $3$ kg/m. What is its mass?",
            "a": "$(1)(4)+(2)(3)=10$ kg."
          }
        },
        {
          "title": "Work by a variable force",
          "body": "Take the signed force component along the positive $x$-axis and use the actual start and end positions.",
          "rule": "$W=\\int_a^b F(x)\\,dx$. Newtons times meters give joules.",
          "check": {
            "q": "A force $F(x)=2-x$ N acts from $x=0$ to $x=4$ m. What is its net work?",
            "a": "$\\int_0^4(2-x)\\,dx=0$ J. The equal positive and negative contributions cancel."
          }
        },
        {
          "title": "Hooke’s law",
          "body": "A linear spring of stiffness $k$ requires an external holding force $kx$ at extension $x$ from its natural length.",
          "rule": "Slow stretching from $a$ to $b$ requires $W=\\tfrac12 k(b^2-a^2)$.",
          "check": {
            "q": "For $k=10$ N/m, how much work stretches a spring from $0.2$ m to $0.4$ m of extension?",
            "a": "$\\tfrac12(10)(0.4^2-0.2^2)=0.6$ J."
          }
        },
        {
          "title": "Lifting a hanging chain",
          "body": "Different links move different distances. Multiply each link’s weight by its own rise $h(x)$.",
          "rule": "$dW=\\lambda(x)g\\,h(x)\\,dx$, with mass per length $\\lambda$ and gravity $g$.",
          "check": {
            "q": "A uniform chain hangs $2$ m below a ledge and weighs $3$ N/m. How much work pulls it onto the ledge?",
            "a": "A link at depth $x$ rises $x$ meters, giving $W=\\int_0^2 3x\\,dx=6$ J."
          }
        }
      ],
      examples:[
        example('A rod with two materials',m`Along a $3$ m rod, the linear density is $2$ kg/m for $0\le x\le1$ and $x+1$ kg/m for $1<x\le3$. Find the mass and average linear density.`,
          m`The first meter contributes $\int_0^1 2\,dx=2$ kg. The second material spans two meters.`,
          m`Its mass is $\int_1^3(x+1)\,dx=[x^2/2+x]_1^3=6$ kg.`,
          m`The total is $8$ kg, so the average density is $8/3$ kg/m.`),
        example('Wind a hanging chain',m`A $5$ m chain of linear mass density $2$ kg/m hangs from a winch. Find the work to wind the entire chain to the top, taking $g=9.8$ m/s².`,
          m`Measure $s$ downward from the winch. The small piece at depth $s$ rises a distance $s$.`,
          m`Its mass is $2\,ds$ and its weight is $19.6\,ds$ newtons, so its work contribution is $19.6s\,ds$.`,
          m`The full work is $\int_0^5 19.6s\,ds=245$ J. As a check, the whole chain weighs $98$ N and its center rises $2.5$ m.`)
      ],
      lab:{title:'Read spring work from a force graph',description:m`An ideal spring needs $F=40x$ newtons to hold it at extension $x$ meters. Adjust the final extension and compare the endpoint force with the work represented by the triangle.`,label:'Final extension (m)',min:0.1,max:1.5,step:0.1,start:0.7,
        evaluate(t){return {answer:m`External work $=${short(20*t*t)}$ J`,detail:m`The final force is $${short(40*t)}$ N. Its average over the stretch is half the final value, so the work is $\tfrac12(40t)t=20t^2$.`,points:[[0,0],[t,40*t],[t,0],[0,0]],bounds:[0,1.5,0,60],xLabel:'Extension (m)',yLabel:'Force (N)',plotLabel:'Area beneath the required spring force'};}
      },
      practice:[
        question(m`A rod has density $\lambda(x)=3+2x$ kg/m on $0\le x\le2$ meters. What is its mass?`,['6 kg','7 kg','10 kg','14 kg'],2,'Integrate the density over the full length.',m`The mass is $[3x+x^2]_0^2=6+4=10$ kg.`),
        question(m`A spring requires $12$ N to hold a $0.3$ m extension. How much additional work stretches it from $0.3$ m to $0.6$ m?`,['1.8 J','3.6 J','7.2 J','5.4 J'],3,m`Find $k$ from $F=kx$. Start the work integral at $0.3$.`,m`Here $k=40$ N/m, so $W=20(0.6^2-0.3^2)=5.4$ J.`),
        question(m`A force along a track is $F(x)=4-x$ N. What signed work does it do as a body moves from $x=2$ m to $x=6$ m?`,['0 J','4 J','8 J','16 J'],0,'Check the sign on each side of the zero of the force.',m`The work is $\int_2^6(4-x)\,dx=0$. The positive triangular area before $x=4$ equals the magnitude of the negative area after it.`)
      ]
    },
    {
      id:10,
      intro: "Use lift distance for pumping work and depth below the surface for hydrostatic pressure.",
      concepts: [
        {
          "title": "Pumping work",
          "body": "A horizontal layer of area $A(y)$ at elevation $y$ rises to outlet elevation $H$. Integrate only through the liquid.",
          "rule": "$W=\\int_a^b\\rho g A(y)(H-y)\\,dy$ for density $\\rho$, gravity $g$, and liquid elevations $a\\le y\\le b$.",
          "check": {
            "q": "Liquid fills a tank from $y=0$ to $y=3$ m, with an outlet at $y=5$ m. How far does the layer at $y=2$ m rise?",
            "a": "$5-2=3$ m. Its lift distance is measured to the outlet."
          }
        },
        {
          "title": "Hydrostatic pressure",
          "body": "In a still fluid of constant density, the weight of liquid overhead makes gauge pressure increase with depth $d$.",
          "rule": "$p=\\rho g d$ in pascals for SI units, with $d$ measured downward from the free surface.",
          "check": {
            "q": "In water with $\\rho g=9800$ N/m³, what is the gauge pressure $0.5$ m below the surface?",
            "a": "$9800(0.5)=4900$ Pa."
          }
        },
        {
          "title": "Hydrostatic force",
          "body": "On a vertical face, pressure is constant across a horizontal strip of width $w(d)$. Use only submerged depths.",
          "rule": "$F=\\int_a^b p(d)w(d)\\,dd$ in newtons for SI units.",
          "check": {
            "q": "A vertical plate is $2$ m wide between depths $1$ and $2$ m. With $\\rho g=9800$ N/m³, what gauge-pressure force acts on one side?",
            "a": "$F=9800\\int_1^2 2d\\,dd=29{,}400$ N."
          }
        }
      ],
      examples:[
        example('Pump a partly filled conical tank',m`An inverted cone is $4$ m tall with radius $2$ m at its rim. It contains water to depth $2$ m. Find the work to pump it over the rim using $\rho g=9800$ N/m³.`,
          m`At height $y$ above the tip, similar triangles give $r(y)=y/2$, hence $A(y)=\pi y^2/4$.`,
          m`Liquid occupies $0\le y\le2$. Its lift distance to the rim is $4-y$. Thus $W=2450\pi\int_0^2 y^2(4-y)\,dy$.`,
          m`The integral is $[4y^3/3-y^4/4]_0^2=20/3$. The work is $49000\pi/3$ J.`),
        example('Integrate pressure over a trapezoid',m`A vertical gate has its $8$ m wide top at the water surface and its $4$ m wide bottom at depth $4$ m. Find the water force on one face using $\rho g=9800$ N/m³.`,
          m`Let $d$ measure depth below the surface. The width changes linearly from $8$ to $4$, so $w(d)=8-d$.`,
          m`A strip has area $(8-d)\,dd$ and pressure $9800d$. Its force contribution is $9800d(8-d)\,dd$.`,
          m`Integrate $9800[4d^2-d^3/3]_0^4=1{,}254{,}400/3$ N, about $418{,}133$ N.`)
      ],
      lab:{title:'Raise the water against a gate',description:m`A gate is $2$ m wide at its base and widens by $1$ m for every meter of height. Set the water height $h$. The plotted force per meter of height combines pressure and width.`,label:'Water height h (m)',min:0.5,max:4,step:0.25,start:2,
        evaluate(h){const F=9.8*(h*h+h**3/6);return {answer:m`Total horizontal force $\approx ${short(F)}$ kN`,detail:m`At height $y$ above the base the depth is $h-y$. Integrating $9.8(h-y)(2+y)$ from $0$ to $h$ gives $9.8(h^2+h^3/6)$ kN.`,points:sample(0,h,45,y=>[y,9.8*(h-y)*(2+y)]),bounds:[0,4,0,90],xLabel:'Height above base (m)',yLabel:'Force per height (kN/m)',plotLabel:'Hydrostatic force density against the wetted face'};}
      },
      practice:[
        question(m`A cylinder has horizontal area $3$ m², water depth $2$ m, and an outlet $5$ m above its bottom. Which integral gives the required pumping work?`,[m`$3\rho g\int_0^5(5-y)\,dy$`,m`$3\rho g\int_0^2(5-y)\,dy$`,m`$3\rho g\int_0^2(2-y)\,dy$`,m`$3\rho g\int_2^5 y\,dy$`],1,'The bounds describe the liquid. The lift distance refers to the outlet.',m`A slice weighing $3\rho g\,dy$ rises $5-y$ meters; the slices start between $0$ and $2$ meters.`),
        question(m`A vertical rectangular window is $2$ m wide and spans depths $1$ to $3$ m below the surface. What force does water exert on one face if $\rho g=9800$ N/m³?`,['39,200 N','58,800 N','78,400 N','117,600 N'],2,m`Use a strip of area $2\,dd$ at depth $d$.`,m`The force is $2(9800)\int_1^3 d\,dd=19600(9-1)/2=78400$ N.`),
        question(m`A vertical triangular plate is $6$ m wide at the water surface and narrows to a point $3$ m below. With depth $d$ measured downward, which integral gives the force on one side?`,[m`$\rho g\int_0^3 d(6-2d)\,dd$`,m`$\rho g\int_0^3 d(2d)\,dd$`,m`$\rho g\int_0^3 6d\,dd$`,m`$\tfrac12\rho g\int_0^3 d(6-2d)\,dd$`],0,'Check the width at both the surface and the tip.',m`The width changes linearly from $6$ at $d=0$ to $0$ at $d=3$, hence $w=6-2d$. The gauge pressure is $\rho g d$.`)
      ]
    }
  ]);
})();
