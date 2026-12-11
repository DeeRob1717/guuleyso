/* ================= MATHS FORM 4 ================= */

/* ---------- maths_26 Calculus: limits, differentiation and integration ---------- */
QQ('2022p1q8','Evaluate the limit as x → ∞ of (4x³ − 1)/(5x³).',['5/4','4/5','3/5','0'],1,'Divide top and bottom by x³: (4 − 1/x³)/5 → 4/5.');
QQ('2016p1q14','The derivative of sin φ is:',['cos φ','tan φ','sin φ','cot φ'],0,'d/dx (sin x) = cos x.');
QQ('2022p1q3','The derivative of sin x is:',['cos x','−cos x','sec x','tan x'],0,'d/dx (sin x) = cos x.');
QQ('2023p1q4','d/dx (cos x) is:',['cos x','sin x','tan x','−sin x'],3,'d/dx (cos x) = −sin x.');
QQ('2009p2q14','d/dx (cos x) is:',['−cos x','sin x','−sin x','tan x'],2,'d/dx (cos x) = −sin x.');
QQ('2016p1q15','If f(x) = cos 3x, then f′(x) is:',['sin x','sin 3x','−3 sin 3x','−sin x'],2,'Chain rule: d/dx cos(3x) = −sin(3x) × 3 = −3 sin 3x.');
QQ('2017p1q10','The derivative of f(x) = 5 sin 2x is:',['−10 cos 2x','10 cos 2x','−5 sin 2x','5 cos 2x'],1,'5 × cos(2x) × 2 = 10 cos 2x.');
QQ('2018p1q23','The derivative of y = sec x is:',['tan²x','sec x tan x','sec²x','1/cos²x'],1,'d/dx (sec x) = sec x tan x.');
QQ('2017p1q8','The differentiation of y = 3x³ − 1 is:',['9x²','9x² − 1','3x²','6x² − x'],0,'3 × 3x² = 9x². The constant −1 becomes 0.');
QQ('2019p1q28','The differentiation of y = 3x³ − 1 equals:',['9x² − 1','3x²','6x² − x','9x²'],3,'dy/dx = 9x² (constants differentiate to 0).');
QQ('2017p1q9','The gradient of the curve y = 4x² + 2 at x = 1 is:',['8','4','−16','2'],0,'dy/dx = 8x. At x = 1: 8.');
QQ('2019p1q9','The slope of the curve y = 3x² − x − 1 at x = 0 is:',['6','−1','2','0'],1,'dy/dx = 6x − 1. At x = 0: −1.');
QQ('2023p1q9','The gradient of the curve y = x³ − 2x² + 5x at x = 1 is:',['5','4','2','12'],1,'dy/dx = 3x² − 4x + 5. At x = 1: 3 − 4 + 5 = 4.');
QQ('2018p1q22','The stationary point of y = −x² + 3x is:',['(3/2, 9/4)','(3, 0)','(3, 18)','(−3/2, −9/4)'],0,'dy/dx = −2x + 3 = 0 → x = 3/2. y = −9/4 + 9/2 = 9/4.');
QQ('2022p1q10','Integrate ∫(3x² + 4x − 5) dx.',['x³ + 2x² − 5x + c','6x + 4 + c','x³ + 4x² − 5x + c','3x³ + 2x² − 5x + c'],0,'Add 1 to each power and divide: x³ + 2x² − 5x + c.');
QQ('2023p1q6','∫(3x² + 2x) dx =',['x³ + 2x² + c','3x² + 2x + c','x³ + x² + c','6x + 2 + c'],2,'3x³/3 + 2x²/2 = x³ + x², plus c.');
QQ('2017p1q16','The value of the definite integral ∫₀¹ (3x − 1) dx is:',['1/2','3/2','1','0'],0,'[3x²/2 − x] from 0 to 1 = 3/2 − 1 = 1/2.');
TP('maths_26',{intro:'Limits, differentiation (gradients, stationary points and the derivatives of sin and cos) and integration (reverse of differentiation, and areas).',
kw:[['Derivative','The gradient function dy/dx.','Ka-soo-saarka (derivative) dy/dx.','Ka-soo-saarka x³ waa 3x².'],
 ['Differentiate','Find the derivative.','Ka soo saar (differentiate).','Ka soo saar 3x³ − 1.'],
 ['Gradient','The steepness of the curve at a point.','Janjeer.','Janjeerka qalooca x = 1.'],
 ['Integrate','Do the reverse of differentiating; find the area.','Isku-dar (integrate).','∫3x² dx = x³ + c.'],
 ['Limit','The value a function gets close to.','Xad (limit).','Xadka marka x → ∞.'],
 ['Stationary point','Where the gradient is 0 (top or bottom of a curve).','Barta joogsiga (janjeerku eber).','dy/dx = 0.'],
 ['Definite integral','An integral with limits a and b; gives a number.','Isku-dar xadaysan.','∫₀¹ (3x − 1) dx = ½.'],
 ['Curve','A graph line that bends.','Qalooc.','Qalooca y = x².']],
s:[
 {t:'Limits',b:{l:['h|Limits','y|lim (x→2) (x + 3) = 5','b|x → ∞: divide by the highest power','p|(4x³ − 1)/5x³ → 4/5']},sim:'A limit is the number the answer gets closer and closer to.',
  n:['If you can, just put the number in.','If you get 0/0, factorise and cancel first.','As x → ∞, 1/x → 0.'],
  ex:['Find lim (x → ∞) (4x³ − 1)/(5x³).','Divide top and bottom by x³','(4 − 1/x³)/5','1/x³ → 0, so the limit is <b>4/5</b>'],q:['2022p1q8'],
  so:'Xadku waa tirada jawaabtu u sii dhawaanayso. Haddii aad awoodid, tirada si toos ah u geli. Haddii aad hesho 0/0, marka hore kala bixi oo baabi’i. Marka x → ∞, 1/x → 0.'},
 {t:'Differentiating powers',b:{l:['h|Power rule','y|y = axⁿ → dy/dx = naxⁿ⁻¹','b|3x³ → 9x²','p|constant → 0'],g:{t:'plot',xr:[-1,3],yr:[-1,8],ticks:false,fn:[['x*x','y','y = x²'],['2*x-1','p']],pts:[[1,1,'gradient 2']]}},sim:'Multiply by the power, then take 1 off the power.',
  n:['Do each term separately.','A number on its own (constant) differentiates to 0.','The derivative gives the gradient at any point.'],
  ex:['Differentiate y = 3x³ − 1.','3x³: 3 × 3 = 9, power 3 − 1 = 2 → 9x²','−1 is a constant → 0','<b>dy/dx = 9x²</b>'],q:['2017p1q8','2019p1q28'],
  so:'Ku dhufo awoodda, kadib awoodda ka jar 1. Xubin kasta gooni u samee. Tiro keligeed ah (joogto) waxay noqotaa 0.'},
 {t:'Gradient of a curve at a point',b:{l:['h|Gradient at x = 1','y|y = x³ − 2x² + 5x','b|dy/dx = 3x² − 4x + 5','p|x = 1: 3 − 4 + 5 = 4']},sim:'Differentiate first, then put in the value of x.',
  ex:['Find the gradient of y = x³ − 2x² + 5x at x = 1.','dy/dx = 3x² − 4x + 5','Put x = 1: 3 − 4 + 5','<b>Gradient = 4</b>'],q:['2017p1q9','2019p1q9','2023p1q9'],
  so:'Marka hore ka soo saar (differentiate), kadib geli qiimaha x.'},
 {t:'Stationary points',b:{l:['h|dy/dx = 0','y|y = −x² + 3x','b|−2x + 3 = 0 → x = 3/2','p|y = 9/4 (maximum)'],g:{t:'plot',xr:[-1,4],yr:[-2,3],fn:[['-x*x+3*x','y']],pts:[[1.5,2.25,'(3/2, 9/4)']]}},sim:'At the top or bottom of a curve, the gradient is zero.',
  n:['Second derivative d²y/dx² < 0 → maximum. > 0 → minimum.'],
  ex:['Find the stationary point of y = −x² + 3x.','dy/dx = −2x + 3 = 0','x = 3/2','y = −9/4 + 9/2 = 9/4 → <b>(3/2, 9/4)</b>'],q:['2018p1q22'],
  so:'Korka ama hoosta qalooca, janjeerku waa eber. Xalli dy/dx = 0. Ka-soo-saarka labaad < 0 → ugu sarrayn; > 0 → ugu hooseyn.'},
 {t:'Derivatives of trig functions',b:{l:['h|Trig derivatives','y|sin x → cos x','b|cos x → −sin x','p|sin ax → a cos ax','g|sec x → sec x tan x']},sim:'Learn these by heart. If there is a number inside (like 3x), multiply by it.',
  n:['Chain rule: cos 3x → −sin 3x × 3 = −3 sin 3x.','tan x → sec²x.'],
  ex:['Differentiate f(x) = 5 sin 2x.','sin 2x → cos 2x × 2','5 × 2 cos 2x','<b>f′(x) = 10 cos 2x</b>'],q:['2016p1q14','2022p1q3','2023p1q4','2009p2q14','2016p1q15','2017p1q10','2018p1q23'],
  so:'Kuwan xifdi. sin x → cos x. cos x → −sin x. Haddii tiro gudaha ku jirto (sida 3x), ku dhufo tiradaas.'},
 {t:'Integration',b:{l:['h|Reverse of differentiation','y|∫xⁿ dx = xⁿ⁺¹/(n + 1) + c','b|∫3x² dx = x³ + c','p|always add + c']},sim:'Add 1 to the power, then divide by the new power. Do not forget + c.',
  ex:['Find ∫(3x² + 4x − 5) dx.','3x² → x³; 4x → 2x²; −5 → −5x','Add the constant c','<b>x³ + 2x² − 5x + c</b>'],q:['2022p1q10','2023p1q6'],
  so:'Awoodda ku dar 1, kadib u qaybi awoodda cusub. Ha illoobin + c. Isku-dargu (integration) waa rogaalka ka-soo-saarka.'},
 {t:'Definite integrals and area',b:{l:['h|Area under a curve','y|∫ₐᵇ f(x) dx = [F(x)]ₐᵇ','b|= F(b) − F(a)','p|∫₀² x² dx = 8/3'],g:{t:'plot',xr:[-1,3],yr:[-1,5],ticks:false,fn:[['x*x','y']],shade:{f:'x*x',a:0,b:2}}},sim:'Integrate, put in the top number, put in the bottom number, and subtract.',
  ex:['Find ∫₀¹ (3x − 1) dx.','Integrate: [3x²/2 − x]','Top: 3/2 − 1 = 1/2. Bottom: 0','Answer: <b>1/2</b>'],q:['2017p1q16'],
  so:'Isku dar (integrate), geli tirada sare, geli tirada hoose, kadib kala jar. Natiijadu waa bedka hoos yaal qalooca.'}
]});

/* ---------- maths_27 Statistics: dispersion and standard deviation ---------- */
QQ('x27a','The standard deviation of 2, 4, 4, 4, 5, 5, 7, 9 is:',['2','4','5','1.5'],0,'Mean = 40/8 = 5. Squared deviations sum to 32. Variance = 32/8 = 4, so SD = 2.');
QQ('x27b','The variance of a data set is 16. Its standard deviation is:',['4','8','256','16'],0,'SD = √variance = √16 = 4.');
QQ('x27c','Every number in a data set is increased by 5. The standard deviation:',['stays the same','increases by 5','is multiplied by 5','decreases by 5'],0,'Adding the same number moves all values together; the spread does not change.');
TP('maths_27',{intro:'Measures of spread: range, interquartile range, mean deviation, variance and standard deviation, for lists and frequency tables.',
kw:[['Dispersion','How spread out the data is.','Kala-firdhin (sida xogtu u kala fidsan tahay).','Kala-firdhinta xogta.'],
 ['Standard deviation','The usual distance of values from the mean (σ).','Leexashada caadiga ah (σ).','σ = 2.'],
 ['Variance','The mean of the squared distances from the mean. σ².','Kala-duwanaansho (σ²).','σ² = 4.'],
 ['Deviation','The distance of a value from the mean (x − x̄).','Leexasho.','x − x̄.'],
 ['Range','Largest − smallest.','Kala fogaansho.','9 − 2 = 7.'],
 ['Mean','The average: sum ÷ number.','Celcelis.','x̄ = 5.'],
 ['Spread','How far apart the values are.','Fidsanaan.','Fidsanaan yar.'],
 ['Frequency','How many times a value appears.','Soo-noqnoqosho.','f = 3.']],
s:[
 {t:'Why measure spread?',b:{l:['h|Same mean, different spread','y|A: 5, 5, 5, 5 → spread 0','b|B: 1, 3, 7, 9 → big spread','p|both have mean 5']},sim:'Two classes can have the same average but very different marks. Spread tells us how different the values are.',
  n:['Range is quick but uses only two values.','IQR ignores extreme values.','Standard deviation uses every value.'],
  so:'Laba fasal waxay yeelan karaan isla celceliska laakiin dhibcaha aad u kala duwan. Fidsanaantu waxay sheegtaa inta qiimayaashu kala duwan yihiin. Leexashada caadiga ah waxay isticmaashaa qiime kasta.'},
 {t:'Variance and standard deviation',b:{l:['h|Standard deviation','y|x̄ = Σx / n','b|σ² = Σ(x − x̄)² / n','p|σ = √σ²']},sim:'Find the mean. Find how far each value is from the mean, square it, find the average of these squares, then take the square root.',
  n:['Another form: σ² = Σx²/n − x̄².','Small σ → the data is close to the mean. Big σ → the data is spread out.'],
  ex:['Find σ for 2, 4, 4, 4, 5, 5, 7, 9.','Mean = 40 ÷ 8 = 5','(x − 5)²: 9, 1, 1, 1, 0, 0, 4, 16 → sum 32','σ² = 32 ÷ 8 = 4, so <b>σ = 2</b>'],q:['x27a','x27b'],
  so:'Hel celceliska. Hel inta qiime kastaa celceliska u jiro, laba-jibbaar, hel celceliska laba-jibbaarradaas, kadib qaado xididka. σ yar → xogtu celceliska ayay u dhow tahay.'},
 {t:'Frequency tables',b:{l:['h|With frequencies','y|x̄ = Σfx / Σf','b|σ² = Σfx² / Σf − x̄²','p|make columns: x, f, fx, fx²']},sim:'Make a table with columns x, f, fx and fx². Add each column, then use the formula.',
  n:['For grouped data, use the mid-point of each class as x.'],
  so:'Samee shax leh tiirarka x, f, fx iyo fx². Tiir kasta isku dar, kadib isticmaal qaacidada. Xogta kooxaysan, isticmaal bartamaha koox kasta.'},
 {t:'Changing the data',b:{l:['h|Effects on σ','y|add k to every value: σ stays the same','b|multiply every value by k: σ × k','p|mean changes in both cases']},sim:'Adding the same number does not change the spread. Multiplying does.',
  q:['x27c'],
  so:'Isla tiro ku darista qiime kasta ma beddesho fidsanaanta. Ku dhufashadu way beddeshaa: σ waxay ku dhuftaa k.'}
]});

/* ---------- maths_28 Permutations, combinations and probability ---------- */
QQ('2018p1q27','¹⁰C₂ is equal to:',['45','90','10!','10!/2!'],0,'¹⁰C₂ = 10 × 9 ÷ (2 × 1) = 45.');
QQ('2022p1q4','Evaluate ⁶C₄.',['120','60','30','15'],3,'⁶C₄ = ⁶C₂ = 6 × 5 ÷ 2 = 15.');
QQ('2016p2q5','¹⁰C₃ is:',['120','240','360','720'],0,'10 × 9 × 8 ÷ (3 × 2 × 1) = 720 ÷ 6 = 120.');
QQ('2019p2q18','What integer is equal to 8!?',['4320','4032','40 320','43 020'],2,'8! = 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1 = 40 320.');
QQ('2008p2q7','Six students work out in pairs. How many different pairs can be made?',['12','15','30','36'],1,'⁶C₂ = 6 × 5 ÷ 2 = 15.');
QQ('2023p1q11','In how many ways can 2 blue and 3 red balls be arranged in a row?',['10','20','120','6'],0,'5!/(2! × 3!) = 120 ÷ 12 = 10.');
QQ('2023p1q10','Using the binomial expansion of (x − 2)³, the coefficient of the x term is:',['−6','12','−12','6'],1,'(x − 2)³ = x³ − 6x² + 12x − 8. The x term is 12x.');
QQ('2018p1q25','If you roll two dice, the probability of getting a sum of 7 is:',['6/36','5/36','7/36','1/36'],0,'Pairs (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 out of 36.');
QQ('x28a','How many ways can 4 students stand in a line?',['24','16','4','12'],0,'4! = 4 × 3 × 2 × 1 = 24.');
QQ('x28b','⁷P₂ equals:',['42','21','14','49'],0,'⁷P₂ = 7 × 6 = 42.');
TP('maths_28',{intro:'Counting: factorials, permutations (order matters), combinations (order does not matter), the binomial expansion and probability with counting.',
kw:[['Factorial','n! = n × (n − 1) × … × 1.','Faktooriyaal: n!.','4! = 24.'],
 ['Permutation','An arrangement where order matters (ⁿPᵣ).','Habayn (kala horraysiinta waa muhiim).','⁷P₂ = 42.'],
 ['Combination','A selection where order does not matter (ⁿCᵣ).','Xulasho (kala horraysiintu muhiim ma aha).','¹⁰C₂ = 45.'],
 ['Arrange','Put in order.','Habee (kala horraysii).','Habee 5 kubbadood.'],
 ['Select','Choose without caring about order.','Dooro.','Dooro 2 arday.'],
 ['Binomial expansion','Expanding (a + b)ⁿ using combinations.','Fidinta laba-xubneedka.','(x − 2)³.'],
 ['Coefficient','The number in front of a term.','Isku-dhufte.','Isku-dhufteha x waa 12.'],
 ['Evaluate','Work out the value.','Xisaabi.','Xisaabi ⁶C₄.']],
s:[
 {t:'Factorials',b:{l:['h|n!','y|4! = 4 × 3 × 2 × 1 = 24','b|8! = 40 320','p|0! = 1']},sim:'n! means multiply all the whole numbers from n down to 1. It counts the ways to arrange n different things.',
  ex:['How many ways can 4 students stand in a line?','First place: 4 choices, then 3, then 2, then 1','4 × 3 × 2 × 1','= <b>24</b>'],q:['x28a','2019p2q18'],
  so:'n! macnaheedu waa isku dhufo dhammaan tirooyinka dhan ee n ilaa 1. Wuxuu tiriyaa siyaabaha loo habeyn karo n shay oo kala duwan. 0! = 1.'},
 {t:'Permutations: order matters',b:{l:['h|Permutations','y|ⁿPᵣ = n! / (n − r)!','b|⁷P₂ = 7 × 6 = 42','p|first, second, third … places']},sim:'Use permutations when the order or position matters (like 1st and 2nd prize).',
  n:['ⁿPᵣ = multiply r numbers going down from n.','Repeated items: divide by the factorial of each repeat. 2 blue + 3 red: 5!/(2!3!) = 10.'],
  ex:['Arrange 2 blue and 3 red balls in a row. How many ways?','5 balls: 5! = 120','Divide by repeats: 2! × 3! = 12','120 ÷ 12 = <b>10</b>'],q:['x28b','2023p1q11'],
  so:'Isticmaal habaynta (permutation) marka kala horraysiintu ama booska muhiim yahay. Walxaha soo noqnoqda: u qaybi faktooriyaalka mid kasta.'},
 {t:'Combinations: order does not matter',b:{l:['h|Combinations','y|ⁿCᵣ = n! / [r!(n − r)!]','b|¹⁰C₂ = (10 × 9)/(2 × 1) = 45','p|ⁿCᵣ = ⁿCₙ₋ᵣ']},sim:'Use combinations when you only choose a group, and order does not matter.',
  n:['Quick way: multiply r numbers down from n, then divide by r!.','⁶C₄ = ⁶C₂ = 15 (choosing 4 to keep is the same as choosing 2 to leave).'],
  ex:['Find ¹⁰C₃.','Top: 10 × 9 × 8 = 720','Bottom: 3! = 6','720 ÷ 6 = <b>120</b>'],q:['2018p1q27','2022p1q4','2016p2q5','2008p2q7'],
  so:'Isticmaal xulashada (combination) marka aad kaliya dooranayso koox, kala horraysiintuna muhiim ma aha. ⁿCᵣ = n!/[r!(n − r)!].'},
 {t:'The binomial expansion',b:{l:['h|(a + b)ⁿ','y|coefficients: ⁿC₀, ⁿC₁, …, ⁿCₙ','b|n = 3: 1, 3, 3, 1','p|(x − 2)³ = x³ − 6x² + 12x − 8']},sim:'The numbers in front come from combinations (or Pascal’s triangle). Powers of a go down, powers of b go up.',
  ex:['Find the coefficient of x in (x − 2)³.','The x term is ³C₂ × x¹ × (−2)²','= 3 × x × 4','= 12x → coefficient <b>12</b>'],q:['2023p1q10'],
  so:'Tirooyinka hore waxay ka yimaadaan xulashooyinka (ama saddex-xagalka Pascal). Awoodaha a way yaraadaan, kuwa b-na way kordhaan.'},
 {t:'Probability with counting',b:{l:['h|Two dice: 36 outcomes','y|sum 7: (1,6) (2,5) (3,4)','b|(4,3) (5,2) (6,1)','p|P = 6/36 = 1/6']},sim:'Count the outcomes you want and all possible outcomes. Combinations help to count big groups.',
  n:['Two dice: 6 × 6 = 36 outcomes. Draw a 6 × 6 table if needed.','P(choose 2 girls from 5 girls and 4 boys) = ⁵C₂ / ⁹C₂.'],
  ex:['Two dice are rolled. Find P(sum = 7).','Total outcomes = 6 × 6 = 36','Ways to get 7: 6','P = 6/36 = <b>1/6</b>'],q:['2018p1q25'],
  so:'Tiri natiijooyinka aad rabto iyo dhammaan natiijooyinka suurtagalka ah. Laba laadhuu: 36 natiijo. Wadarta 7: lix siyaabood, P = 6/36.'}
]});

/* ---------- maths_29 Complex numbers ---------- */
QQ('2018p1q7','(1 − i)(1 + i) is equal to:',['1 − i','1 + i','2','1'],2,'(1 − i)(1 + i) = 1 − i² = 1 − (−1) = 2.');
QQ('2019p1q10','(2 − 3i) + (5 + 3i) equals:',['7','5','−3','6i'],0,'Real parts 2 + 5 = 7. Imaginary parts −3i + 3i = 0. Answer 7.');
QQ('2023p1q1','Simplifying (3 + 5i) − (5 − 3i) gives:',['−2 + 8i','2 − 8i','8 + 2i','2 + 8i'],0,'Real: 3 − 5 = −2. Imaginary: 5i − (−3i) = 8i.');
QQ('2019p1q24','Solve x² + 9 = 0.',['±3i','±3','9','−9'],0,'x² = −9 → x = ±√(−9) = ±3i.');
QQ('2022p1q5','What is the conjugate of −3i + 4?',['3i − 4','−3i − 4','4 + 3i','4 − 3i'],2,'The conjugate of 4 − 3i is 4 + 3i (change the sign of the imaginary part).');
QQ('2018p1q11','Find the values of x and y in 3x − 5yi = 15 − 20i.',['(5, −4)','(−5, −4)','(5, 4)','(−5, 4)'],2,'Real: 3x = 15 → x = 5. Imaginary: −5y = −20 → y = 4.');
QQ('2019p2q20','Find x and y that make 3x − 5yi = 12 − 20i true.',['(4, 4)','(−4, −4)','(−4, 4)','(4, −4)'],0,'3x = 12 → x = 4. −5y = −20 → y = 4.');
QQ('2022p1q13','Find the values of x and y that make 5x + 3yi = 10 − 9i true.',['(2, −3)','(−2, 3)','(−3, 2)','(2, 3)'],0,'5x = 10 → x = 2. 3y = −9 → y = −3.');
QQ('x29a','Simplify i¹⁰.',['−1','1','i','−i'],0,'i⁴ = 1, so i¹⁰ = i⁸ × i² = 1 × (−1) = −1.');
QQ('x29b','The modulus of 3 + 4i is:',['5','7','25','1'],0,'|z| = √(3² + 4²) = √25 = 5.');
TP('maths_29',{intro:'The imaginary number i, adding, subtracting, multiplying and dividing complex numbers, equal complex numbers, the conjugate, modulus and the Argand diagram.',
kw:[['Complex number','A number a + bi with a real part and an imaginary part.','Tiro isku-dhafan: a + bi.','3 + 4i.'],
 ['Imaginary','The part with i, where i² = −1.','Mala-awaal (qaybta leh i).','4i.'],
 ['Real part','The number without i.','Qaybta dhabta ah.','Qaybta dhabta ah ee 3 + 4i waa 3.'],
 ['Conjugate','a − bi is the conjugate of a + bi.','Lammaanaha (conjugate).','Lammaanaha 4 − 3i waa 4 + 3i.'],
 ['Modulus','The length |z| = √(a² + b²).','Cabbirka |z|.','|3 + 4i| = 5.'],
 ['Argument','The angle of z from the positive real axis.','Xagasha (argument).','arg z = 53.1°.'],
 ['Simplify','Write in the form a + bi.','Fududee.','(1 − i)(1 + i) = 2.'],
 ['Argand diagram','A graph of complex numbers: real across, imaginary up.','Jaantuska Argand.','3 + 4i waa dhibicda (3, 4).']],
s:[
 {t:'The number i',b:{l:['h|i = √(−1)','y|i² = −1','b|i³ = −i &nbsp; i⁴ = 1','p|√(−9) = 3i']},sim:'i is a new number whose square is −1. The powers of i repeat in a cycle of four.',
  n:['To simplify iⁿ, divide n by 4 and look at the remainder: 0 → 1, 1 → i, 2 → −1, 3 → −i.','x² + 9 = 0 gives x = ±3i.'],
  ex:['Solve x² + 9 = 0.','x² = −9','x = ±√(−9) = ±√9 × √(−1)','<b>x = ±3i</b>'],q:['2019p1q24','x29a'],
  so:'i waa tiro cusub oo laba-jibbaarkeedu yahay −1. Awoodaha i waxay ku soo noqnoqdaan wareeg afar ah: i, −1, −i, 1.'},
 {t:'Adding and subtracting',b:{l:['h|Real with real, i with i','y|(2 − 3i) + (5 + 3i) = 7','b|(3 + 5i) − (5 − 3i)','p|= −2 + 8i']},sim:'Add the real parts together and the imaginary parts together, like collecting like terms.',
  n:['Be careful when subtracting a bracket: − (5 − 3i) = −5 + 3i.'],
  ex:['Simplify (3 + 5i) − (5 − 3i).','Open the bracket: 3 + 5i − 5 + 3i','Real: 3 − 5 = −2; imaginary: 5i + 3i = 8i','<b>−2 + 8i</b>'],q:['2019p1q10','2023p1q1'],
  so:'Isku dar qaybaha dhabta ah, kadibna qaybaha mala-awaalka ah, sida xubnaha isku eg. Ka digtoonow marka aad qaanso ka jarayso.'},
 {t:'Multiplying and the conjugate',b:{l:['h|Multiply like brackets','y|(1 − i)(1 + i) = 1 − i²','b|= 1 − (−1) = 2','p|conjugate of a + bi is a − bi']},sim:'Expand the brackets, then replace i² with −1. A number times its conjugate is always real.',
  n:['(a + bi)(a − bi) = a² + b².','To divide, multiply top and bottom by the conjugate of the bottom.'],
  ex:['Work out (1 − i)(1 + i).','Expand: 1 + i − i − i²','= 1 − i²','= 1 − (−1) = <b>2</b>'],q:['2018p1q7','2022p1q5'],
  so:'Fidi qaansooyinka, kadib i² ku beddel −1. Tiro marka lagu dhufto lammaanaheeda (conjugate) jawaabtu mar walba waa tiro dhab ah. Si aad u qaybiso, kor iyo hoos ku dhufo lammaanaha hoosta.'},
 {t:'Equal complex numbers',b:{l:['h|Match the parts','y|3x − 5yi = 15 − 20i','b|real: 3x = 15 → x = 5','p|imaginary: −5y = −20 → y = 4']},sim:'Two complex numbers are equal only if their real parts are equal AND their imaginary parts are equal.',
  ex:['Find x and y if 5x + 3yi = 10 − 9i.','Real parts: 5x = 10 → x = 2','Imaginary parts: 3y = −9 → y = −3','<b>(x, y) = (2, −3)</b>'],q:['2018p1q11','2019p2q20','2022p1q13'],
  so:'Laba tiro oo isku-dhafan way siman yihiin oo kaliya haddii qaybaha dhabta ahi siman yihiin IYO qaybaha mala-awaalka ahi siman yihiin. Isbarbar dhig qayb kasta.'},
 {t:'Argand diagram and modulus',b:{l:['h|z = 3 + 4i','y||z| = √(3² + 4²) = 5','b|arg z = tan⁻¹(4/3) ≈ 53°'],g:{t:'plot',xr:[-1,5],yr:[-1,5],ticks:false,vec:[[0,0,3,4,'p','|z| = 5']],pts:[[3,4,'3 + 4i']]}},sim:'Plot a + bi as the point (a, b). The modulus is the distance from O; the argument is the angle.',
  n:['Polar form: z = r(cos θ + i sin θ), where r = |z| and θ = arg z.'],
  ex:['Find the modulus of 3 + 4i.','|z| = √(a² + b²)','= √(9 + 16) = √25','<b>|z| = 5</b>'],q:['x29b'],
  so:'a + bi u sawir sida dhibicda (a, b). Cabbirka (modulus) waa masaafada O ilaa dhibicda: √(a² + b²). Xagashu (argument) waa xagasha dhidibka dhabta ah la sameysa.'}
]});
