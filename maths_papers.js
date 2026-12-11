/* ================= Prediction papers: Paper 1 and Paper 2 ================= */
const PAPERS={mp1:Object.assign({},PAPER)};
PAPERS.mp1.id='mp1';PAPERS.mp1.title='Mathematics Paper One';PAPERS.mp1.sub='Prediction paper · 2 hours · 100 marks';
function usePaper(id){const p=PAPERS[id]||PAPERS.mp1;Object.keys(PAPER).forEach(k=>delete PAPER[k]);Object.assign(PAPER,p)}
const _startTest=startTest;
startTest=function(kind,id){if(kind==='paper')usePaper(id);_startTest(kind,id)};
function PDX(key,spec){PD[key]=chalkGraph(spec,true);return key}

PAPERS.mp2={id:'mp2',title:'Mathematics Paper Two',sub:'Prediction paper · 2 hours · 100 marks',minutes:120,
 intro:'This paper has two parts. Part One: 20 multiple choice questions, 2 marks each (40 marks). Part Two: 10 structured questions, 6 marks each (60 marks). In Part Two, choose the answer that shows the correct working. TOTAL = 100 marks.',
 parts:[
 {name:'PART ONE: 20 Multiple choice questions = 40 marks',marks:2,qs:[
  {q:'∫(½x² + 4x − 3) dx is:',o:['x³/6 + 2x² − 3x + c','x + 4 + c','x³/2 + 4x² − 3x + c','x³/3 + 2x² − 3 + c'],a:0,why:'½ × x³/3 = x³/6; 4x → 2x²; −3 → −3x; add c.',topic:'maths_26',slide:5},
  {q:'2 cos 2π + sin (3π/2) − 1 is:',o:['0','2','−2','1'],a:0,why:'cos 2π = 1, sin(3π/2) = −1. 2 − 1 − 1 = 0.',topic:'maths_25',slide:2},
  {q:'If sin A = 12/13 and A is acute, then sin 2A is:',o:['120/169','24/13','5/13','60/169'],a:0,why:'cos A = 5/13. sin 2A = 2 × 12/13 × 5/13 = 120/169.',topic:'maths_25',slide:3},
  {q:'For the function f(x) = −x² + 6x − 5, the point (3, 4) is:',o:['a maximum point','a minimum point','not on the curve','a point where the gradient is 6'],a:0,why:'f′(x) = −2x + 6 = 0 at x = 3, f(3) = 4, and f″ = −2 < 0, so it is a maximum.',topic:'maths_26',slide:3},
  {q:'cos 225° is:',o:['−√2/2','√2/2','−1/2','√3/2'],a:0,why:'225° is in quadrant III where cos is negative. Reference angle 45°: cos 225° = −√2/2.',topic:'maths_25',slide:2},
  {q:'The gradient of the tangent to y = x³ − 3x + 1 at x = 2 is:',o:['9','3','12','−1'],a:0,why:'dy/dx = 3x² − 3. At x = 2: 12 − 3 = 9.',topic:'maths_26',slide:2},
  {q:'The interquartile range of 4, 9, 2, 7, 12, 5, 10 is:',o:['6','5','8','10'],a:0,why:'In order: 2, 4, 5, 7, 9, 10, 12. Q1 = 4, Q3 = 10. IQR = 6.',topic:'maths_23',slide:1},
  {q:'A bag contains 5 red, 3 blue and 4 green balls. One ball is picked at random. The probability that it is NOT green is:',o:['2/3','1/3','5/12','1/4'],a:0,why:'Not green = 8 out of 12 = 2/3.',topic:'maths_23',slide:3},
  {q:'The variance of 2, 4, 6, 8, 10 is:',o:['8','4','6','2.8'],a:0,why:'Mean 6. Squared distances 16, 4, 0, 4, 16 → 40. 40 ÷ 5 = 8.',topic:'maths_27',slide:1},
  {q:'The fourth term of (x + y)⁵ is:',o:['10x²y³','5xy⁴','10x³y²','x²y³'],a:0,why:'Fourth term = ⁵C₃ x²y³ = 10x²y³.',topic:'maths_28',slide:3},
  {q:'Given Z₁ = 2 + 3<i>i</i> and Z₂ = 1 − <i>i</i>, then Z₁ Z₂ is:',o:['5 + <i>i</i>','−1 + <i>i</i>','2 − 3<i>i</i>','5 − <i>i</i>'],a:0,why:'(2 + 3<i>i</i>)(1 − <i>i</i>) = 2 − 2<i>i</i> + 3<i>i</i> − 3<i>i</i>² = 2 + <i>i</i> + 3 = 5 + <i>i</i>.',topic:'maths_29',slide:2},
  {q:'Convert 6 [cos 150° + <i>i</i> sin 150°] into rectangular form:',o:['−3√3 + 3<i>i</i>','3√3 + 3<i>i</i>','−3 + 3√3<i>i</i>','3√3 − 3<i>i</i>'],a:0,why:'6 cos 150° = −3√3 and 6 sin 150° = 3.',topic:'maths_29',slide:4},
  {q:'From the Venn diagram, n(A ∩ B) is:',o:['4','10','6','15'],a:0,why:'A ∩ B is the middle region: 4.',topic:'maths_14',slide:1,d:PDX('mp2v',{t:'venn',a:'6',ab:'4',b:'5',out:'3'})},
  {q:'The equation of the parabola with focus (3, 0) and directrix x = −3 is:',o:['y² = 12x','x² = 12y','y² = −12x','y² = 6x'],a:0,why:'y² = 4ax with a = 3: y² = 12x.',topic:'maths_24',slide:1},
  {q:'If f(x) = 2x − 5 and g(x) = x², then (f∘g)(3) is:',o:['13','1','−1','9'],a:0,why:'g(3) = 9; f(9) = 18 − 5 = 13.',topic:'maths_21',slide:1},
  {q:'The mode of 3, 7, 5, 7, 9, 3, 7, 5 is:',o:['7','3','5','9'],a:0,why:'7 appears three times.',topic:'maths_6',slide:4},
  {q:'A set has 5 elements. The number of its subsets is:',o:['32','10','25','16'],a:0,why:'2⁵ = 32.',topic:'maths_14',slide:2},
  {q:'The sum of the first 15 terms of 2 + 5 + 8 + … is:',o:['345','330','360','47'],a:0,why:'S = 15/2 × (4 + 14 × 3) = 7.5 × 46 = 345.',topic:'maths_10',slide:2},
  {q:'The y-intercept of the line through (1, 7) and (3, 3) is:',o:['9','5','−2','7'],a:0,why:'m = (3 − 7)/(3 − 1) = −2. y − 7 = −2(x − 1) → y = −2x + 9.',topic:'maths_15',slide:3},
  {q:'From the diagram, the length of side BC is: (cos 60° = ½)',o:['5 cm','10 cm','8.7 cm','20 cm'],a:0,why:'BC is adjacent to 60° and AC = 10 cm is the hypotenuse: BC = 10 cos 60° = 5 cm.',topic:'maths_7',slide:3,d:PDX('mp2t',{t:'tri',a:'',b:'BC = ?',c:'AC = 10 cm',ang:'60°'})}
 ]},
 {name:'PART TWO: 10 Structured questions = 60 marks (choose the correct working)',marks:6,qs:[
  {q:'If sin A = 3/5 and cos B = 12/13 (A and B acute), find sin(A + B).',o:['sin A cos B + cos A sin B = (3/5)(12/13) + (4/5)(5/13) = 56/65','sin A + sin B = 3/5 + 5/13 = 64/65','sin A cos B − cos A sin B = 36/65 − 20/65 = 16/65','cos A cos B − sin A sin B = 48/65 − 15/65 = 33/65'],a:0,why:'cos A = 4/5 and sin B = 5/13. sin(A + B) = 36/65 + 20/65 = 56/65.',topic:'maths_25',slide:3},
  {q:'Solve 2 sin²x − sin x = 0 for 0° ≤ x ≤ 180°.',o:['sin x(2 sin x − 1) = 0 → sin x = 0 or ½ → x = 0°, 30°, 150°, 180°','2 sin²x = sin x → sin x = 2 → no solution','sin x = ½ only → x = 30°','sin x = 0 only → x = 0°, 180°'],a:0,why:'Factorise; do not divide by sin x, or you lose the solutions where sin x = 0.',topic:'maths_25',slide:4},
  {q:'Evaluate lim (x → 3) (x² − 9)/(x − 3) and ∫₁² (3x² − 2x + 1) dx.',o:['Limit: x + 3 → 6. Integral: [x³ − x² + x]₁² = 6 − 1 = 5','Limit: 0/0 = 0. Integral: 7','Limit: 9. Integral: [6x − 2]₁² = 6','Limit: 6. Integral: 8 − 4 + 2 = 6'],a:0,why:'Factorise and cancel for the limit; integrate, then top value minus bottom value.',topic:'maths_26',slide:0},
  {q:'Find the stationary points of y = x³ − 3x² − 9x + 5 and their nature.',o:['dy/dx = 3x² − 6x − 9 = 3(x − 3)(x + 1) = 0 → (−1, 10) maximum, (3, −22) minimum','dy/dx = 3x² − 6x − 9 = 0 → x = 1, −3 → (1, −6) min','dy/dx = x² − 2x − 3 → (3, 5) max only','dy/dx = 3x² − 6x − 9 → (−1, 0) and (3, 0)'],a:0,why:'y(−1) = −1 − 3 + 9 + 5 = 10; y(3) = 27 − 27 − 27 + 5 = −22. d²y/dx² = 6x − 6: negative at −1 (max), positive at 3 (min).',topic:'maths_26',slide:3},
  {q:'Write z = −1 + √3 <i>i</i> in polar form.',o:['r = √(1 + 3) = 2; quadrant II, θ = 180° − 60° = 120° → 2(cos 120° + <i>i</i> sin 120°)','r = 2; θ = tan⁻¹(√3) = 60° → 2(cos 60° + <i>i</i> sin 60°)','r = 4; θ = 120° → 4(cos 120° + <i>i</i> sin 120°)','r = 2; θ = 300° → 2(cos 300° + <i>i</i> sin 300°)'],a:0,why:'The point (−1, √3) is in quadrant II, so add the quadrant to the reference angle 60°.',topic:'maths_29',slide:4},
  {q:'A bag has 4 red and 6 blue balls. Two are drawn without replacement. Find P(one of each colour).',o:['P(RB) + P(BR) = (4/10)(6/9) + (6/10)(4/9) = 48/90 = 8/15','(4/10)(6/10) = 24/100','(4/10)(6/10) × 2 = 12/25','(4/10)(3/9) + (6/10)(5/9) = 7/15'],a:0,why:'Two orders are possible; without replacement the second fraction is out of 9.',topic:'maths_23',slide:4},
  {q:'Find the mean and standard deviation of 3, 5, 7, 9, 11.',o:['Mean 7; squared deviations 16 + 4 + 0 + 4 + 16 = 40; σ² = 8; σ = 2√2 ≈ 2.83','Mean 7; σ = 40','Mean 35; σ = 8','Mean 7; σ = 8'],a:0,why:'σ is the square root of the variance.',topic:'maths_27',slide:1},
  {q:'How many ways can a committee of 3 be chosen from 5 men and 4 women if it must contain exactly 2 women?',o:['⁴C₂ × ⁵C₁ = 6 × 5 = 30','⁹C₃ = 84','⁴P₂ × ⁵P₁ = 60','⁴C₂ + ⁵C₁ = 11'],a:0,why:'Choose the women and the man separately, then multiply.',topic:'maths_28',slide:2},
  {q:'Find the area enclosed by y = 4 − x² and the x-axis.',o:['Roots x = ±2: ∫₋₂² (4 − x²) dx = [4x − x³/3]₋₂² = 16/3 + 16/3 = 32/3','∫₀⁴ (4 − x²) dx = −16/3','∫₋₂² 4 dx = 16','2 × 4 × ½ = 4'],a:0,why:'Find where the curve meets the x-axis, then integrate between those limits.',topic:'maths_26',slide:6,d:PDX('mp2a',{t:'plot',xr:[-3,3],yr:[-1,5],fn:[['4-x*x','y']],shade:{f:'4-x*x',a:-2,b:2}})},
  {q:'Find the centre and radius of x² + y² + 4x − 6y − 12 = 0.',o:['(x + 2)² + (y − 3)² = 12 + 4 + 9 = 25 → centre (−2, 3), r = 5','centre (2, −3), r = 12','centre (4, −6), r = 5','centre (−2, 3), r = 25'],a:0,why:'Complete the square for x and for y; the radius is the square root.',topic:'maths_24',slide:1}
 ]}
]};
/* spread the correct answers over A–D */
PAPERS.mp2.parts.forEach((p,pi)=>p.qs.forEach((q,i)=>{const k=(i*3+pi+1)%4;if(!k)return;const o=q.o.slice();const r=o.splice(0,k);q.o=o.concat(r);q.a=(q.a-k+4)%4}));
/* remove old duplicate copies of real questions (e2016p1q9 → 2016p1q9) */
(function(){const dup=id=>/^e\d{4}p\d/.test(id)&&(Q[id.slice(1)]||Q[id.slice(1)+'m']);
Object.keys(TOPIC_TEST).forEach(t=>TOPIC_TEST[t]=TOPIC_TEST[t].filter(id=>!dup(id)));
Object.values(TOPICS).forEach(T=>(T.slides||[]).forEach(s=>{if(s.exam)s.exam=s.exam.filter(id=>!dup(id))}));})();
