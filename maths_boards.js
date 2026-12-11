/* ================= Rich Maths boards: figures drawn, labelled, with worked examples ================= */
function BD(tid,i,b){if(TOPICS[tid]&&TOPICS[tid].slides[i])TOPICS[tid].slides[i].board=b}
const fig=(k,L,l)=>({l:l||[],g:{t:'fig',k,L}});

/* maths_3 angles and Pythagoras */
BD('maths_3',0,[fig('angles',{a:'a',b:'b',t:'a + b = 180°'},['h|Angles on a straight line','y|a + b = 180°','s|Example: a = 130° → b = 180 − 130 = 50°','b|Angles round a point add to 360°','p|Vertically opposite angles are equal','s|acute < 90° · right = 90° · obtuse 90°–180° · reflex > 180°'])]);
BD('maths_3',1,[fig('parallel',{a:'70°',b:'70°',c:'110°',d:'110°'},['h|Parallel lines and a transversal','y|Corresponding (F): equal','b|Alternate (Z): equal → 70° and 70°','p|Co-interior (C): add to 180° → 70° + 110°','s|Example: if one angle is 70°, the angle next to it on the line is 110°'])]);
BD('maths_3',2,[fig('tri',{b:'base',h:'',A:''},['h|Angles in a triangle','y|A + B + C = 180°','s|Example: 48° + 67° + C = 180° → C = 65°','b|Isosceles: two equal sides → two equal base angles','p|Equilateral: all 60°','g|Exterior angle = sum of the two opposite interior angles'])]);
BD('maths_3',3,[fig('poly',{c:'n = 6'},['h|Polygons','y|Interior angle sum = (n − 2) × 180°','s|Triangle 180° · Quadrilateral 360° · Pentagon 540° · Hexagon 720°','b|Regular hexagon: each interior angle = 720 ÷ 6 = 120°','p|Each exterior angle = 360° ÷ n = 60°','s|Interior + exterior = 180°'])]);
BD('maths_3',4,[{l:['h|Pythagoras’ theorem','y|a² + b² = c²','s|c is the hypotenuse — the longest side, opposite the right angle','b|Example: a = 6, b = 8','b|c² = 36 + 64 = 100 → c = 10','p|Triples: 3,4,5 · 5,12,13 · 6,8,10 · 8,15,17 · 7,24,25'],g:{t:'tri',a:'a = 6',b:'b = 8',c:'c = 10'}}]);
BD('maths_3',5,[{l:['h|Finding a shorter side','y|a² = c² − b²','s|Ladder 13 m, foot 5 m from the wall:','b|h² = 13² − 5² = 169 − 25 = 144','b|h = √144 = 12 m','p|Always subtract when the hypotenuse is known'],g:{t:'tri',a:'h = 12 m (wall)',b:'5 m',c:'ladder 13 m'}}]);

/* maths_4 shapes */
BD('maths_4',0,[fig('rect',{l:'l = 8 cm',w:'w = 5 cm',A:''},['h|Perimeter = distance all round','y|Rectangle: P = 2(l + w)','s|P = 2(8 + 5) = 26 cm','b|Square: P = 4s','p|Equilateral triangle: P = 3s → s = 24 ÷ 3 = 8 cm','s|Circle: perimeter = circumference = 2πr'])]);
BD('maths_4',1,[
 fig('rect',{l:'l = 8 cm',w:'w = 5 cm',A:'A = 40 cm²'},['h|Rectangle','y|A = l × w','s|8 × 5 = 40 cm²']),
 fig('tri',{b:'b = 10 cm',h:'h = 6 cm',A:''},['h|Triangle','y|A = ½ × b × h','s|½ × 10 × 6 = 30 cm²','s|h must be perpendicular (90°) to the base']),
 fig('para',{b:'b = 25 cm',h:'h = 8 cm',s:''},['h|Parallelogram','y|A = b × h','s|25 × 8 = 200 cm²','s|Use the vertical height, not the slanting side']),
 fig('trap',{a:'a = 6 cm',b:'b = 10 cm',h:'h = 4 cm'},['h|Trapezium','y|A = ½(a + b) × h','s|½(6 + 10) × 4 = 32 cm²','s|a and b are the two parallel sides']),
 fig('rhombus',{d1:'d₁ = 8',d2:'d₂ = 6'},['h|Rhombus / kite','y|A = ½ × d₁ × d₂','s|½ × 8 × 6 = 24 cm²'])]);
BD('maths_4',2,[fig('circ',{r:'r = 7 cm',d:'d = 14 cm',C:''},['h|Circle','y|C = 2πr = πd','s|C = 2 × 22/7 × 7 = 44 cm','b|A = πr²','s|A = 22/7 × 7 × 7 = 154 cm²','p|d = 2r · π ≈ 3.142 or 22/7'])]);
BD('maths_4',3,[fig('cuboid',{l:'l = 5 cm',w:'w = 4 cm',h:'h = 3 cm'},['h|Cuboid','y|V = l × w × h','s|5 × 4 × 3 = 60 cm³','b|Cube: V = s³','p|1 litre = 1000 cm³ · 1 m³ = 1 000 000 cm³']),
 fig('prism',{b:'b',h:'h',l:'length'},['h|Prism','y|V = cross-section area × length','s|Triangle end ½ × 6 × 4 = 12 cm², length 10 cm','s|V = 12 × 10 = 120 cm³'])]);
BD('maths_4',4,[fig('cyl',{r:'r = 7',h:'h = 10'},['h|Cylinder','y|V = πr²h','s|22/7 × 49 × 10 = 1540 cm³','b|Curved area = 2πrh','s|2 × 22/7 × 7 × 10 = 440 cm²']),
 fig('cone',{r:'r = 3',h:'h = 4',l:'l = 5'},['h|Cone','y|V = ⅓πr²h','s|⅓ × π × 9 × 4 = 12π cm³','b|Curved area = πrl = 15π cm²','p|l² = r² + h²']),
 fig('sphere',{r:'r = 3'},['h|Sphere','y|V = ⁴⁄₃πr³','s|⁴⁄₃ × π × 27 = 36π cm³','b|Surface area = 4πr² = 36π cm²','p|Hemisphere = half of each'])]);
BD('maths_4',5,[fig('cuboid',{l:'4',w:'4',h:'4'},['h|Surface area','y|Cube: 6s² → 6 × 16 = 96 cm²','b|Cuboid: 2(lw + lh + wh)','s|5 × 4 × 3: 2(20 + 15 + 12) = 94 cm²','p|Cylinder (closed): 2πr² + 2πrh','s|Open the solid flat (its net) and add every face'])]);

/* maths_7 trigonometry */
BD('maths_7',0,[{l:['h|Name the sides from angle θ','p|Opposite: faces θ','b|Adjacent: next to θ','g|Hypotenuse: longest, faces the right angle','s|If you use the other angle, opposite and adjacent swap'],g:{t:'tri',a:'opposite',b:'adjacent',c:'hypotenuse',ang:'θ'}}]);
BD('maths_7',1,[{l:['h|SOH CAH TOA','y|sin θ = opp / hyp','b|cos θ = adj / hyp','p|tan θ = opp / adj','s|Example: hyp = 20, θ = 30° → opp = 20 × sin 30° = 10','g|sin 30° = ½ · cos 60° = ½ · tan 45° = 1'],g:{t:'tri',a:'opp = 10',b:'adj',c:'hyp = 20',ang:'30°'}}]);
BD('maths_7',3,[{l:['h|Find a side','y|cos 60° = adj / hyp','b|0.5 = 3 / hyp','b|hyp = 3 ÷ 0.5 = 6 m','s|Unknown on top → multiply; at the bottom → divide'],g:{t:'tri',a:'wall',b:'3 m',c:'ladder ?',ang:'60°'}}]);
BD('maths_7',4,[{l:['h|Find an angle','y|tan θ = opp / adj = 4 / 4 = 1','b|θ = tan⁻¹(1) = 45°','s|Calculator: SHIFT then tan','p|Exact values:','s|sin 30 = ½, sin 45 = √2/2, sin 60 = √3/2','s|cos 30 = √3/2, cos 45 = √2/2, cos 60 = ½'],g:{t:'tri',a:'4',b:'4',c:'',ang:'θ'}}]);
BD('maths_7',5,[{l:['h|Any triangle ABC','y|Sine rule: a/sin A = b/sin B = c/sin C','b|Cosine rule: a² = b² + c² − 2bc cos A','p|Area = ½ ab sin C','s|a = 8, A = 30°, B = 45° → b = 8 sin 45° ÷ sin 30° ≈ 11.3'],g:{t:'svg',s:'<path d="M20,150L220,150L80,30Z" stroke="#ffe27a" stroke-width="2.6" fill="none"/><text x="12" y="160" fill="#f4f4ee" font-size="14" font-family="Kalam">A</text><text x="224" y="160" fill="#f4f4ee" font-size="14" font-family="Kalam">B</text><text x="78" y="22" fill="#f4f4ee" font-size="14" font-family="Kalam">C</text><text x="120" y="168" fill="#9fd8ff" font-size="13" font-family="Kalam">c</text><text x="160" y="86" fill="#9fd8ff" font-size="13" font-family="Kalam">a</text><text x="36" y="86" fill="#9fd8ff" font-size="13" font-family="Kalam">b</text>'}}]);

/* maths_8 geometry */
BD('maths_8',0,[fig('simtri',{a:'4 cm',b:'10 cm',k:'k = 10 ÷ 4 = 2.5'},['h|Similar triangles','y|Same angles, sides in the same ratio','b|k = big ÷ small = 2.5','s|6 cm in the small one → 6 × 2.5 = 15 cm','p|Area × k² = 6.25 · Volume × k³'])]);
BD('maths_8',1,[fig('circ',{r:'radius',d:'diameter',C:''},['h|Parts of a circle','y|radius r, diameter d = 2r','b|chord: joins two points on the circle','p|arc: part of the circumference','g|sector: “slice” between two radii','s|segment: between a chord and an arc'])]);
BD('maths_8',2,[fig('semicircle',{},['h|Angle in a semicircle = 90°','s|AB is a diameter, C on the circle → ∠ACB = 90°']),fig('centre',{c:'110°',e:'55°'},['h|Angle at the centre','y|= 2 × angle at the circumference','s|110° at O → 55° at the edge'])]);
BD('maths_8',3,[fig('cyclic',{A:'75°',C:'105°'},['h|Cyclic quadrilateral','y|Opposite angles add to 180°','s|A = 75° → C = 105°']),fig('tangent',{},['h|Tangent ⟂ radius','y|The angle is 90°','b|Two tangents from one point are equal'])]);

/* maths_13 arcs, sectors, solids */
BD('maths_13',3,[fig('cone',{r:'r = 3',h:'h = 4',l:'l = 5'},['h|Cone','y|V = ⅓πr²h = ⅓π(9)(4) = 12π','b|Curved area = πrl = 15π cm²','s|l² = r² + h² → 9 + 16 = 25']),fig('pyr',{b:'base 6 × 6',h:'h = 4'},['h|Pyramid','y|V = ⅓ × base area × h','s|⅓ × 36 × 4 = 48 cm³']),fig('sphere',{r:'r'},['h|Sphere','y|V = ⁴⁄₃πr³ · A = 4πr²'])]);

/* maths_15 lines */
BD('maths_15',4,[{l:['h|Parallel and perpendicular','y|Parallel: same gradient','b|y = 2x + 1 ∥ y = 2x − 3','p|Perpendicular: m₁ × m₂ = −1','s|y = 2x + 1 ⟂ y = −½x + 2'],g:{t:'plot',xr:[-3,4],yr:[-4,5],ticks:false,fn:[['2*x+1','y'],['2*x-3','y'],['-0.5*x+2','p']]}}]);

/* maths_16 vectors */
BD('maths_16',1,[{l:['h|Adding vectors','y|a + b: nose to tail','b|a = (3, 1), b = (1, 3)','p|a + b = (4, 4)','s|2a = (6, 2) · −a = (−3, −1)'],g:{t:'plot',xr:[-1,5],yr:[-1,5],ticks:false,vec:[[0,0,3,1,'y','a'],[3,1,4,4,'b','b'],[0,0,4,4,'p','a + b']]}}]);
BD('maths_16',3,[{l:['h|Position vectors','y|AB = OB − OA','b|A(1, 2), B(5, −1)','p|AB = (4, −3)'],g:{t:'plot',xr:[-1,6],yr:[-2,3],ticks:false,vec:[[0,0,1,2,'y','OA'],[0,0,5,-1,'b','OB'],[1,2,5,-1,'p','AB']],pts:[[1,2,'A'],[5,-1,'B']]}}]);

/* maths_18 transformations on a grid */
BD('maths_18',0,[{l:['h|Translation by (3, 2)','y|every point moves 3 right, 2 up','s|A(1,1) → (4,3)'],g:{t:'plot',xr:[0,7],yr:[0,6],poly:[[[[1,1],[3,1],[1,3]],'y'],[[[4,3],[6,3],[4,5]],'b']],vec:[[1,1,4,3,'p','']]}}]);
BD('maths_18',1,[{l:['h|Reflection in y = x','y|(x, y) → (y, x)','s|(4, 1) → (1, 4)','b|in the x-axis: (x, −y) · y-axis: (−x, y)'],g:{t:'plot',xr:[0,6],yr:[0,6],fn:[['x','w','y = x']],poly:[[[[3,1],[5,1],[5,2]],'y'],[[[1,3],[1,5],[2,5]],'b']]}}]);
BD('maths_18',2,[{l:['h|Rotation 180° about O','y|(x, y) → (−x, −y)','s|(2, 3) → (−2, −3)','b|90° anticlockwise: (x, y) → (−y, x)','p|90° clockwise: (x, y) → (y, −x)'],g:{t:'plot',xr:[-4,4],yr:[-4,4],poly:[[[[1,1],[3,1],[2,3]],'y'],[[[-1,-1],[-3,-1],[-2,-3]],'b']],pts:[[0,0,'O','w']]}}]);
BD('maths_18',3,[{l:['h|Enlargement, scale factor 2, centre O','y|lengths × 2, area × 4','s|(1,1) → (2,2), (2,1) → (4,2)','p|k = ½ makes it smaller'],g:{t:'plot',xr:[0,5],yr:[0,5],poly:[[[[1,1],[2,1],[1,2]],'y'],[[[2,2],[4,2],[2,4]],'b'],[[[0,0],[2,4]],'w',false],[[[0,0],[4,2]],'w',false]]}}]);

/* maths_24 loci */
BD('maths_24',0,[{l:['h|Loci','y|3 cm from P → circle','b|equidistant from A and B → perpendicular bisector','p|equidistant from two lines → angle bisector','g|fixed distance from a line → two parallel lines'],g:{t:'svg',s:'<circle cx="70" cy="90" r="45" stroke="#ffe27a" stroke-width="2.4" fill="none"/><circle cx="70" cy="90" r="3" fill="#f4f4ee"/><text x="62" y="84" fill="#f4f4ee" font-size="12" font-family="Kalam">P</text><line x1="150" y1="90" x2="220" y2="90" stroke="#f4f4ee" stroke-width="2"/><text x="144" y="94" fill="#f4f4ee" font-size="12" font-family="Kalam" text-anchor="end">A</text><text x="226" y="94" fill="#f4f4ee" font-size="12" font-family="Kalam">B</text><line x1="185" y1="30" x2="185" y2="150" stroke="#9fd8ff" stroke-width="2.4" stroke-dasharray="6 4"/>'}}]);

/* maths_6 statistics */
BD('maths_6',0,[{l:['h|Bar chart: favourite subject','y|Maths 7 · English 4','b|Physics 5 · Biology 2','s|Total = 18 students','p|Pie chart angle = frequency ÷ total × 360°','s|Maths: 7 ÷ 18 × 360 = 140°'],g:{t:'bars',v:[7,4,5,2],lab:['Ma','En','Ph','Bi']}}]);

/* maths_12 quadratic, maths_10 sequences */
BD('maths_12',0,[{l:['h|ax² + bx + c = 0','y|2x² − 6x + 4 = 0','b|roots x = 1 and x = 2','s|The roots are where the curve cuts the x-axis','p|vertex at x = −b/2a = 1.5'],g:{t:'plot',xr:[-1,4],yr:[-2,5],fn:[['2*x*x-6*x+4','y']],pts:[[1,0,'1'],[2,0,'2'],[1.5,-0.5,'vertex','b']]}}]);
BD('maths_10',0,[{l:['h|Number patterns','y|7, 16, 25, 34 … (+9) → AP','b|2, 8, 32, 128 … (×4) → GP','p|2, 5, 10, 17 … → n² + 1','s|Differences 3, 5, 7 grow by 2 → look for n²'],g:{t:'bars',v:[7,16,25,34],lab:['T1','T2','T3','T4']}}]);

/* maths_26 calculus: tangent gradient */
BD('maths_26',2,[{l:['h|Gradient at a point','y|y = x³ − 2x² + 5x','b|dy/dx = 3x² − 4x + 5','p|x = 1: 3 − 4 + 5 = 4','s|The tangent line touches the curve with gradient 4'],g:{t:'plot',xr:[-1,3],yr:[-2,10],ticks:false,fn:[['x*x*x-2*x*x+5*x','y'],['4*x','p']],pts:[[1,4,'(1, 4)']]}}]);

/* maths_14 sets: subsets drawn */
BD('maths_14',0,[{l:['h|Set notation','y|A = {1, 2, 3, 4}','b|3 ∈ A · 7 ∉ A','p|n(A) = 4','s|Empty set: ∅ = { }','g|U = universal set (the rectangle)'],g:{t:'venn',a:'1 2 3 4',ab:'',b:'',A:'A',B:''}}]);
