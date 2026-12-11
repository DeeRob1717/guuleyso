/* ================= MATHS FORM 2 ================= */

/* ---------- maths_9 Rational and irrational numbers, surds ---------- */
QQ('2016p1q2','The value of √(3 + 1) is:',['4','2','√2','3'],1,'√(3 + 1) = √4 = 2.');
QQ('2016p1q30','The value of (2√2)² is:',['2','4','8','4√2'],2,'(2√2)² = 2² × (√2)² = 4 × 2 = 8.');
QQ('2019p1q8','∛27 gives:',['9','27','3','2'],2,'3 × 3 × 3 = 27, so the cube root of 27 is 3.');
QQ('2019p2q1','Which of these numbers is NOT irrational?',['√18','√121','3√8','√50'],1,'√121 = 11, a whole number, so it is rational.');
QQ('2016p2q9','Simplify √50 − √128.',['−3√2','3√2','−√78','13√2'],0,'√50 = 5√2 and √128 = 8√2. 5√2 − 8√2 = −3√2.');
QQ('x9a','Rationalise 6/√3.',['2√3','6√3','√3/6','3√2'],0,'6/√3 × √3/√3 = 6√3/3 = 2√3.');
TP('maths_9',{intro:'Rational and irrational numbers, square and cube roots, and how to simplify and rationalise surds.',
kw:[['Rational','A number that can be written as a fraction a/b.','Lakab. Tiro loo qori karo jajab a/b.','0.75 = 3/4 waa lakab.'],
 ['Irrational','A number that cannot be written as a fraction, like √2 or π.','Aan lakab ahayn. Tiro aan jajab loo qori karin, sida √2 ama π.','√2 kama dhammaado.'],
 ['Surd','A root that is irrational, like √2 or √5.','Surd. Xidid aan lakab ahayn, sida √2.','5√2 waa surd.'],
 ['Square root','The number that multiplies by itself to give the number.','Xididka laba-jibbaarka.','√49 = 7.'],
 ['Cube root','The number that multiplies by itself three times to give the number.','Xididka saddex-jibbaarka.','∛27 = 3.'],
 ['Simplify','Write in the simplest form.','Fududee.','√50 = 5√2.'],
 ['Rationalise','Remove the surd from the bottom of a fraction.','Hoosta jajabka ka saar xididka.','6/√3 = 2√3.'],
 ['Value','The number answer.','Qiime.','Qiimaha √4 waa 2.']],
s:[
 {t:'Types of numbers',b:{l:['h|Number families','y|natural: 1, 2, 3 …','b|integers: … −2, −1, 0, 1 …','p|rational: a/b (0.75 = 3/4)','g|irrational: √2, π']},sim:'A rational number can be written as a fraction. An irrational number cannot, because its decimals never end and never repeat.',
  n:['Every integer is rational: 5 = 5/1.','Recurring decimals are rational: 0.333… = 1/3.','√ of a perfect square is rational: √121 = 11. √2, √3, √5 are irrational.'],q:['2019p2q1'],
  so:'Tirada lakabka ah (rational) waxaa loo qori karaa jajab. Tirada aan lakab ahayn tobanlayaasheedu weligood ma dhammaadaan mana soo noqnoqdaan, sida √2 iyo π. √121 = 11 waa lakab.'},
 {t:'Square roots and cube roots',b:{l:['h|Roots','y|√49 = 7 because 7² = 49','b|∛27 = 3 because 3³ = 27','p|√(3 + 1) = √4 = 2']},sim:'A square root undoes squaring. A cube root undoes cubing.',
  n:['Work out inside the root first: √(3 + 1) = √4 = 2.','Know the squares 1 to 15 and the cubes 1 to 5 by heart.'],
  ex:['Find ∛27.','Which number times itself three times is 27?','3 × 3 × 3 = 27','<b>∛27 = 3</b>'],q:['2019p1q8','2016p1q2'],
  so:'Xididka laba-jibbaarku wuxuu burinayaa laba-jibbaarka. Xididka saddex-jibbaarku wuxuu burinayaa saddex-jibbaarka. Marka hore xisaabi waxa xididka gudihiisa ku jira.'},
 {t:'Simplifying surds',b:{l:['h|√(ab) = √a × √b','y|√50 = √25 × √2 = 5√2','b|√128 = √64 × √2 = 8√2','p|5√2 − 8√2 = −3√2']},sim:'Find the biggest square number that divides into the number, and take its root outside.',
  n:['Square numbers to look for: 4, 9, 16, 25, 36, 49, 64, 81, 100.','You can only add or subtract "like surds": 5√2 − 8√2 = −3√2, like 5x − 8x = −3x.'],
  ex:['Simplify √50 − √128.','√50 = √25 × √2 = 5√2','√128 = √64 × √2 = 8√2','5√2 − 8√2 = <b>−3√2</b>'],q:['2016p2q9'],
  so:'Hel tirada laba-jibbaarka ah ee ugu weyn ee u qaybsanta tirada, kadib xididkeeda dibadda u saar. Waxaad isku dari kartaa oo kaliya surd-yada isku midka ah: 5√2 − 8√2 = −3√2.'},
 {t:'Multiplying surds',b:{l:['h|Multiply','y|√a × √a = a','b|(2√2)² = 4 × 2 = 8','p|√3 × √12 = √36 = 6']},sim:'Multiply the numbers outside together and the numbers inside the roots together.',
  n:['(√2)² = 2. A square root squared gives the number back.','(2√2)² means 2√2 × 2√2 = 4 × 2 = 8.'],
  ex:['Find (2√2)².','(2√2)² = 2² × (√2)²','= 4 × 2','= <b>8</b>'],q:['2016p1q30'],
  so:'Isku dhufo tirooyinka dibadda ku jira, kadibna tirooyinka xididka gudihiisa ku jira. (√2)² = 2.'},
 {t:'Rationalising the denominator',b:{l:['h|Remove √ from the bottom','y|6/√3 × √3/√3','b|= 6√3 / 3','p|= 2√3']},sim:'Multiply the top and the bottom by the same root. The bottom becomes a whole number.',
  n:['For a/√b, multiply by √b/√b.','For 1/(2 + √3), multiply by (2 − √3)/(2 − √3) because (2 + √3)(2 − √3) = 4 − 3 = 1.'],
  ex:['Rationalise 6/√3.','Multiply top and bottom by √3','= 6√3 / 3','= <b>2√3</b>'],q:['x9a'],
  so:'Kor iyo hoosba ku dhufo isla xididka. Hoosta waxay noqotaa tiro dhan. 6/√3 = 2√3.'}
]});

/* ---------- maths_10 Arithmetic and geometric progressions ---------- */
QQ('2010p1q21','The first four numbers in a geometric sequence are 2, 8, 32, 128. What is the next number?',['160','256','512','640'],2,'Each term is multiplied by 4. 128 × 4 = 512.');
QQ('2016p2q7','The 10th term of an arithmetic progression is 21 and the 7th term is 15. The first term is:',['1','2','3','4'],2,'From 7th to 10th is 3 steps: 3d = 6, d = 2. a + 9d = 21, so a = 21 − 18 = 3.');
QQ('2009p2q5','What is the nth term of 2, 5, 10, 17, 26, 37?',['n² − 4','2n²','n² + 1','(9n − 1)²'],2,'Square numbers 1, 4, 9, 16 … plus 1 give 2, 5, 10, 17 …');
QQ('2008p2q8d','For the sequence 7, 16, 25, 34, … find the nth term.',['9n − 2','7n + 9','9n + 7','2n + 9'],0,'Common difference d = 9. nth term = a + (n − 1)d = 7 + 9(n − 1) = 9n − 2.');
QQ('x10a','Find the sum of the first 20 terms of 3, 7, 11, 15, …',['820','800','83','1640'],0,'a = 3, d = 4. S = n/2 [2a + (n − 1)d] = 10 × (6 + 76) = 820.');
QQ('x10b','Find the sum to infinity of 8 + 4 + 2 + 1 + …',['15','16','∞','12'],1,'a = 8, r = ½. S∞ = a/(1 − r) = 8 ÷ ½ = 16.');
TP('maths_10',{intro:'Number patterns: arithmetic progressions (add the same number) and geometric progressions (multiply by the same number), their nth terms and sums.',
kw:[['Sequence','A list of numbers that follows a rule.','Taxane. Liis tirooyin ah oo raacaya xeer.','2, 5, 8, 11 …'],
 ['Term','One number in a sequence.','Xubin. Hal tiro oo taxanaha ku jira.','Xubinta 3aad waa 8.'],
 ['nth term','A formula that gives any term.','Xubinta n-aad. Qaacido ku siisa xubin kasta.','9n − 2.'],
 ['Common difference','The number added each time in an AP (d).','Farqiga joogtada ah (d).','d = 9.'],
 ['Common ratio','The number multiplied each time in a GP (r).','Saamiga joogtada ah (r).','r = 4.'],
 ['Arithmetic progression','A sequence where you add the same number each time.','Taxane xisaabeed (AP).','3, 7, 11, 15 …'],
 ['Geometric progression','A sequence where you multiply by the same number each time.','Taxane joomatari (GP).','2, 8, 32, 128 …'],
 ['Sum','The total when you add terms.','Wadar.','Wadarta 20 xubnood.']],
s:[
 {t:'Sequences and the nth term',b:{l:['h|Patterns','y|7, 16, 25, 34 … (+9)','b|2, 8, 32, 128 … (×4)','p|2, 5, 10, 17 … (n² + 1)']},sim:'Look at how the numbers change: do we add, multiply, or use square numbers?',
  n:['If the difference is the same each time, it is arithmetic.','If you multiply by the same number each time, it is geometric.','If the differences go up by 2 (3, 5, 7…), look for n².'],
  ex:['Find the nth term of 2, 5, 10, 17, 26 …','Compare with squares: 1, 4, 9, 16, 25','Each term is one more than a square','nth term = <b>n² + 1</b>'],q:['2009p2q5'],
  so:'Eeg sida tirooyinku isu beddelaan: ma isku daraynaa, ma isku dhufanaynaa, mise tirooyin laba-jibbaar ah? Haddii farqigu mar walba isku mid yahay waa AP; haddii aad isla tiro ku dhufato waa GP.'},
 {t:'Arithmetic progression (AP)',b:{l:['h|AP','y|Tₙ = a + (n − 1)d','b|a = first term, d = difference','p|7, 16, 25 … → 9n − 2']},sim:'In an AP you add the same number d each time.',
  n:['d = second term − first term.','To find a and d from two terms, subtract the two equations.'],
  ex:['T₁₀ = 21 and T₇ = 15. Find the first term.','a + 9d = 21 and a + 6d = 15','Subtract: 3d = 6, so d = 2','a = 21 − 18 = <b>3</b>'],q:['2008p2q8d','2016p2q7'],
  so:'AP-ga waxaad mar walba ku daraysaa isla tirada d. Xubinta n-aad: Tₙ = a + (n − 1)d. Si aad u hesho a iyo d laba xubnood, kala jar labada isla’eg.'},
 {t:'Sum of an AP',b:{l:['h|Sum of n terms','y|Sₙ = n/2 [2a + (n − 1)d]','b|or Sₙ = n/2 (a + l)','p|l = last term']},sim:'Add the first and last term, multiply by how many terms, then halve.',
  ex:['Sum the first 20 terms of 3, 7, 11, 15 …','a = 3, d = 4, n = 20','S = 20/2 × [6 + 19 × 4] = 10 × 82','<b>S = 820</b>'],q:['x10a'],
  so:'Wadarta AP: isku dar xubinta koowaad iyo tan ugu dambeysa, ku dhufo tirada xubnaha, kadib kala bar.'},
 {t:'Geometric progression (GP)',b:{l:['h|GP','y|Tₙ = a rⁿ⁻¹','b|r = T₂ ÷ T₁','p|2, 8, 32, 128, 512']},sim:'In a GP you multiply by the same number r each time.',
  n:['r = second term ÷ first term = 8 ÷ 2 = 4.','Next term = last term × r.'],
  ex:['Find the next number in 2, 8, 32, 128 …','r = 8 ÷ 2 = 4','Next = 128 × 4','= <b>512</b>'],q:['2010p1q21'],
  so:'GP-ga mar walba waxaad ku dhufanaysaa isla tirada r. r = xubinta labaad ÷ xubinta koowaad. Xubinta n-aad: a rⁿ⁻¹.'},
 {t:'Sum of a GP',b:{l:['h|GP sums','y|Sₙ = a(rⁿ − 1)/(r − 1)','b|S∞ = a / (1 − r)','p|only when −1 < r < 1']},sim:'When r is a fraction, the terms get smaller and the sum gets closer and closer to a fixed number.',
  ex:['Find the sum to infinity of 8 + 4 + 2 + 1 + …','a = 8, r = ½','S∞ = 8 ÷ (1 − ½) = 8 ÷ ½','<b>S∞ = 16</b>'],q:['x10b'],
  so:'Marka r uu yahay jajab, xubnuhu way yaraanayaan, wadartuna waxay u dhawaanaysaa tiro go’an: S∞ = a/(1 − r).'}
]});

/* ---------- maths_11 Factorisation, algebraic fractions and inequalities ---------- */
QQ('2010p1q3','The solution to 8q − 7 > −15 is:',['q > −1','q < −1','q < −2','q < 2'],0,'8q > −8, so q > −1.');
QQ('2019p1q11','Solve 3x − 1 > 8.',['x > 8','x > 9','x > 11','x > 3'],3,'3x > 9, so x > 3.');
QQ('2009p2q3','Which is the solution set of −2x > 4?',['x > −2','x < −2','x > 2','x < 2'],1,'Divide by −2 and turn the sign round: x < −2.');
QQ('x11a','Factorise 6x² + 9x.',['3x(2x + 3)','3(2x² + 3x)','x(6x + 9)','6x(x + 9)'],0,'The highest common factor is 3x: 6x² + 9x = 3x(2x + 3).');
QQ('x11b','Factorise x² − 49.',['(x − 7)²','(x + 7)(x − 7)','(x − 49)(x + 1)','x(x − 49)'],1,'Difference of two squares: a² − b² = (a + b)(a − b).');
QQ('x11c','Simplify (x² − 9)/(x + 3).',['x − 3','x + 3','x − 9','(x − 3)/3'],0,'x² − 9 = (x + 3)(x − 3). Cancel (x + 3) to get x − 3.');
TP('maths_11',{intro:'Taking out common factors, factorising quadratics, simplifying algebraic fractions and solving inequalities.',
kw:[['Factorise','Write as a product, using brackets.','U kala bixi isir-yo (factorise). Qaansooyin ku qor.','6x² + 9x = 3x(2x + 3).'],
 ['Expand','Multiply out the brackets.','Fidi.','(x + 2)(x + 3) = x² + 5x + 6.'],
 ['Inequality','A statement with >, <, ≥ or ≤.','Sinnaan la’aan. Odhaah leh >, <.','3x − 1 > 8.'],
 ['Solution set','All the values that make it true.','Urur xalka. Dhammaan qiimayaasha saxda ka dhiga.','x < −2.'],
 ['Simplify','Write in a shorter way by cancelling.','Fududee.','(x² − 9)/(x + 3) = x − 3.'],
 ['Common factor','A number or letter that divides every term.','Isir wadaag.','3x waa isir wadaag.'],
 ['Greater than','Bigger than (>).','Ka weyn (>).','x > 3.'],
 ['Less than','Smaller than (<).','Ka yar (<).','x < −2.']],
s:[
 {t:'Common factors',b:{l:['h|Take out the HCF','y|6x² + 9x = 3x(2x + 3)','b|check: expand it back','p|ab + ac = a(b + c)']},sim:'Find what every term has in common and put it outside the bracket.',
  ex:['Factorise 6x² + 9x.','The HCF of 6 and 9 is 3; both terms have x','Take out 3x','= <b>3x(2x + 3)</b>'],q:['x11a'],
  so:'Hel waxa xubin kastaa la wadaagto oo dibadda qaansada dhig. Mar walba dib u fidi si aad u hubiso.'},
 {t:'Factorising quadratics',b:{l:['h|x² + bx + c','y|find two numbers: × = c, + = b','b|x² + 5x + 6 = (x + 2)(x + 3)','p|a² − b² = (a + b)(a − b)']},sim:'Find two numbers that multiply to give the last number and add to give the middle number.',
  n:['x² − 49 is a "difference of two squares": (x + 7)(x − 7).','x² − x − 12: numbers −4 and 3 → (x − 4)(x + 3).'],
  ex:['Factorise x² − 49.','49 = 7², so this is a² − b²','a² − b² = (a + b)(a − b)','= <b>(x + 7)(x − 7)</b>'],q:['x11b'],
  so:'Hel laba tiro oo marka la isku dhufto noqda tirada ugu dambeysa, marka la isku darana noqda tirada dhexe. x² − 49 = (x + 7)(x − 7).'},
 {t:'Algebraic fractions',b:{l:['h|Factorise, then cancel','y|(x² − 9)/(x + 3)','b|= (x + 3)(x − 3)/(x + 3)','p|= x − 3']},sim:'Factorise the top and bottom, then cancel the same bracket.',
  n:['You can only cancel factors (brackets that multiply), never terms that are added.','To add fractions, use a common denominator, like with numbers.'],
  ex:['Simplify (x² − 9)/(x + 3).','x² − 9 = (x + 3)(x − 3)','Cancel (x + 3) top and bottom','= <b>x − 3</b>'],q:['x11c'],
  so:'Kor iyo hoosba kala bixi isir-yo, kadib baabi’i qaansada isku midka ah. Waxaad baabi’in kartaa oo kaliya isir-yada (qaansooyinka la isku dhufanayo).'},
 {t:'Solving inequalities',b:{l:['h|Like an equation…','y|3x − 1 > 8','b|3x > 9 → x > 3','p|÷ by a negative: turn the sign!'],g:{t:'numline',a:-1,b:6,pt:3,open:true,dir:'r'}},sim:'Solve it like an equation. But if you multiply or divide by a negative number, turn the inequality sign round.',
  n:['Open circle ○ means the number is NOT included (> or <). Filled circle ● means it IS included (≥ or ≤).','−2x > 4 → divide by −2 and turn the sign: x < −2.'],
  ex:['Solve 8q − 7 > −15.','Add 7: 8q > −8','Divide by 8 (positive, so the sign stays)','<b>q > −1</b>'],q:['2019p1q11','2010p1q3','2009p2q3'],
  so:'U xalli sidii isla’eg oo kale. Laakiin haddii aad ku dhufato ama u qaybiso tiro taban, calaamadda rogo. Goobo furan ○ macnaheedu waa tirada kuma jirto; goobo buuxda ● macnaheedu waa way ku jirtaa.'}
]});

/* ---------- maths_12 Quadratic equations ---------- */
QQ('2016p1q17','What is the sum of the roots of the equation 2x² − 6x + 4 = 0?',['−4','1','2','3'],3,'Sum of roots = −b/a = 6/2 = 3. (The roots are 1 and 2.)');
QQ('2007p2q3','The solutions of x² − 2x = 15 are:',['x = −5 or 3','x = −3 or 5','x = −15','x = −5 or 0'],1,'x² − 2x − 15 = 0 → (x − 5)(x + 3) = 0 → x = 5 or x = −3.');
QQ('2009p2q2','If x² − kx − 12 is equal to zero when x = 4, what is the value of k?',['7','1','−1','−3'],1,'16 − 4k − 12 = 0 → 4 = 4k → k = 1.');
QQ('x12a','Solve x² + 4x − 1 = 0, giving answers to 2 decimal places.',['0.24 or −4.24','1 or −5','0.41 or −2.41','−0.24 or 4.24'],0,'x = [−4 ± √(16 + 4)]/2 = (−4 ± 4.472)/2 → 0.24 or −4.24.');
TP('maths_12',{intro:'Solving quadratic equations by factorising, by completing the square and by the formula, and reading roots from a graph.',
kw:[['Quadratic','An expression with x² as the highest power.','Laba-jibbaar (quadratic). Odhaah awoodda ugu sarreysaa tahay x².','x² − 2x − 15 = 0.'],
 ['Roots','The solutions of an equation; where the graph crosses the x-axis.','Xididdada. Xalalka isla’egta.','Xididdadu waa 5 iyo −3.'],
 ['Solve','Find the values of x.','Xalli.','Xalli x² − 2x = 15.'],
 ['Formula','A rule with letters.','Qaacido.','Qaacidada quadratic.'],
 ['Discriminant','b² − 4ac. It tells how many roots there are.','Kala-saaraha: b² − 4ac.','Haddii b² − 4ac < 0, xidid dhab ah ma jiro.'],
 ['Coefficient','The number in front of a letter.','Isku-dhufte (tirada xarafka hortiisa ku jirta).','Isku-dhufteha x² waa 2.'],
 ['Factorise','Write as brackets multiplied.','Kala bixi isir-yo.','(x − 5)(x + 3).'],
 ['Equation','A statement with =.','Isla’eg.','2x² − 6x + 4 = 0.']],
s:[
 {t:'What is a quadratic equation?',b:{l:['h|ax² + bx + c = 0','y|a = 2, b = −6, c = 4','b|2x² − 6x + 4 = 0'],g:{t:'plot',xr:[-1,4],yr:[-2,5],fn:[['2*x*x-6*x+4','y']],pts:[[1,0,'1'],[2,0,'2']]}},sim:'A quadratic has x². It usually has two answers. On a graph they are where the curve crosses the x-axis.',
  n:['Always make one side equal to 0 first.','Write down a, b and c carefully, with their signs.'],
  so:'Isla’egta quadratic-ga ah waxay leedahay x². Badanaa waxay leedahay laba jawaabood. Garaafka, waa meelaha qalooca uu ka gooyo dhidibka x. Marka hore dhinac ka dhig eber.'},
 {t:'Solving by factorising',b:{l:['h|Factorise = 0','y|x² − 2x − 15 = 0','b|(x − 5)(x + 3) = 0','p|x = 5 or x = −3']},sim:'If two brackets multiply to 0, one of them must be 0.',
  ex:['Solve x² − 2x = 15.','Make it = 0: x² − 2x − 15 = 0','Numbers that × to −15 and + to −2: −5 and 3','(x − 5)(x + 3) = 0 → <b>x = 5 or x = −3</b>'],q:['2007p2q3'],
  so:'Haddii laba qaansooyin la isku dhufto oo ay noqdaan 0, mid ka mid ahi waa inuu 0 yahay. Marka hore dhinac ka dhig 0, kadib kala bixi isir-yo.'},
 {t:'Using a root to find a missing number',b:{l:['h|x = 4 is a root','y|put x = 4 in','b|16 − 4k − 12 = 0','p|k = 1']},sim:'If a number is a root, put it in place of x. The answer must be 0.',
  ex:['x² − kx − 12 = 0 when x = 4. Find k.','4² − 4k − 12 = 0','16 − 12 = 4k, so 4 = 4k','<b>k = 1</b>'],q:['2009p2q2'],
  so:'Haddii tiro ay tahay xidid, geli meesha x. Jawaabtu waa inay noqotaa 0.'},
 {t:'The quadratic formula',b:{l:['h|Quadratic formula','y|x = [−b ± √(b² − 4ac)] / 2a','b|b² − 4ac > 0: two roots','p|= 0: one root &nbsp; < 0: no real roots']},sim:'When it will not factorise, put a, b and c into the formula.',
  ex:['Solve x² + 4x − 1 = 0 (2 d.p.).','a = 1, b = 4, c = −1','x = [−4 ± √(16 + 4)]/2 = (−4 ± 4.472)/2','<b>x = 0.24 or x = −4.24</b>'],q:['x12a'],
  so:'Marka aan la kala bixin karin, a, b iyo c geli qaacidada. b² − 4ac wuxuu sheegaa inta xidid ee jira.'},
 {t:'Sum and product of roots',b:{l:['h|For ax² + bx + c = 0','y|sum of roots = −b/a','b|product of roots = c/a','p|2x² − 6x + 4: sum = 3']},sim:'You can find the sum of the roots without solving: it is −b ÷ a.',
  ex:['Find the sum of the roots of 2x² − 6x + 4 = 0.','a = 2, b = −6','Sum = −b/a = 6/2','= <b>3</b> (the roots are 1 and 2)'],q:['2016p1q17'],
  so:'Wadarta xididdada waxaad heli kartaa adigoon xallin: waa −b ÷ a. Isku-dhufashadooduna waa c ÷ a.'}
]});

/* ---------- maths_13 Mensuration: arcs, sectors and solids ---------- */
QQ('2022p2q3','The length of an arc of a circle with radius 4 cm is 7 cm. The angle this arc makes at the centre, in radians, is:',['1.75 rad','1.82 rad','1.69 rad','1.57 rad'],0,'s = rθ → θ = s ÷ r = 7 ÷ 4 = 1.75 rad.');
QQ('2022p2q4','The area of a sector with central angle 60° in a circle of radius 9 cm is:',['27π/2 cm²','3π cm²','9π cm²','81π cm²'],0,'Area = 60/360 × π × 9² = 81π/6 = 27π/2 cm² (about 42.4 cm²).');
QQ('x13a','Find the length of an arc that subtends 90° at the centre of a circle of radius 14 cm (π = 22/7).',['22 cm','44 cm','11 cm','154 cm'],0,'Arc = 90/360 × 2 × 22/7 × 14 = ¼ × 88 = 22 cm.');
QQ('x13b','A cone has radius 3 cm and slant height 5 cm. Its curved surface area is:',['15π cm²','24π cm²','9π cm²','45π cm²'],0,'Curved area = πrl = π × 3 × 5 = 15π cm².');
TP('maths_13',{intro:'Arc length and sector area in degrees and radians, and more surface area and volume of cones, pyramids and spheres.',
kw:[['Arc','Part of the edge of a circle.','Qaanso. Qayb ka mid ah wareegga goobada.','Dhererka qaansada waa 7 cm.'],
 ['Sector','A "pizza slice" of a circle between two radii.','Qayb-goobo (sector).','Bedka qayb-goobada.'],
 ['Radian','A unit for angles. π radians = 180°.','Raadiyaan. π raadiyaan = 180°.','1.75 rad.'],
 ['Subtend','To make an angle at a point.','Samee xagal dhibic.','Qaansadu waxay xarunta ku samaysaa 60°.'],
 ['Slant height','The sloping length of a cone from the tip to the edge.','Dhererka janjeedha ee koonka.','l = 5 cm.'],
 ['Curved surface','The round outside part of a cone or cylinder.','Dusha qalooca.','πrl.'],
 ['Centre','The middle point of a circle.','Xarun.','Xarunta goobada.'],
 ['Area','The space inside a shape.','Bed.','Bedka qayb-goobada.']],
s:[
 {t:'Arc length in degrees',b:{l:['h|Arc length','y|arc = θ/360 × 2πr','b|θ = 90°, r = 14','p|= ¼ × 88 = 22 cm'],g:{t:'circle',ang:90,r:'r = 14',th:'90°',arc:'arc'}},sim:'An arc is a fraction of the full circle. The fraction is the angle ÷ 360.',
  ex:['Find the arc length for 90° in a circle of radius 14 cm.','Fraction = 90/360 = ¼','Full circumference = 2 × 22/7 × 14 = 88 cm','Arc = ¼ × 88 = <b>22 cm</b>'],q:['x13a'],
  so:'Qaansadu waa jajab ka mid ah goobada oo dhan. Jajabku waa xagasha ÷ 360. Dhererka qaansada = θ/360 × 2πr.'},
 {t:'Sector area',b:{l:['h|Sector area','y|area = θ/360 × πr²','b|60/360 × π × 81','p|= 27π/2 ≈ 42.4 cm²'],g:{t:'circle',ang:60,r:'9 cm',th:'60°',arc:''}},sim:'A sector is a fraction of the circle’s area. Use the same fraction θ ÷ 360.',
  ex:['Find the area of a sector of 60° in a circle of radius 9 cm.','Fraction = 60/360 = 1/6','Circle area = π × 81 = 81π','Sector = 81π ÷ 6 = <b>27π/2 cm²</b>'],q:['2022p2q4'],
  so:'Qayb-goobadu waa jajab ka mid ah bedka goobada. Isticmaal isla jajabka θ ÷ 360. Bedka = θ/360 × πr².'},
 {t:'Arcs and sectors in radians',b:{l:['h|Radians','y|π rad = 180°','b|arc s = rθ','p|sector area = ½ r²θ']},sim:'With radians the formulas are shorter: arc = radius × angle.',
  n:['To change degrees to radians, × π/180.','s = rθ gives θ = s ÷ r.'],
  ex:['An arc of length 7 cm is in a circle of radius 4 cm. Find the angle in radians.','s = rθ','7 = 4θ','<b>θ = 1.75 rad</b>'],q:['2022p2q3'],
  so:'Raadiyaanka qaacidooyinku way gaaban yihiin: qaanso = gacan × xagal (s = rθ). Darajo u beddel raadiyaan adigoo ku dhufanaya π/180.'},
 {t:'Cones, pyramids and spheres',b:{l:['h|Solids','y|cone: V = ⅓πr²h, curved = πrl','b|pyramid: V = ⅓ × base × h','p|sphere: V = ⁴⁄₃πr³, A = 4πr²']},sim:'A cone or pyramid has one third of the volume of the prism with the same base and height.',
  n:['l is the slant height; h is the vertical height. l² = r² + h².','Hemisphere = half a sphere.'],
  ex:['A cone has r = 3 cm and l = 5 cm. Find the curved surface area.','Curved area = πrl','= π × 3 × 5','= <b>15π cm²</b>'],q:['x13b'],
  so:'Koonka ama haramku wuxuu leeyahay saddex meelood hal meel mugga prism-ka isla salka iyo joogga leh. l waa dhererka janjeedha, h waa joogga toosan.'}
]});

/* ---------- maths_14 Sets and Venn diagrams ---------- */
QQ('2010p1q24','If A = {1, 2, 3, 4, 5, 6, 7} and B = {2, 4, 6, 8}, then A ∩ B is:',['{1, 4, 6}','{7, 4, 5}','{2, 4, 6}','{1, 3, 6}'],2,'A ∩ B is the elements in both sets: 2, 4 and 6.');
QQ('2016p1q24','The number of subsets of {a, b, c} is:',['3','4','6','8'],3,'A set with n elements has 2ⁿ subsets: 2³ = 8.');
QQ('2019p1q2','If A = {a, b, c, d} and B = {b, c, 1, 2}, then A ∪ B is:',['{a, b, 1, 2}','{a, b, c, d, 1, 2}','{d, c, a, 2}','{a, b, c, 1, 2}'],1,'A ∪ B is every element in A or B (or both), written once: {a, b, c, d, 1, 2}.');
QQ('2019p2q2','Given A = {5, 7, 9, 15, 20} and B = {6, 8, 10, 12, 20, 18}, then A ∩ B is:',['{5, 6, 7, 8, 9, 10, 12, 15, 18, 20}','{5, 7, 15, 20}','{20}','{ }'],2,'Only 20 is in both sets.');
QQ('x14a','In a class of 40, 25 study Arabic, 20 study French and 8 study both. How many study neither?',['3','5','13','0'],0,'Arabic or French = 25 + 20 − 8 = 37. Neither = 40 − 37 = 3.');
TP('maths_14',{intro:'Sets, set notation, union and intersection, subsets and solving problems with Venn diagrams.',
kw:[['Set','A collection of objects, written in { }.','Urur. Wax la ururiyey oo lagu qoro { }.','A = {1, 2, 3}.'],
 ['Element','One member of a set (∈).','Xubin (∈).','2 ∈ A.'],
 ['Union','All elements in A or B (∪).','Isku-darka ururrada (∪).','A ∪ B.'],
 ['Intersection','Elements in both A and B (∩).','Isgoyska ururrada (∩).','A ∩ B = {2, 4, 6}.'],
 ['Subset','A set inside another set (⊂).','Urur-hoosaad (⊂).','{a} ⊂ {a, b}.'],
 ['Complement','Elements not in A (A′).','Kaabaha (A′). Waxa aan ku jirin A.','A′.'],
 ['Universal set','The set of everything in the question (U).','Ururka guud (U).','U = {1 … 10}.'],
 ['Venn diagram','A drawing with circles to show sets.','Jaantuska Venn.','Laba goobo oo is dulsaaran.']],
s:[
 {t:'Sets and notation',b:{l:['h|Set words','y|A = {1, 2, 3}','b|2 ∈ A (is a member)','p|n(A) = 3 elements','g|∅ = { } empty set']},sim:'A set is a group of things. We list the members inside curly brackets { }.',
  n:['∈ means "is a member of". ∉ means "is not a member of".','n(A) is the number of elements in A.'],
  so:'Ururku waa koox walxo ah. Xubnaha waxaan ku qornaa qaansooyinka { }. ∈ macnaheedu waa "waa xubin ka mid ah". n(A) waa tirada xubnaha A.'},
 {t:'Union and intersection',b:{l:['h|∪ and ∩','y|A ∪ B: in A or B','b|A ∩ B: in both'],g:{t:'venn',a:'1 3 5 7',ab:'2 4 6',b:'8'}},sim:'Union (∪) joins the sets together. Intersection (∩) keeps only what is in both.',
  n:['Write each element only once in a union.','If nothing is in both sets, A ∩ B = ∅.'],
  ex:['A = {1, …, 7}, B = {2, 4, 6, 8}. Find A ∩ B.','Look for elements in both lists','2, 4 and 6 are in both','A ∩ B = <b>{2, 4, 6}</b>'],q:['2010p1q24','2019p1q2','2019p2q2'],
  so:'Isku-darka (∪) wuxuu isku daraa ururrada. Isgoyska (∩) wuxuu hayaa oo kaliya waxa labadaba ku jira. Xubin kasta hal mar qor.'},
 {t:'Subsets',b:{l:['h|Subsets','y|{a, b, c} has 2³ = 8 subsets','b|{ }, {a}, {b}, {c}','p|{a,b}, {a,c}, {b,c}, {a,b,c}']},sim:'A subset is a smaller set made from the elements. A set with n elements has 2ⁿ subsets.',
  n:['The empty set and the set itself are both subsets.','Proper subsets = 2ⁿ − 1.'],
  ex:['How many subsets does {a, b, c} have?','n = 3 elements','Number of subsets = 2ⁿ = 2³','= <b>8</b>'],q:['2016p1q24'],
  so:'Urur-hoosaadku waa urur yar oo laga sameeyey xubnaha. Urur leh n xubnood wuxuu leeyahay 2ⁿ urur-hoosaad. Ururka madhan iyo ururka laftiisu waa urur-hoosaadyo.'},
 {t:'Venn diagram problems',b:{l:['h|Fill the middle first','y|n(A ∪ B) = n(A) + n(B) − n(A ∩ B)','b|25 + 20 − 8 = 37','p|neither = 40 − 37 = 3'],g:{t:'venn',A:'Arabic',B:'French',a:'17',ab:'8',b:'12',out:'3'}},sim:'Put the "both" number in the middle first. Then fill the rest of each circle.',
  ex:['Class of 40: 25 Arabic, 20 French, 8 both. How many study neither?','Arabic only = 25 − 8 = 17; French only = 20 − 8 = 12','17 + 8 + 12 = 37 study at least one','Neither = 40 − 37 = <b>3</b>'],q:['x14a'],
  so:'Marka hore tirada "labadaba" dhexda dhig. Kadib buuxi qaybaha kale ee goobo kasta. Inta aan midna qaadan = wadarta − inta qaatay ugu yaraan mid.'}
]});

/* ---------- maths_15 Coordinate geometry and straight lines ---------- */
QQ('2018p1q1','The gradient of the line 2y = 4x + 3 is:',['3/2','2','4','3'],1,'Divide by 2: y = 2x + 3/2. The gradient m = 2.');
QQ('2018p1q9','The distance between A(3, 5) and B(7, 8) is:',['3','4','5','6'],2,'d = √[(7 − 3)² + (8 − 5)²] = √(16 + 9) = 5.');
QQ('2023p1q18','The distance between the points A(8, 2) and B(5, −2) is:',['30','25','15','5'],3,'d = √[(8 − 5)² + (2 − (−2))²] = √(9 + 16) = 5.');
QQ('2018p1q10','The coordinates of the midpoint of (2, 4) and (3, 5) are:',['(1/2, 1/2)','(5/2, 9/2)','(3, 10)','(5, 9)'],1,'Midpoint = ((2 + 3)/2, (4 + 5)/2) = (5/2, 9/2).');
QQ('2010p1q27','The coordinates of the midpoint of the line joining (−4, 6) and (1, −6) are:',['(1.5, 0)','(−1.5, 0)','(−5, 1)','(2, 6)'],1,'((−4 + 1)/2, (6 − 6)/2) = (−1.5, 0).');
QQ('2010p1q14','What is the x-intercept of the line −2x + 3y = 12?',['6','4','−4','−6'],3,'On the x-axis y = 0: −2x = 12, x = −6.');
QQ('2010p1q15','What is the gradient of the line containing the points (3, 4) and (−6, 10)?',['−2/3','2/3','−3/2','3/2'],0,'m = (10 − 4)/(−6 − 3) = 6/(−9) = −2/3.');
QQ('2009p2q7','Which of the following points does NOT lie on the line y = 3x − 5?',['(3, 4)','(0, −5)','(−1, −8)','(2, 0)'],3,'For x = 2, y = 3(2) − 5 = 1, not 0. So (2, 0) is not on the line.');
QQ('2007p2q4','The line y = 4x − 8 meets the x-axis at the point:',['(2, 0)','(0, −8)','(−2, 0)','(8, 0)'],0,'On the x-axis y = 0: 4x − 8 = 0, x = 2.');
TP('maths_15',{intro:'Points on a grid: distance, midpoint, gradient, the equation y = mx + c, intercepts, and parallel and perpendicular lines.',
kw:[['Gradient','How steep a line is (m). Rise ÷ run.','Janjeerka xariiqda (m).','Janjeerka y = 2x + 3 waa 2.'],
 ['Coordinates','The (x, y) numbers that give a position.','Isku-duwayaasha (x, y).','A(3, 5).'],
 ['Midpoint','The point exactly halfway between two points.','Barta dhexe.','Barta dhexe ee (2, 4) iyo (3, 5).'],
 ['Distance','How far apart two points are.','Masaafo.','Masaafada A iyo B waa 5.'],
 ['Intercept','Where a line crosses an axis.','Meesha xariiqdu ka gooyso dhidibka.','x-intercept = −6.'],
 ['Equation of a line','A rule like y = mx + c.','Isla’egta xariiqda.','y = 3x − 5.'],
 ['Parallel','Same gradient; never meet.','Barbar-socda (isku janjeer).','m₁ = m₂.'],
 ['Perpendicular','Meet at 90°; m₁ × m₂ = −1.','Qumman (90°).','2 × (−½) = −1.']],
s:[
 {t:'Distance between two points',b:{l:['h|Distance','y|d = √[(x₂ − x₁)² + (y₂ − y₁)²]','b|A(3, 5), B(7, 8)','p|√(16 + 9) = 5'],g:{t:'plot',xr:[0,9],yr:[0,10],ticks:false,poly:[[[3,5],[7,5],[7,8]],'w'],vec:[[3,5,7,8,'p','5']],pts:[[3,5,'A'],[7,8,'B']]}},sim:'Make a right-angled triangle and use Pythagoras.',
  ex:['Find the distance between A(3, 5) and B(7, 8).','Across: 7 − 3 = 4. Up: 8 − 5 = 3','d = √(4² + 3²) = √25','<b>d = 5</b>'],q:['2018p1q9','2023p1q18'],
  so:'Samee saddex-xagal qumman oo isticmaal Pythagoras. d = √[(x₂ − x₁)² + (y₂ − y₁)²].'},
 {t:'Midpoint',b:{l:['h|Midpoint','y|M = ((x₁ + x₂)/2, (y₁ + y₂)/2)','b|(2, 4) and (3, 5)','p|M = (5/2, 9/2)']},sim:'Add the x’s and halve. Add the y’s and halve.',
  ex:['Find the midpoint of (−4, 6) and (1, −6).','x: (−4 + 1)/2 = −1.5','y: (6 + (−6))/2 = 0','M = <b>(−1.5, 0)</b>'],q:['2018p1q10','2010p1q27'],
  so:'Isku dar x-yada oo kala bar. Isku dar y-yada oo kala bar. Taasi waa barta dhexe.'},
 {t:'Gradient',b:{l:['h|Gradient','y|m = (y₂ − y₁)/(x₂ − x₁)','b|(3, 4), (−6, 10)','p|m = 6/(−9) = −2/3']},sim:'Gradient = how much it goes up ÷ how much it goes across.',
  n:['Positive gradient goes up from left to right; negative goes down.','Keep the same order of points on the top and the bottom.'],
  ex:['Find the gradient through (3, 4) and (−6, 10).','Up: 10 − 4 = 6','Across: −6 − 3 = −9','m = 6/(−9) = <b>−2/3</b>'],q:['2010p1q15'],
  so:'Janjeerku = inta kor u kacday ÷ inta dhinac u socotay. Janjeer togan wuxuu kor u kacaa bidix ilaa midig; mid taban wuu hoos u dhacaa.'},
 {t:'The equation y = mx + c',b:{l:['h|y = mx + c','y|m = gradient','b|c = y-intercept','p|2y = 4x + 3 → y = 2x + 1.5'],g:{t:'plot',xr:[-2,4],yr:[-3,6],fn:[['2*x+1.5','y']],pts:[[0,1.5,'c']]}},sim:'Make y the subject. Then the number in front of x is the gradient.',
  n:['To find where a line meets the x-axis, put y = 0. For the y-axis, put x = 0.','To test if a point is on a line, put its x in and see if you get its y.'],
  ex:['Find the gradient of 2y = 4x + 3.','Divide every term by 2','y = 2x + 3/2','Gradient <b>m = 2</b>'],q:['2018p1q1','2010p1q14','2007p2q4','2009p2q7'],
  so:'y ka dhig mawduuca. Kadib tirada x hortiisa ku jirta waa janjeerka (m), c-na waa meesha ay ka gooyso dhidibka y. Si aad u hesho meesha ay ka gooyso dhidibka x, geli y = 0.'},
 {t:'Parallel and perpendicular lines',b:{l:['h|Two lines','y|parallel: m₁ = m₂','b|perpendicular: m₁ × m₂ = −1','p|m = 2 ⟂ m = −½']},sim:'Parallel lines have the same gradient. Perpendicular lines have gradients that multiply to −1.',
  n:['To get the perpendicular gradient, flip the fraction and change the sign: 2/3 → −3/2.','Line through (x₁, y₁) with gradient m: y − y₁ = m(x − x₁).'],
  so:'Xariiqyada barbar socda waxay leeyihiin isla janjeer. Xariiqyada qumman janjeerkooda marka la isku dhufto waa −1. Jajabka rog oo calaamadda beddel.'}
]});

/* ---------- maths_16 Vectors ---------- */
QQ('x16a','If a = (6, 4) and b = (7, 8), then 2a − 3b is:',['(−9, −16)','(9, 16)','(−9, 16)','(5, −4)'],0,'2a = (12, 8), 3b = (21, 24). 2a − 3b = (12 − 21, 8 − 24) = (−9, −16).');
QQ('x16b','The magnitude of the vector (6, −8) is:',['10','14','2','100'],0,'|v| = √(6² + 8²) = √100 = 10.');
QQ('x16c','A(1, 2) and B(5, −1). The vector AB is:',['(4, −3)','(6, 1)','(−4, 3)','(4, 3)'],0,'AB = B − A = (5 − 1, −1 − 2) = (4, −3).');
TP('maths_16',{intro:'Vectors as arrows with size and direction: column vectors, adding and multiplying, magnitude and position vectors.',
kw:[['Vector','A quantity with size and direction.','Fektar. Qadar leh cabbir iyo jihad.','a = (3, 4).'],
 ['Magnitude','The length (size) of a vector.','Cabbirka fektarka (dhererkiisa).','|(3, 4)| = 5.'],
 ['Direction','Which way the vector points.','Jihada.','Jihada waqooyi-bari.'],
 ['Column vector','A vector written as (x over y).','Fektar tiir ah.','(4 / −3).'],
 ['Position vector','The vector from the origin O to a point.','Fektarka booska.','OA = (1, 2).'],
 ['Resultant','The single vector that equals two vectors added.','Natiijada (fektarka isku-darka).','a + b.'],
 ['Scalar','A number that only has size.','Iskeelar (tiro cabbir oo keliya leh).','3a.'],
 ['Parallel','Vectors that are multiples of each other.','Barbar-socda.','2a ∥ a.']],
s:[
 {t:'What is a vector?',b:{l:['h|Vector = size + direction','y|a = (3 over 4)','b|3 right, 4 up'],g:{t:'plot',xr:[-1,5],yr:[-1,5],ticks:false,vec:[[0,0,3,4,'p','a']],poly:[[[0,0],[3,0],[3,4]],'w']}},sim:'A vector is an arrow. The top number says how far across, the bottom number says how far up.',
  n:['Negative top number: go left. Negative bottom number: go down.','AB means the vector from A to B.'],
  so:'Fektarku waa fallaar. Tirada sare waxay sheegtaa inta dhinac loo socdo, tirada hoosena inta kor loo kaco. Tiro taban: bidix ama hoos.'},
 {t:'Adding and multiplying vectors',b:{l:['h|Work with each row','y|a + b: add tops, add bottoms','b|3a: multiply each number by 3','p|2a − 3b = (−9, −16)']},sim:'Do the top numbers together and the bottom numbers together.',
  ex:['a = (6, 4), b = (7, 8). Find 2a − 3b.','2a = (12, 8)','3b = (21, 24)','2a − 3b = <b>(−9, −16)</b>'],q:['x16a'],
  so:'Tirooyinka sare wada xisaabi, tirooyinka hoosena wada xisaabi. 3a: tiro kasta ku dhufo 3.'},
 {t:'Magnitude',b:{l:['h|Length of a vector','y||v| = √(x² + y²)','b|(6, −8): √(36 + 64)','p|= 10']},sim:'Use Pythagoras to find how long the arrow is.',
  ex:['Find the magnitude of (6, −8).','|v| = √(6² + (−8)²)','= √(36 + 64) = √100','= <b>10</b>'],q:['x16b'],
  so:'Isticmaal Pythagoras si aad u hesho inta fallaartu dheer tahay: |v| = √(x² + y²).'},
 {t:'Position vectors and AB',b:{l:['h|From A to B','y|AB = OB − OA','b|A(1, 2), B(5, −1)','p|AB = (4, −3)']},sim:'To go from A to B, take B’s coordinates minus A’s coordinates.',
  ex:['A(1, 2) and B(5, −1). Find AB.','AB = B − A','= (5 − 1, −1 − 2)','= <b>(4, −3)</b>'],q:['x16c'],
  so:'Si aad A uga gaarto B, ka jar isku-duwayaasha B kuwa A: AB = OB − OA.'}
]});

/* ---------- maths_17 Matrices ---------- */
QQ('x17a','The determinant of the matrix (2 3 / 1 4) is:',['5','11','−5','8'],0,'det = ad − bc = 2 × 4 − 3 × 1 = 5.');
QQ('x17b','The inverse of (4 3 / 1 1) is:',['(1 −3 / −1 4)','(1 3 / 1 4)','(−1 3 / 1 −4)','(4 −3 / −1 1)'],0,'det = 4 − 3 = 1. Swap a and d, change signs of b and c: (1 −3 / −1 4).');
QQ('x17c','(1 2 / 3 4) × (2 / 1) equals:',['(4 / 10)','(2 / 3)','(3 / 7)','(4 / 6)'],0,'Row × column: 1×2 + 2×1 = 4; 3×2 + 4×1 = 10.');
QQ('x17d','For what value of x is (x 4 / 2 2) singular?',['4','2','8','1'],0,'Singular means det = 0: 2x − 8 = 0, x = 4.');
TP('maths_17',{intro:'Matrices: order, adding, multiplying, the determinant, the inverse of a 2 × 2 matrix, and using matrices to solve simultaneous equations.',
kw:[['Matrix','Numbers arranged in rows and columns.','Matrix (shax tirooyin ah oo saf iyo tiir leh).','(2 3 / 1 4).'],
 ['Order','The size of a matrix: rows × columns.','Cabbirka matrix-ka: saf × tiir.','2 × 2.'],
 ['Determinant','ad − bc for a 2 × 2 matrix.','Go’aamiyaha: ad − bc.','det = 5.'],
 ['Inverse','The matrix that "undoes" another (A⁻¹).','Rogaal (A⁻¹).','A × A⁻¹ = I.'],
 ['Identity matrix','(1 0 / 0 1). Like the number 1.','Matrix-ka aqoonsiga.','I.'],
 ['Singular','A matrix with determinant 0. It has no inverse.','Matrix go’aamiyihiisu eber yahay.','det = 0.'],
 ['Row','A line across.','Saf.','Safka koowaad.'],
 ['Column','A line down.','Tiir.','Tiirka labaad.']],
s:[
 {t:'What is a matrix?',b:{l:['h|Matrix','y|( 2 &nbsp;3 )','y|( 1 &nbsp;4 )','b|order: 2 × 2 (rows × columns)']},sim:'A matrix is a box of numbers in rows and columns. Its order is rows × columns.',
  n:['Add or subtract matrices of the same order: do each place separately.','Multiply by a number: multiply every entry.'],
  so:'Matrix-ku waa sanduuq tirooyin ah oo safaf iyo tiirar leh. Cabbirkiisu waa saf × tiir. Isku dar matrix-yo isku cabbir ah, meel kasta gooni u xisaabi.'},
 {t:'Multiplying matrices',b:{l:['h|Row × column','y|(1 2 / 3 4)(2 / 1)','b|1×2 + 2×1 = 4','p|3×2 + 4×1 = 10']},sim:'Take a row of the first matrix and a column of the second. Multiply pairs and add.',
  n:['Columns of the first must equal rows of the second.','AB is usually not the same as BA.'],
  ex:['Work out (1 2 / 3 4) × (2 / 1).','Row 1: 1×2 + 2×1 = 4','Row 2: 3×2 + 4×1 = 10','Answer: <b>(4 / 10)</b>'],q:['x17c'],
  so:'Ka qaado saf matrix-ka koowaad iyo tiir matrix-ka labaad. Lammaan kasta isku dhufo, kadib isku dar.'},
 {t:'The determinant',b:{l:['h|Determinant','y|A = (a b / c d)','b|det A = ad − bc','p|(2 3 / 1 4): 8 − 3 = 5']},sim:'Multiply down the main diagonal, then subtract the other diagonal.',
  n:['If det = 0, the matrix is singular and has no inverse.'],
  ex:['Find x so that (x 4 / 2 2) is singular.','det = 2x − 8','Singular: 2x − 8 = 0','<b>x = 4</b>'],q:['x17a','x17d'],
  so:'Isku dhufo jiitinka weyn, kadib ka jar jiitinka kale: ad − bc. Haddii go’aamiyuhu eber yahay, matrix-ku rogaal ma laha.'},
 {t:'The inverse matrix',b:{l:['h|Inverse of (a b / c d)','y|A⁻¹ = 1/(ad − bc) × (d −b / −c a)','b|swap a and d','p|change the signs of b and c']},sim:'Swap the two numbers on the main diagonal, change the signs of the other two, and divide by the determinant.',
  ex:['Find the inverse of (4 3 / 1 1).','det = 4 × 1 − 3 × 1 = 1','Swap 4 and 1; change signs of 3 and 1','A⁻¹ = <b>(1 −3 / −1 4)</b>'],q:['x17b'],
  so:'Is weydaarsii labada tiro ee jiitinka weyn, beddel calaamadaha labada kale, kadibna u qaybi go’aamiyaha.'},
 {t:'Solving equations with matrices',b:{l:['h|AX = B → X = A⁻¹B','y|2x + 3y = 8','b|x + 4y = 9','p|det = 5, X = A⁻¹B → (1, 2)']},sim:'Write the equations as a matrix, then multiply by the inverse.',
  n:['Check: 2(1) + 3(2) = 8 ✓ and 1 + 4(2) = 9 ✓.'],
  so:'Isla’egyada u qor qaab matrix ah, kadib ku dhufo rogaalka: X = A⁻¹B.'}
]});

/* ---------- maths_18 Transformation geometry ---------- */
QQ('x18a','The point A(2, 3) is rotated 180° about the origin. The image is:',['(−2, −3)','(3, 2)','(−3, −2)','(2, −3)'],0,'A 180° rotation about O changes (x, y) to (−x, −y).');
QQ('x18b','The point (4, 1) is reflected in the line y = x. The image is:',['(1, 4)','(−4, 1)','(4, −1)','(−1, −4)'],0,'Reflection in y = x swaps the coordinates: (x, y) → (y, x).');
QQ('x18c','The point (3, −2) is translated by the vector (−5, 4). The image is:',['(−2, 2)','(8, −6)','(−2, −6)','(8, 2)'],0,'Add: (3 − 5, −2 + 4) = (−2, 2).');
QQ('x18d','A triangle is enlarged with scale factor 3. Its area was 5 cm². The new area is:',['15 cm²','45 cm²','8 cm²','135 cm²'],1,'Area is multiplied by k² = 9: 5 × 9 = 45 cm².');
TP('maths_18',{intro:'Moving shapes on a grid: translation, reflection, rotation and enlargement, and how to describe them fully.',
kw:[['Transformation','A change in the position or size of a shape.','Isbeddel (transformation).','Wareejin, milicsi, wareeg, weyneyn.'],
 ['Translation','Sliding a shape without turning it.','Wareejin (rarid).','Fektarka (−5, 4).'],
 ['Reflection','Flipping a shape in a mirror line.','Milicsi.','Milicsi xariiqda y = x.'],
 ['Rotation','Turning a shape about a point.','Wareeg.','Wareeg 90° saacadda la socda.'],
 ['Enlargement','Making a shape bigger or smaller from a centre.','Weyneyn.','Tirada weyneynta 3.'],
 ['Image','The new shape after a transformation.','Sawirka (qaabka cusub).','A′ waa sawirka A.'],
 ['Clockwise','The way the hands of a clock turn.','La socda saacadda.','90° la socda saacadda.'],
 ['Origin','The point (0, 0).','Barta asalka (0, 0).','Wareeg ku saabsan asalka.']],
s:[
 {t:'Translation',b:{l:['h|Translation = slide','y|by vector (a / b)','b|(x, y) → (x + a, y + b)','p|(3, −2) + (−5, 4) = (−2, 2)']},sim:'Slide the shape. Add the vector to every point.',
  ex:['Translate (3, −2) by the vector (−5, 4).','x: 3 + (−5) = −2','y: −2 + 4 = 2','Image: <b>(−2, 2)</b>'],q:['x18c'],
  so:'Qaabka rar adigoon wareejin. Fektarka ku dar dhibic kasta.'},
 {t:'Reflection',b:{l:['h|Mirror lines','y|in x-axis: (x, y) → (x, −y)','b|in y-axis: (x, y) → (−x, y)','p|in y = x: (x, y) → (y, x)'],g:{t:'plot',xr:[-1,5],yr:[-1,5],fn:[['x','w','y = x']],pts:[[4,1,'(4,1)','y'],[1,4,'(1,4)','p']]}},sim:'Each point goes to the same distance on the other side of the mirror line.',
  ex:['Reflect (4, 1) in the line y = x.','Reflection in y = x swaps x and y','(4, 1) → (1, 4)','Image: <b>(1, 4)</b>'],q:['x18b'],
  so:'Dhibic kastaa waxay u guurtaa isla masaafada dhinaca kale ee xariiqda muraayadda. Milicsiga y = x wuxuu is weydaarsiiyaa x iyo y.'},
 {t:'Rotation',b:{l:['h|About the origin','y|90° clockwise: (x, y) → (y, −x)','b|90° anticlockwise: (x, y) → (−y, x)','p|180°: (x, y) → (−x, −y)']},sim:'Turn the shape around a centre point. Say the angle, the direction and the centre.',
  ex:['Rotate A(2, 3) through 180° about the origin.','180° changes both signs','(2, 3) → (−2, −3)','Image: <b>(−2, −3)</b>'],q:['x18a'],
  so:'Qaabka ku wareeji hal dhibic oo xarun ah. Sheeg xagasha, jihada iyo xarunta. 180°: labada calaamadood way is beddelaan.'},
 {t:'Enlargement',b:{l:['h|Enlargement','y|centre + scale factor k','b|lengths × k','p|area × k²']},sim:'All lengths are multiplied by the scale factor k from the centre of enlargement.',
  n:['If k is a fraction (like ½), the shape gets smaller.','If k is negative, the image is on the other side of the centre, upside down.'],
  ex:['A triangle of area 5 cm² is enlarged by scale factor 3. Find the new area.','Lengths × 3','Area × 3² = × 9','5 × 9 = <b>45 cm²</b>'],q:['x18d'],
  so:'Dhererka oo dhan waxaa lagu dhufanayaa tirada weyneynta k. Bedku wuxuu ku dhuftaa k². Haddii k uu yahay jajab, qaabku wuu yaraadaa.'}
]});

/* ---------- maths_19 Financial mathematics 2 ---------- */
QQ('x19a','$5000 is invested at 10% compound interest per year. The amount after 2 years is:',['$6000','$6050','$5500','$1050'],1,'A = 5000 × 1.1² = 5000 × 1.21 = $6050.');
QQ('x19b','A car worth $20 000 loses value (depreciates) by 20% each year. Its value after 2 years is:',['$12 000','$12 800','$16 000','$8000'],1,'20 000 × 0.8² = 20 000 × 0.64 = $12 800.');
QQ('x19c','A salesman earns 5% commission. He sells goods worth $12 000. His commission is:',['$600','$60','$240','$1200'],0,'5% of 12 000 = 0.05 × 12 000 = $600.');
QQ('x19d','A TV costs $500 cash. On hire purchase you pay a $100 deposit and 12 payments of $40. How much more is hire purchase?',['$80','$580','$40','$480'],0,'HP total = 100 + 12 × 40 = $580. Extra = 580 − 500 = $80.');
TP('maths_19',{intro:'Compound interest, depreciation, commission, hire purchase and wages: money that grows or shrinks over time.',
kw:[['Compound interest','Interest added to the money each year, so you get interest on interest.','Dulsaar isku-dhafan. Dulsaarka sannad walba lagu daro lacagta.','A = P(1 + r/100)ⁿ.'],
 ['Depreciation','Loss of value over time.','Qiimo-dhac. Qiimaha oo hoos u dhaca waqti ka dib.','Gaadhigu wuxuu lumiyaa 20% sannadkii.'],
 ['Commission','Pay worked out as a percent of sales.','Gunno (komishan).','5% komishan.'],
 ['Hire purchase','Buying with a deposit and payments over time.','Iibsi qaybaha lagu bixiyo (deyn).','Deposit + lacag bille ah.'],
 ['Deposit','The first payment.','Lacagta hore loo bixiyo.','Deposit $100.'],
 ['Amount','The total at the end (principal + interest).','Wadarta (asal + dulsaar).','A = $6050.'],
 ['Rate','The percent per year.','Heerka.','10% sannadkii.'],
 ['Value','How much something is worth.','Qiime.','Qiimaha gaadhiga.']],
s:[
 {t:'Compound interest',b:{l:['h|Compound interest','y|A = P(1 + r/100)ⁿ','b|5000 × 1.1²','p|= $6050']},sim:'Each year the interest is added to the money, so next year you get interest on a bigger amount.',
  n:['Multiplier for 10% growth = 1.10. For 5% = 1.05.','Compound interest = amount − principal.'],
  ex:['$5000 at 10% compound interest for 2 years. Find the amount.','Multiplier = 1.1','A = 5000 × 1.1²= 5000 × 1.21','<b>A = $6050</b>'],q:['x19a'],
  so:'Sannad walba dulsaarka waxaa lagu daraa lacagta, sidaas darteed sannadka xiga dulsaar ayaad ka helaysaa qadar ka weyn. A = P(1 + r/100)ⁿ.'},
 {t:'Depreciation',b:{l:['h|Depreciation','y|V = P(1 − r/100)ⁿ','b|20 000 × 0.8²','p|= $12 800']},sim:'Things like cars lose value every year. Multiply by (1 − rate) for each year.',
  ex:['A $20 000 car depreciates 20% a year. Find its value after 2 years.','Multiplier = 1 − 0.2 = 0.8','V = 20 000 × 0.8² = 20 000 × 0.64','<b>V = $12 800</b>'],q:['x19b'],
  so:'Alaabta sida gaadhiyada qiimahoodu sannad walba wuu dhacaa. Sannad kasta ku dhufo (1 − heerka).'},
 {t:'Commission and wages',b:{l:['h|Earnings','y|commission = % of sales','b|5% of $12 000 = $600','p|overtime: 1.5 × normal rate']},sim:'Commission is a percent of what the worker sells.',
  ex:['5% commission on sales of $12 000.','Commission = 5/100 × 12 000','= 0.05 × 12 000','= <b>$600</b>'],q:['x19c'],
  so:'Gunnadu (komishan) waa boqolley ka mid ah waxa shaqaaluhu iibiyo. Saacadaha dheeraadka ah badanaa waxaa lagu bixiyaa 1.5 jeer heerka caadiga.'},
 {t:'Hire purchase',b:{l:['h|Hire purchase','y|HP = deposit + payments','b|100 + 12 × 40 = 580','p|extra = 580 − 500 = $80']},sim:'Add the deposit and all the payments. Compare with the cash price.',
  ex:['Cash $500; HP = $100 deposit + 12 × $40. How much more is HP?','HP total = 100 + 480 = $580','Extra = 580 − 500','= <b>$80</b>'],q:['x19d'],
  so:'Isku dar lacagta hore (deposit) iyo dhammaan lacag-bixinnada. Isbarbar dhig qiimaha kaashka.'}
]});
