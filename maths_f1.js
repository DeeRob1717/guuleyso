/* ================= MATHS FORM 1 ================= */

/* ---------- maths_1 Directed numbers, percentages and ratio ---------- */
QQ('2010p1q1','34 is what percent of 80?',['34%','40%','42.5%','44.5%'],2,'Percent = part ÷ whole × 100 = 34 ÷ 80 × 100 = 42.5%.');
QQ('2016p1q10','20% of $850 is:',['$20','$170','$850','$425'],1,'20% = 20/100. 20/100 × 850 = 0.2 × 850 = $170.');
QQ('2017p1q15','10% of 445 is:',['4.045','4.45','0.445','44.5'],3,'10% means divide by 10. 445 ÷ 10 = 44.5.');
QQ('2023p1q19','Evaluate 20% of $600.',['$80','$120','$620','$480'],1,'0.2 × 600 = $120.');
QQ('2018p1q21','N% of 4800 is 576. The value of N is:',['15','13','11','12'],3,'N = 576 ÷ 4800 × 100 = 12.');
QQ('2016p1q18','45 minutes expressed as a fraction of one hour is:',['1/6','1/45','3/4','4/5'],2,'One hour = 60 minutes. 45/60 = 3/4.');
QQ('2016p1q19','0.5 × 0.2 equals:',['0.004','0.01','10','0.1'],3,'5 × 2 = 10. There are 2 decimal places in total, so the answer is 0.10 = 0.1.');
QQ('2016p1q4','$480 is divided in the ratio 4 : 6 : 14. The largest amount is:',['$300','$240','$250','$280'],3,'Total parts = 4 + 6 + 14 = 24. One part = 480 ÷ 24 = $20. Largest = 14 × 20 = $280.');
QQ('2018p1q16','Decrease 40 in the ratio 3 : 4.',['25','30','35','20'],1,'New = 40 × 3/4 = 30.');
QQ('2010p1q6','The weight of a bus is given as 4527. Approximate this weight to one significant figure.',['4500','4530','4600','5000'],3,'The first significant figure is 4 (thousands). The next digit is 5, so round up: 5000.');
QQ('x1a','Work out −8 + 3 − (−6).',['1','−11','−5','17'],0,'−8 + 3 = −5. Taking away −6 is the same as adding 6: −5 + 6 = 1.');
QQ('x1b','Work out (−12) ÷ (−3) × (−2).',['8','−8','2','−2'],1,'(−12) ÷ (−3) = 4 (same signs → positive). 4 × (−2) = −8.');
TP('maths_1',{intro:'Positive and negative numbers, percentages, ratio and rounding. These are easy marks in Paper 1 almost every year.',
kw:[['Percent','Out of 100. 25% means 25 out of 100.','Boqolkiiba. 25% waa 25 ka mid ah 100.','25% oo 80 ah waa 20.'],
 ['Ratio','A way to compare two or more amounts, like 2 : 3.','Saami. Waa isbarbardhig laba tiro ama ka badan.','Saamiga 2 : 3.'],
 ['Divide','Share into equal parts.','Qaybi. U kala qaybi qaybo siman.','Qaybi $480 saamiga 4 : 6 : 14.'],
 ['Decrease','Make smaller.','Yaree.','Yaree 40 saamiga 3 : 4.'],
 ['Increase','Make bigger.','Kordhi.','Kordhi 50 boqolkiiba 10.'],
 ['Approximate','Give a number that is close, by rounding.','Qiyaas. Tiro u dhow sii adigoo soo koobaya.','4527 ku dhawee hal tiro muhiim ah.'],
 ['Significant figure','The important digits, counted from the first digit that is not zero.','Tiro muhiim ah (godka muhiimka ah). Waxaa laga bilaabaa lambarka ugu horreeya ee aan eber ahayn.','4527 → 5000 (1 s.f.)'],
 ['Fraction','A part of a whole, like 3/4.','Jajab. Qayb ka mid ah wax dhan.','45 daqiiqo waa 3/4 saacad.']],
s:[
 {t:'Directed numbers',b:{l:[],g:{t:'numline',a:-5,b:5,cap:'← negative   positive →'}},sim:'Numbers below zero have a minus sign. On the number line, left is smaller and right is bigger.',
  n:['Positive numbers are bigger than 0. Negative numbers are smaller than 0.','−5 is smaller than −1, because it is further to the left.','We use negative numbers for cold temperatures (−4 °C), money we owe, and going down.'],
  so:'Tirooyinka ka yar eber waxay leeyihiin calaamadda laga jaro (−). Xariiqda tirooyinka, bidixdu waa ka yar, midigtuna waa ka weyn. Tusaale: −5 waa ka yar −1.'},
 {t:'Adding and subtracting negatives',b:{l:['h|Signs rules','y|+ (−) → minus','b|− (−) → plus','p|−8 + 3 − (−6) = 1']},sim:'Taking away a negative is the same as adding.',
  n:['Adding a negative number means move left: 5 + (−2) = 3.','Subtracting a negative number means move right: 5 − (−2) = 7.','Two signs next to each other: same signs give +, different signs give −.'],
  ex:['Work out −8 + 3 − (−6).','−8 + 3 = −5','− (−6) becomes + 6','−5 + 6 = <b>1</b>'],q:['x1a'],
  so:'Ka jarista tiro taban waxay la mid tahay isku-darid. Laba calaamadood oo isku mid ah waxay noqdaan (+), kuwo kala duwanna waxay noqdaan (−).'},
 {t:'Multiplying and dividing negatives',b:{l:['h|× and ÷ rules','y|(+)(+) = + &nbsp; (−)(−) = +','b|(+)(−) = − &nbsp; (−)(+) = −','p|(−12) ÷ (−3) = 4']},sim:'Same signs give a plus answer. Different signs give a minus answer.',
  n:['(−4) × (−3) = 12. Same signs → positive.','(−20) ÷ 5 = −4. Different signs → negative.','Work from left to right when there is × and ÷ together.'],
  ex:['Work out (−12) ÷ (−3) × (−2).','(−12) ÷ (−3) = 4 (same signs)','4 × (−2) = −8 (different signs)','Answer: <b>−8</b>'],q:['x1b'],
  so:'Marka la isku dhufanayo ama la qaybinayo: calaamado isku mid ah jawaabtu waa (+), calaamado kala duwan jawaabtu waa (−).'},
 {t:'Fractions and decimals',b:{l:['h|Fractions ↔ decimals','y|3/4 = 0.75','b|45 min = 45/60 h = 3/4 h','p|0.5 × 0.2 = 0.1']},sim:'A fraction is a part of a whole. To multiply decimals, multiply the numbers, then count the decimal places.',
  n:['To simplify a fraction, divide top and bottom by the same number: 45/60 = 3/4 (÷15).','To change a fraction to a decimal, divide: 3 ÷ 4 = 0.75.','Decimal multiplication: 0.5 × 0.2 → 5 × 2 = 10, two decimal places → 0.10.'],
  ex:['Write 45 minutes as a fraction of one hour.','One hour = 60 minutes','Fraction = 45/60','Divide top and bottom by 15: <b>3/4</b>'],q:['2016p1q18','2016p1q19'],
  so:'Jajabku waa qayb ka mid ah wax dhan. Si aad u fududayso, kor iyo hoosba u qaybi isla tiro. Jajab u beddel tobanle adigoo qaybinaya: 3 ÷ 4 = 0.75.'},
 {t:'Percentages',b:{l:['h|Percent = out of 100','y|x% of A = x/100 × A','b|20% of 850 = 170','p|part ÷ whole × 100']},sim:'Percent means "out of 100". To find a percent of an amount, multiply by the percent and divide by 100.',
  n:['10% = divide by 10. 20% = 0.2. 50% = half.','To find what percent A is of B: A ÷ B × 100.','If N% of 4800 is 576, then N = 576 ÷ 4800 × 100 = 12.'],
  ex:['34 is what percent of 80?','Percent = part ÷ whole × 100','= 34 ÷ 80 × 100','= <b>42.5%</b>'],q:['2010p1q1','2016p1q10','2017p1q15','2023p1q19','2018p1q21'],
  so:'Boqolkiiba macnaheedu waa "ka mid ah 100". Si aad u hesho boqolkiiba tiro, ku dhufo boqolleyda oo u qaybi 100. Si aad u ogaato A waa immisa boqolkiiba B: A ÷ B × 100.'},
 {t:'Ratio and sharing',b:{l:['h|Share $480 in 4 : 6 : 14','y|parts = 4 + 6 + 14 = 24','b|1 part = 480 ÷ 24 = 20','p|largest = 14 × 20 = 280']},sim:'Add the parts, find one part, then multiply.',
  n:['A ratio compares amounts: 2 : 3 means 2 parts to 3 parts.','To share: (1) add all parts, (2) divide the amount by the total parts, (3) multiply each part.','To decrease 40 in the ratio 3 : 4, multiply by 3/4. To increase, use the bigger number on top.'],
  ex:['Decrease 40 in the ratio 3 : 4.','Decrease → the new amount is smaller, so use 3/4','40 × 3/4 = 120/4','= <b>30</b>'],q:['2016p1q4','2018p1q16'],
  so:'Saamigu wuxuu isbarbardhigaa qadarro. Si aad u qaybiso: qaybaha isku dar, lacagta u qaybi wadarta qaybaha, kadibna ku dhufo qayb kasta.'},
 {t:'Rounding and significant figures',b:{l:['h|Rounding','y|4527 → 5000 (1 s.f.)','b|4527 → 4500 (2 s.f.)','p|5 or more → round up']},sim:'Look at the next digit. If it is 5 or more, round up. If it is 4 or less, keep the digit.',
  n:['Significant figures start at the first digit that is not zero.','0.00372 to 1 s.f. is 0.004.','Decimal places count the digits after the point: 3.146 to 2 d.p. is 3.15.'],
  ex:['Write 4527 to one significant figure.','The first significant figure is 4 (in the thousands)','The next digit is 5, so round up','Answer: <b>5000</b>'],q:['2010p1q6'],
  so:'Eeg lambarka xiga. Haddii uu yahay 5 ama ka badan, kor u qaad. Haddii uu yahay 4 ama ka yar, sidiisa u daa. 4527 hal tiro muhiim ah waa 5000.'}
]});

/* ---------- maths_2 Solving equations and simultaneous equations ---------- */
QQ('2010p1q2','Solving 28 − 4n = 56 gives:',['−7','7','−4','4'],0,'−4n = 56 − 28 = 28, so n = 28 ÷ (−4) = −7.');
QQ('2016p1q16','4(x + 3) = 3(3x − 1). Find x.',['−3','12','3','1'],2,'4x + 12 = 9x − 3 → 15 = 5x → x = 3.');
QQ('2016p1q22','36/x = 12 is true when x is:',['3','12','36','18'],0,'36 = 12x → x = 3.');
QQ('2016p1q23','If m = 2n − t, find n when m = 11 and t = 3.',['4','7','8','14'],1,'11 = 2n − 3 → 2n = 14 → n = 7.');
QQ('2010p1q11','If 3ax + b = c, then x equals:',['(c − b)/3a','(c + b)/3a','3a(c − b)','c − b − 3a'],0,'3ax = c − b, then divide by 3a: x = (c − b)/3a.');
QQ('2007p2q1','If a = 5 and b = −2, evaluate ab³ + ba³.',['−250','−290','−60','−40'],1,'ab³ = 5 × (−8) = −40. ba³ = −2 × 125 = −250. Total = −290.');
QQ('2016p1q21','If x = 2y − 1 and 2x = 3y + 2, then x equals:',['−9','−4','4','7'],3,'Put x = 2y − 1 into 2x = 3y + 2: 4y − 2 = 3y + 2 → y = 4, x = 7.');
QQ('2007p2q2','The solution of 2x + 3y = 7 and 3x + 2y = 8 is:',['x = 2, y = 1','x = 4, y = 2','x = 6, y = 3','x = 1, y = 3'],0,'Check: 2(2) + 3(1) = 7 ✓ and 3(2) + 2(1) = 8 ✓.');
QQ('2009p2q4','If x + 2y = 1 and 2x + y = 5, then x + y = ?',['2','3','4','5'],0,'Add the equations: 3x + 3y = 6, so x + y = 2.');
QQ('2009p2q6','The solution of 9x − 4y = −14 and 4x − 9y = 1 is:',['(−2, −1)','(2, 1)','(1, 2)','(−1, −2)'],0,'Check (−2, −1): 9(−2) − 4(−1) = −14 ✓ and 4(−2) − 9(−1) = 1 ✓.');
QQ('2016p2q3','The solution of x − y = 6 and 3x + y = 2 is:',['(−2, −4)','(−2, 8)','(2, −4)','(2, 4)'],2,'Add: 4x = 8 → x = 2. Then 2 − y = 6 → y = −4.');
TP('maths_2',{intro:'How to find the unknown number in an equation, change the subject of a formula, and solve two equations together.',
kw:[['Solve','Find the value of the unknown letter.','Xalli. Hel qiimaha xarafka aan la aqoon.','Xalli 28 − 4n = 56.'],
 ['Equation','A statement with an equals sign, like 2x + 3 = 11.','Isla’eg. Odhaah leh calaamadda (=).','2x + 3 = 11 waa isla’eg.'],
 ['Find the value of','Work out the number.','Hel qiimaha.','Hel qiimaha x.'],
 ['Evaluate','Put in the numbers and work out the answer.','Xisaabi. Geli tirooyinka oo xisaabi jawaabta.','Xisaabi ab³ marka a = 5.'],
 ['Simultaneous equations','Two equations solved together.','Isla’egyo wada-socda. Laba isla’eg oo hal mar la wada xalliyo.','x + y = 5 iyo x − y = 1.'],
 ['Subject','The letter on its own on one side of a formula.','Mawduuca qaacidada. Xarafka keligiis dhinac ka taagan.','x ka dhig mawduuca.'],
 ['Substitute','Put a number in place of a letter.','Beddel. Xarafka meeshiisa geli tiro.','Geli a = 5.'],
 ['Expand','Remove the brackets by multiplying.','Fidi. Ka saar qaansooyinka adigoo isku dhufanaya.','4(x + 3) = 4x + 12.']],
s:[
 {t:'What is an equation?',b:{l:['h|An equation balances','y|2x + 3 = 11','b|left side = right side','p|do the same to both sides']},sim:'An equation is like a balance. Whatever you do to one side, do it to the other side too.',
  n:['The letter (x, n, y…) is the unknown number.','Undo the operations in reverse order: first + and −, then × and ÷.','Always check your answer by putting it back into the equation.'],
  ex:['Solve 2x + 3 = 11.','Take 3 from both sides: 2x = 8','Divide both sides by 2: x = 4','Check: 2(4) + 3 = 11 ✓ So <b>x = 4</b>'],
  so:'Isla’egtu waa sida miisaan. Wixii aad ku samayso dhinac, dhinaca kalena ku samee. Xarafku waa tirada aan la aqoon. Mar walba jawaabta dib ugu celi si aad u hubiso.'},
 {t:'Equations with negatives',b:{l:['h|28 − 4n = 56','y|−4n = 56 − 28','b|−4n = 28','p|n = 28 ÷ (−4) = −7']},sim:'Move the numbers first, then divide. Be careful with minus signs.',
  n:['When you divide by a negative number, the sign of the answer changes.','36/x = 12 means 36 = 12x, so x = 3.'],
  ex:['Solve 28 − 4n = 56.','Take 28 from both sides: −4n = 28','Divide by −4: n = 28 ÷ (−4)','<b>n = −7</b>'],q:['2010p1q2','2016p1q22'],
  so:'Marka hore tirooyinka dhaqaaji, kadib qaybi. Ka digtoonow calaamadda laga jaro. Marka aad u qaybiso tiro taban, calaamadda jawaabta way is beddeshaa.'},
 {t:'Equations with brackets',b:{l:['h|Expand first','y|4(x + 3) = 3(3x − 1)','b|4x + 12 = 9x − 3','p|15 = 5x → x = 3']},sim:'Open the brackets first. Then put the x terms on one side and the numbers on the other side.',
  n:['4(x + 3) = 4 × x + 4 × 3 = 4x + 12.','Move x terms to the side with more x, so you keep x positive.'],
  ex:['Solve 4(x + 3) = 3(3x − 1).','Expand: 4x + 12 = 9x − 3','Take 4x from both sides: 12 = 5x − 3','Add 3: 15 = 5x, so <b>x = 3</b>'],q:['2016p1q16'],
  so:'Marka hore fur qaansooyinka. Kadib x-yada hal dhinac dhig, tirooyinkana dhinaca kale.'},
 {t:'Substitution',b:{l:['h|Put numbers in','y|a = 5, b = −2','b|ab³ = 5 × (−8) = −40','p|ba³ = −2 × 125 = −250']},sim:'Replace each letter with its number. Use brackets for negative numbers.',
  n:['ab³ means a × b × b × b.','(−2)³ = −8 because three negatives multiply to a negative.','Work out powers first, then multiply, then add.'],
  ex:['If m = 2n − t, find n when m = 11 and t = 3.','Substitute: 11 = 2n − 3','Add 3: 14 = 2n','<b>n = 7</b>'],q:['2016p1q23','2007p2q1'],
  so:'Xaraf kasta ku beddel tiradiisa. Tirada taban qaansooyin ku qor. Marka hore xisaabi awoodaha, kadib isku dhufo, kadibna isku dar.'},
 {t:'Changing the subject',b:{l:['h|Make x the subject','y|3ax + b = c','b|3ax = c − b','p|x = (c − b) / 3a']},sim:'Get the letter you want on its own, the same way you solve an equation.',
  n:['Undo + and − first, then × and ÷.','The answer is a formula, not a number.'],
  ex:['Make x the subject of 3ax + b = c.','Take b from both sides: 3ax = c − b','Divide both sides by 3a','<b>x = (c − b)/3a</b>'],q:['2010p1q11'],
  so:'Xarafka aad rabto keligiis dhig, sida aad isla’eg u xalliso. Marka hore ka saar (+) iyo (−), kadib (×) iyo (÷). Jawaabtu waa qaacido, ma aha tiro.'},
 {t:'Simultaneous equations: elimination',b:{l:['h|Add or subtract','y|x − y = 6','b|3x + y = 2','p|add: 4x = 8 → x = 2'],g:{t:'plot',xr:[-2,5],yr:[-6,4],fn:[['x-6','y'],['2-3*x','b']],pts:[[2,-4,'(2, −4)']]}},sim:'Add or subtract the two equations so that one letter disappears.',
  n:['If one letter has the same number with opposite signs (+y and −y), add the equations.','If the signs are the same, subtract.','Put your first answer back in to find the second letter.','On a graph, the answer is the point where the two lines cross.'],
  ex:['Solve x − y = 6 and 3x + y = 2.','Add the equations: 4x = 8','x = 2','Put back: 2 − y = 6, so y = −4. Answer <b>(2, −4)</b>'],q:['2016p2q3','2009p2q4','2007p2q2','2009p2q6'],
  so:'Labada isla’eg isku dar ama kala jar si xaraf ka mid ah u baabbo’o. Haddii calaamaduhu kala duwan yihiin, isku dar; haddii ay isku mid yihiin, kala jar. Jawaabta koowaad dib u geli si aad u hesho xarafka labaad.'},
 {t:'Simultaneous equations: substitution',b:{l:['h|Put one into the other','y|x = 2y − 1','b|2x = 3y + 2','p|2(2y − 1) = 3y + 2 → y = 4']},sim:'If one equation already says "x = …", put it into the other equation.',
  n:['After you find y, put it back into x = 2y − 1.','In multiple choice, you can also test each answer in both equations.'],
  ex:['If x = 2y − 1 and 2x = 3y + 2, find x.','Substitute: 2(2y − 1) = 3y + 2','4y − 2 = 3y + 2, so y = 4','x = 2(4) − 1 = <b>7</b>'],q:['2016p1q21'],
  so:'Haddii isla’eg ay horey u leedahay "x = …", geli isla’egta kale. Kadib markaad y hesho, dib ugu celi si aad x u hesho. Doorashooyinka, waxaad sidoo kale tijaabin kartaa jawaab kasta.'}
]});

/* ---------- maths_3 Pythagoras and angles between lines ---------- */
QQ('2016p1q7','The angles of a quadrilateral are x°, 2x°, 2x° and x°. Find x.',['30','45','60','90'],2,'Angles in a quadrilateral add up to 360°: 6x = 360, so x = 60.');
QQ('x3a','A right-angled triangle has shorter sides 6 cm and 8 cm. The longest side is:',['10 cm','14 cm','12 cm','48 cm'],0,'c² = 6² + 8² = 36 + 64 = 100, so c = 10 cm.');
QQ('x3b','A ladder 13 m long leans on a wall. Its foot is 5 m from the wall. How high up the wall does it reach?',['8 m','12 m','18 m','√194 m'],1,'h² = 13² − 5² = 169 − 25 = 144, so h = 12 m.');
QQ('x3c','Two angles on a straight line are 3x and 2x. Find x.',['36°','72°','30°','18°'],0,'Angles on a straight line add to 180°: 5x = 180, x = 36°.');
QQ('x3d','Two angles of a triangle are 48° and 67°. The third angle is:',['65°','75°','115°','245°'],0,'180 − 48 − 67 = 65°.');
TP('maths_3',{intro:'Angle facts for lines, parallel lines, triangles and polygons, and Pythagoras’ theorem for right-angled triangles.',
kw:[['Angle','The amount of turn between two lines, measured in degrees.','Xagal. Inta u dhexaysa laba xariiq, waxaa lagu cabbiraa darajo.','Xagal 90° waa xagal qumman.'],
 ['Right angle','An angle of exactly 90°.','Xagal qumman (90°).','Saddex-xagalka qumman wuxuu leeyahay xagal 90°.'],
 ['Parallel','Lines that never meet and are always the same distance apart.','Barbar-socda. Xariiqyo aan weligood is gaarin.','Laba xariiq oo barbar socda.'],
 ['Triangle','A shape with 3 straight sides.','Saddex-xagal. Qaab leh 3 dhinac.','Xaglaha saddex-xagalku waa 180°.'],
 ['Hypotenuse','The longest side of a right-angled triangle, opposite the right angle.','Dhinaca ugu dheer ee saddex-xagalka qumman (wuxuu ka soo horjeedaa xagasha 90°).','c waa hypotenuse.'],
 ['Calculate','Work out using numbers.','Xisaabi.','Xisaabi dhererka AB.'],
 ['Quadrilateral','A shape with 4 straight sides.','Afar-geesle. Qaab leh 4 dhinac.','Xaglaha afar-geeslaha waa 360°.'],
 ['Opposite','Facing across from.','Ka soo horjeeda.','Xaglaha ka soo horjeeda way siman yihiin.']],
s:[
 {t:'Angles on lines and at a point',b:{l:['h|Angle facts','y|on a straight line: 180°','b|around a point: 360°','p|vertically opposite: equal'],g:{t:'svg',s:'<path d="M20,120 L220,60 M40,40 L200,150" stroke="#f4f4ee" stroke-width="2.4" fill="none"/><text x="140" y="80" fill="#ffe27a" font-size="15" font-family="Kalam">a</text><text x="88" y="118" fill="#ffe27a" font-size="15" font-family="Kalam">a</text><text x="96" y="80" fill="#9fd8ff" font-size="15" font-family="Kalam">b</text><text x="134" y="122" fill="#9fd8ff" font-size="15" font-family="Kalam">b</text><text x="20" y="170" fill="#ff9fc4" font-size="14" font-family="Kalam">a + b = 180°</text>'}},sim:'Angles on a straight line add up to 180°. Angles all the way round a point add up to 360°.',
  n:['When two lines cross, the opposite angles are equal (vertically opposite angles).','A right angle is 90°. An acute angle is less than 90°. An obtuse angle is between 90° and 180°.'],
  ex:['Two angles on a straight line are 3x and 2x. Find x.','They add up to 180°: 3x + 2x = 180','5x = 180','<b>x = 36°</b>'],q:['x3c'],
  so:'Xaglaha ku yaal xariiq toosan waxay isu geynayaan 180°. Xaglaha ku wareegsan hal dhibic waxay isu geynayaan 360°. Marka laba xariiq is gooyaan, xaglaha ka soo horjeeda way siman yihiin.'},
 {t:'Parallel lines',b:{l:['h|Parallel lines','y|corresponding (F): equal','b|alternate (Z): equal','p|co-interior (C): add to 180°'],g:{t:'svg',s:'<path d="M15,60 L225,60 M15,130 L225,130" stroke="#f4f4ee" stroke-width="2.4"/><path d="M70,175 L170,15" stroke="#9fd8ff" stroke-width="2.4"/><text x="146" y="56" fill="#ffe27a" font-size="15" font-family="Kalam">x</text><text x="82" y="146" fill="#ffe27a" font-size="15" font-family="Kalam">x</text><text x="185" y="80" fill="#ff9fc4" font-size="13" font-family="Kalam">alternate</text>'}},sim:'A line crossing two parallel lines makes equal angles in the same pattern.',
  n:['F shape → corresponding angles are equal.','Z shape → alternate angles are equal.','C shape → co-interior angles add up to 180°.'],
  so:'Xariiq goyn kara laba xariiq oo barbar socda waxay samaysaa xaglo siman. Qaabka F: xaglaha u dhigma way siman yihiin. Qaabka Z: xaglaha isbeddela way siman yihiin. Qaabka C: waxay isu geynayaan 180°.'},
 {t:'Angles in triangles',b:{l:['h|Triangle','y|a + b + c = 180°','b|isosceles: 2 equal angles','p|equilateral: 60°, 60°, 60°']},sim:'The three angles inside any triangle add up to 180°.',
  n:['Isosceles triangle: two equal sides and two equal angles.','The exterior angle equals the two opposite interior angles added together.'],
  ex:['Two angles of a triangle are 48° and 67°. Find the third angle.','The three angles add to 180°','180 − 48 − 67','= <b>65°</b>'],q:['x3d'],
  so:'Saddexda xagal ee gudaha saddex-xagal kasta waxay isu geynayaan 180°. Saddex-xagal leh laba dhinac oo siman wuxuu leeyahay laba xagal oo siman.'},
 {t:'Angles in polygons',b:{l:['h|Polygons','y|quadrilateral: 360°','b|sum = (n − 2) × 180°','p|exterior angles sum = 360°']},sim:'A shape with n sides has angles that add up to (n − 2) × 180°.',
  n:['Quadrilateral (4 sides): 360°. Pentagon (5): 540°. Hexagon (6): 720°.','In a regular polygon all angles are equal: each exterior angle = 360° ÷ n.'],
  ex:['The angles of a quadrilateral are x°, 2x°, 2x° and x°. Find x.','Angles in a quadrilateral add up to 360°','x + 2x + 2x + x = 6x = 360','<b>x = 60</b>'],q:['2016p1q7'],
  so:'Qaab leh n dhinac, xaglihiisu waxay isu geynayaan (n − 2) × 180°. Afar-geeslaha waa 360°. Qaabka joogtada ah, xagal kasta oo dibadda ah = 360° ÷ n.'},
 {t:'Pythagoras’ theorem',b:{l:['h|Pythagoras','y|a² + b² = c²','b|c = hypotenuse (longest)','p|6² + 8² = 100 → c = 10'],g:{t:'tri',a:'a',b:'b',c:'c'}},sim:'In a right-angled triangle, square the two short sides, add them, and you get the square of the long side.',
  n:['The hypotenuse c is opposite the right angle. It is always the longest side.','Use it only in right-angled triangles.','Famous sets: 3, 4, 5 · 5, 12, 13 · 6, 8, 10 · 8, 15, 17.'],
  ex:['The short sides are 6 cm and 8 cm. Find the longest side.','c² = 6² + 8² = 36 + 64','c² = 100','<b>c = 10 cm</b>'],q:['x3a'],
  so:'Saddex-xagalka qumman, laba-jibbaar labada dhinac ee gaagaaban, isku dar, waxaad helaysaa laba-jibbaarka dhinaca dheer: a² + b² = c². Dhinaca ugu dheer wuxuu ka soo horjeedaa xagasha 90°.'},
 {t:'Finding a shorter side',b:{l:['h|Short side: subtract','y|a² = c² − b²','b|13² − 5² = 169 − 25','p|= 144 → a = 12']},sim:'To find a short side, subtract: long² − short².',
  n:['Write the long side squared first, then subtract.','Then take the square root at the end.'],
  ex:['A 13 m ladder leans on a wall, foot 5 m from the wall. How high does it reach?','The ladder is the hypotenuse: h² = 13² − 5²','h² = 169 − 25 = 144','<b>h = 12 m</b>'],q:['x3b'],
  so:'Si aad u hesho dhinac gaaban, kala jar: dhinaca dheer² − dhinaca gaaban². Ugu dambeyn qaado xididka laba-jibbaarka.'}
]});

/* ---------- maths_4 Plane shapes, solids, volume and surface area ---------- */
QQ('2008p2q13','The perimeter of an equilateral triangle is 24 cm. A square has the same side length as the triangle. What is the area of the square?',['32 cm²','64 cm²','48 cm²','16 cm²'],1,'Side = 24 ÷ 3 = 8 cm. Area of square = 8 × 8 = 64 cm².');
QQ('x4a','A parallelogram has base 25 cm and height 8 cm. Its area is:',['200 cm²','100 cm²','66 cm²','250 cm²'],0,'Area = base × height = 25 × 8 = 200 cm².');
QQ('x4b','The area of a circle of radius 7 cm (π = 22/7) is:',['44 cm²','154 cm²','49 cm²','308 cm²'],1,'A = πr² = 22/7 × 49 = 154 cm².');
QQ('x4c','A cuboid is 5 cm by 4 cm by 3 cm. Its volume is:',['12 cm³','60 cm³','47 cm³','94 cm³'],1,'V = l × w × h = 5 × 4 × 3 = 60 cm³.');
QQ('x4d','A cylinder has radius 7 cm and height 10 cm (π = 22/7). Its volume is:',['440 cm³','1540 cm³','220 cm³','154 cm³'],1,'V = πr²h = 22/7 × 49 × 10 = 1540 cm³.');
QQ('x4e','The total surface area of a cube of side 4 cm is:',['64 cm²','96 cm²','16 cm²','48 cm²'],1,'6 faces × 4 × 4 = 96 cm².');
TP('maths_4',{intro:'Perimeter and area of flat shapes, and volume and surface area of solids such as cuboids, prisms, cylinders, cones and spheres.',
kw:[['Area','The space inside a flat shape, in square units (cm²).','Bed (fidsanaan). Meesha ku jirta qaab siman, cm².','Bedka laba-jibbaarka 8 cm waa 64 cm².'],
 ['Perimeter','The distance all the way round a shape.','Wareeg. Masaafada qaabka oo dhan ku wareegsan.','Wareegga saddex-xagalka waa 24 cm.'],
 ['Volume','The space inside a solid, in cubic units (cm³).','Mug. Meesha ku jirta jir adag, cm³.','Mugga qasabka waa 60 cm³.'],
 ['Surface area','The total area of all the faces of a solid.','Bedka dusha. Wadarta bedka wejiyada jirka oo dhan.','Kuubka wuxuu leeyahay 6 weji.'],
 ['Radius','The distance from the centre of a circle to its edge.','Gacan (raadiyas). Masaafada xarunta ilaa cidhifka goobada.','r = 7 cm.'],
 ['Diameter','A line across a circle through the centre. d = 2r.','Dhexroor. d = 2r.','d = 14 cm.'],
 ['Cylinder','A solid with two equal circles at the ends, like a tin.','Dhululubo. Jir leh laba goobo oo siman, sida qasacad.','V = πr²h.'],
 ['Square','A shape with 4 equal sides and 4 right angles.','Laba-jibbaar (afar-gees siman).','Bedka = s².']],
s:[
 {t:'Perimeter',b:{l:['h|Perimeter = all round','y|rectangle: 2(l + w)','b|square: 4s','p|equilateral triangle: 3s']},sim:'Perimeter is the distance around the outside. Add all the sides.',
  n:['Perimeter is a length, so the unit is cm or m, not cm².','If an equilateral triangle has perimeter 24 cm, each side is 24 ÷ 3 = 8 cm.'],
  so:'Wareeggu waa masaafada dibadda ku wareegsan. Isku dar dhinacyada oo dhan. Halbeegga waa cm ama m.'},
 {t:'Area of rectangles, triangles and parallelograms',b:{l:['h|Area formulas','y|rectangle = l × w','b|triangle = ½ × b × h','p|parallelogram = b × h','g|trapezium = ½(a + b)h']},sim:'Area tells us how much flat space a shape covers. Learn the formula for each shape.',
  n:['The height must be perpendicular (at 90°) to the base.','Area units are squared: cm², m².','Trapezium: add the two parallel sides, multiply by the height, then halve.'],
  ex:['A parallelogram has base 25 cm and height 8 cm. Find its area.','Area = base × height','= 25 × 8','= <b>200 cm²</b>'],q:['x4a','2008p2q13'],
  so:'Bedku wuxuu sheegaa inta meel siman ee qaabku daboolo. Qaab kasta qaacidadiisa baro. Dhererka (height) waa inuu 90° la sameeyaa salka. Halbeegga bedka waa cm².'},
 {t:'Circles',b:{l:['h|Circle','y|C = 2πr = πd','b|A = πr²','p|π ≈ 3.14 or 22/7'],g:{t:'circle',ang:360,r:'r',th:'',arc:''}},sim:'For a circle, use the radius r. Circumference is the distance round. Area is the space inside.',
  n:['Diameter = 2 × radius.','If r = 7, use π = 22/7 to make the working easy.'],
  ex:['Find the area of a circle of radius 7 cm (π = 22/7).','A = πr²','= 22/7 × 7 × 7','= <b>154 cm²</b>'],q:['x4b'],
  so:'Goobada, isticmaal gacanta r. Wareegga goobada C = 2πr. Bedka goobada A = πr². Dhexroorku waa laba jeer gacanta.'},
 {t:'Volume of cuboids and prisms',b:{l:['h|Volume','y|cuboid = l × w × h','b|cube = s³','p|prism = cross-section area × length']},sim:'Volume is how much space is inside a solid. For a prism, area of the end × length.',
  n:['A prism has the same shape all along its length.','Volume units are cubed: cm³, m³. 1 litre = 1000 cm³.'],
  ex:['Find the volume of a cuboid 5 cm by 4 cm by 3 cm.','V = l × w × h','= 5 × 4 × 3','= <b>60 cm³</b>'],q:['x4c'],
  so:'Muggu waa inta meel ee ku jirta jirka. Qasabka (cuboid) mugga = dherer × ballac × joog. Prism-ka: bedka wejiga dhammaadka × dhererka. 1 litir = 1000 cm³.'},
 {t:'Cylinders, cones and spheres',b:{l:['h|Round solids','y|cylinder: V = πr²h','b|cone: V = ⅓πr²h','p|sphere: V = ⁴⁄₃πr³']},sim:'A cylinder is a circle prism. A cone is one third of a cylinder.',
  n:['Cylinder curved area = 2πrh.','Sphere surface area = 4πr².','The exam usually gives these formulas, but you must know which one to use.'],
  ex:['Find the volume of a cylinder, r = 7 cm, h = 10 cm (π = 22/7).','V = πr²h','= 22/7 × 49 × 10','= <b>1540 cm³</b>'],q:['x4d'],
  so:'Dhululubadu waa prism goobo ah: V = πr²h. Koonku waa saddex meelood hal meel dhululubada: V = ⅓πr²h. Kubbadda: V = ⁴⁄₃πr³.'},
 {t:'Surface area',b:{l:['h|Surface area','y|cube: 6s²','b|cuboid: 2(lw + lh + wh)','p|cylinder: 2πr² + 2πrh']},sim:'Surface area is the area of all the outside faces added together.',
  n:['Draw the net (the shape opened flat) to see every face.','A cube has 6 equal square faces.'],
  ex:['Find the total surface area of a cube of side 4 cm.','One face = 4 × 4 = 16 cm²','A cube has 6 faces','6 × 16 = <b>96 cm²</b>'],q:['x4e'],
  so:'Bedka dushu waa bedka wejiyada dibadda oo dhan oo la isku daray. Kuubku wuxuu leeyahay 6 weji oo siman.'}
]});

/* ---------- maths_5 Financial mathematics 1 ---------- */
QQ('2023p1q13','Ahmed bought $3200 for £2000. How many dollars can he buy for £8000?',['$3200','$8000','$4000','$12 800'],3,'£8000 is 4 times £2000, so he gets 4 × 3200 = $12 800.');
QQ('2023p1q15','The cost of a car is $3600. This includes a sales tax (VAT) of 20%. The cost of the car without VAT is:',['$2880','$3000','$3200','$4320'],1,'Price with VAT = 120% of the cost. Cost = 3600 ÷ 1.2 = $3000.');
QQ('2016p2q20','The simple interest on $80 000 at 15% for 3 years is:',['$12 000','$36 000','$24 000','$116 000'],1,'I = PRT/100 = 80 000 × 15 × 3 ÷ 100 = $36 000.');
QQ('x5a','An electronics store gives a discount of $35. This is 5% of the original price. What is the original price?',['$175','$700','$665','$735'],1,'5% = $35, so 1% = $7 and 100% = $700.');
QQ('x5b','A trader buys a phone for $200 and sells it for $250. The percentage profit is:',['20%','25%','50%','80%'],1,'Profit = $50. Profit % = 50 ÷ 200 × 100 = 25%.');
TP('maths_5',{intro:'Money in daily life: profit and loss, discount, VAT, simple interest and changing money from one currency to another.',
kw:[['Profit','Money gained when you sell for more than you paid.','Faa’iido. Lacagta aad hesho marka aad ka iibiso wax ka badan intii aad ku iibsatay.','Faa’iidada = 250 − 200 = $50.'],
 ['Loss','Money lost when you sell for less than you paid.','Khasaare.','Khasaaraha = qiimaha iibsiga − qiimaha iibka.'],
 ['Discount','Money taken off the price.','Qiimo-dhimis.','Qiimo-dhimis 5% ah.'],
 ['Interest','Extra money paid for borrowing or saving money.','Dulsaar (ribo). Lacag dheeraad ah oo lagu bixiyo amaah.','I = PRT/100.'],
 ['Principal','The money borrowed or saved at the start.','Lacagta asalka ah (raasamaalka).','P = $80 000.'],
 ['Rate','The percent per year.','Heerka (boqolleyda sannadkii).','R = 15%.'],
 ['Tax','Money paid to the government.','Canshuur.','VAT waa canshuur 20% ah.'],
 ['Exchange rate','How much one currency is worth in another currency.','Sarifka lacagta.','£1 = $1.60.']],
s:[
 {t:'Profit and loss',b:{l:['h|Profit and loss','y|profit = selling − cost','b|profit % = profit ÷ cost × 100','p|200 → 250: profit 25%']},sim:'If you sell for more than you paid, you make a profit. Always divide by the cost price for the percent.',
  n:['Cost price (C.P.) = what you paid. Selling price (S.P.) = what you get.','Loss = cost − selling. Loss % = loss ÷ cost × 100.'],
  ex:['A phone is bought for $200 and sold for $250. Find the percentage profit.','Profit = 250 − 200 = $50','Profit % = 50 ÷ 200 × 100','= <b>25%</b>'],q:['x5b'],
  so:'Haddii aad ka iibiso wax ka badan intii aad ku iibsatay, waxaad samaysay faa’iido. Boqolleyda faa’iidada, mar walba u qaybi qiimaha iibsiga (cost price).'},
 {t:'Discount and original price',b:{l:['h|Find the original','y|5% = $35','b|1% = $7','p|100% = $700']},sim:'If you know a percent of the price, find 1% first, then 100%.',
  n:['Sale price = original price − discount.','10% off means you pay 90% of the price: multiply by 0.9.'],
  ex:['A discount of $35 is 5% of the original price. Find the original price.','5% = $35','1% = 35 ÷ 5 = $7','100% = 7 × 100 = <b>$700</b>'],q:['x5a'],
  so:'Haddii aad taqaanno boqolley ka mid ah qiimaha, marka hore hel 1%, kadib 100%. Qiimo-dhimis 10% ah macnaheedu waa inaad bixinayso 90% qiimaha.'},
 {t:'VAT (sales tax)',b:{l:['h|Price with VAT 20%','y|price = 120% of cost','b|cost = price ÷ 1.2','p|3600 ÷ 1.2 = 3000']},sim:'VAT is added on top of the price. To remove 20% VAT, divide by 1.2, not take away 20%.',
  n:['Adding 20%: multiply by 1.2. Removing 20% that was added: divide by 1.2.','Common mistake: 20% of 3600 is 720, but 3600 − 720 = 2880 is WRONG.'],
  ex:['A car costs $3600 including 20% VAT. Find the cost without VAT.','$3600 is 120% of the cost','Cost = 3600 ÷ 1.2','= <b>$3000</b>'],q:['2023p1q15'],
  so:'VAT waa canshuur lagu daro qiimaha. Si aad u saarto VAT 20% ah, u qaybi 1.2; ha ka jarin 20%. Khalad caadi ah: 3600 − 720 = 2880 waa khalad.'},
 {t:'Simple interest',b:{l:['h|Simple interest','y|I = P × R × T ÷ 100','b|P = principal, R = rate %','p|T = time in years','g|Amount = P + I']},sim:'Interest is extra money for borrowing. Multiply the money, the rate and the years, then divide by 100.',
  n:['The amount to pay back = principal + interest.','Time must be in years: 6 months = 0.5 years.'],
  ex:['Find the simple interest on $80 000 at 15% for 3 years.','I = PRT ÷ 100','= 80 000 × 15 × 3 ÷ 100','= <b>$36 000</b>'],q:['2016p2q20'],
  so:'Dulsaarku waa lacag dheeraad ah oo amaahda lagu bixiyo. I = P × R × T ÷ 100. P waa lacagta asalka, R waa boqolleyda, T waa sannadaha. Wadarta = P + I.'},
 {t:'Currency exchange',b:{l:['h|Exchange','y|£2000 → $3200','b|£8000 = 4 × £2000','p|4 × $3200 = $12 800']},sim:'Use the same multiplier. If the pounds are 4 times more, the dollars are 4 times more.',
  n:['First find the rate for 1 unit: £1 = 3200 ÷ 2000 = $1.60.','Then multiply: £8000 × 1.6 = $12 800.'],
  ex:['$3200 costs £2000. How many dollars for £8000?','£1 = 3200 ÷ 2000 = $1.60','£8000 × 1.60','= <b>$12 800</b>'],q:['2023p1q13'],
  so:'Isticmaal isla tirada ku-dhufashada. Marka hore hel qiimaha hal halbeeg: £1 = $1.60. Kadib ku dhufo.'}
]});

/* ---------- maths_6 Statistics 1: data and averages ---------- */
QQ('2007p1q7','For the numbers 2, 3, 9, 4, 7, 2, 1, the sum of the median and the mode is:',['4','5','6','7'],1,'In order: 1, 2, 2, 3, 4, 7, 9. Median = 3, mode = 2. 3 + 2 = 5.');
QQ('2016p1q6','Given the data 1, 3, 2, 4, 8, 9, 2, the sum of the median and mode is:',['8','3','5','27'],2,'In order: 1, 2, 2, 3, 4, 8, 9. Median = 3, mode = 2. Sum = 5.');
QQ('2018p1q8','The mean of 2, 4, 6, 10, 8, 12, 14 is:',['7','8','9','6'],1,'Sum = 56. There are 7 numbers. 56 ÷ 7 = 8.');
QQ('2019p1q1','The median of 2, 2, 5, 1, 6, 7, 7 is:',['5','1','3','4'],0,'In order: 1, 2, 2, 5, 6, 7, 7. The middle (4th) number is 5.');
QQ('2019p1q30','The range of 12, 21, 6, 3, 29, 10, 17 is:',['17','12','26','29'],2,'Range = largest − smallest = 29 − 3 = 26.');
QQ('2023p1q8','The mode of 2, 13, 9, 8, 9, 13, 9 and 5 is:',['13','2','8','9'],3,'9 appears three times, more than any other number.');
QQ('2023p1q16','The range of these salaries is: $200, $150, $300, $120, $180, $420, $500',['$120','$180','$380','$300'],2,'500 − 120 = $380.');
QQ('2010p1q25','The average of six numbers is 4. If the average of two of those numbers is 2, what is the average of the other four numbers?',['5','6','7','8'],0,'Total of six = 24. Total of two = 4. Other four total 20, so their average = 5.');
QQ('2009p2q18','What is the median of 12, 23, 10, 8, 22, 14, 30, 18?',['15','16','8','22'],1,'In order: 8, 10, 12, 14, 18, 22, 23, 30. Middle two are 14 and 18: (14 + 18) ÷ 2 = 16.');
QQ('2017p1q12','The mode is:',['the middle value of the items','the item with the maximum frequency','the largest value of the items','the minimum value of the items'],1,'The mode is the value that appears most often (the highest frequency).');
QQ('2016p1q8','The mean height of four people is 1.4 m. A fifth person, 1.75 m high, joins the group. What is the mean height of the five people?',['1.57 m','1.47 m','1.45 m','1.40 m'],1,'Total of four = 4 × 1.4 = 5.6 m. New total = 5.6 + 1.75 = 7.35 m. Mean = 7.35 ÷ 5 = 1.47 m.');
TP('maths_6',{intro:'How to collect and show data, and how to find the mean, median, mode and range. These come in Paper 1 every year.',
kw:[['Mean','Add all the values and divide by how many there are.','Celcelis (dhexdhexaadka xisaabta). Isku dar dhammaan, kadib u qaybi tirada.','Celceliska 2, 4, 6 waa 4.'],
 ['Median','The middle value when the data is in order.','Dhexe. Qiimaha dhexe marka xogta la habeeyo.','Dhexaha 1, 2, 5 waa 2.'],
 ['Mode','The value that appears most often.','Badane. Qiimaha ugu badan ee soo noqnoqda.','Badanaha 2, 9, 9 waa 9.'],
 ['Range','Largest value minus smallest value.','Kala fogaansho. Ugu weyn − ugu yar.','29 − 3 = 26.'],
 ['Average','A middle or typical value, usually the mean.','Celcelis.','Celceliska lix tiro waa 4.'],
 ['Data','A set of numbers or facts collected.','Xog.','Xogta dhererka ardayda.'],
 ['Frequency','How many times something happens.','Soo-noqnoqosho. Inta jeer ee wax dhaco.','Inta jeer ee 9 soo baxday waa 3.'],
 ['Table','Rows and columns that show data.','Shax (jadwal).','Shaxda soo-noqnoqoshada.']],
s:[
 {t:'Types of data and charts',b:{l:[],g:{t:'bars',v:[4,7,5,2],lab:['A','B','C','D']}},sim:'Data is information we collect. We show it in tables and charts so it is easy to read.',
  n:['A frequency table shows how many times each value happens.','Bar charts, pie charts and pictograms show data as pictures.','Discrete data is counted (number of children). Continuous data is measured (height).'],
  so:'Xogtu waa macluumaad aan ururino. Waxaan ku muujinaa shax iyo jaantusyo si ay u fududaato in la akhriyo. Shaxda soo-noqnoqoshada waxay muujisaa inta jeer ee qiime kasta dhaco.'},
 {t:'The mean',b:{l:['h|Mean','y|mean = sum ÷ how many','b|2+4+6+10+8+12+14 = 56','p|56 ÷ 7 = 8']},sim:'Add all the numbers, then divide by how many numbers there are.',
  n:['If you know the mean, you can find the total: total = mean × number of values.','This total trick solves the harder questions (a new person joins, or a group is removed).'],
  ex:['Find the mean of 2, 4, 6, 10, 8, 12, 14.','Sum = 2 + 4 + 6 + 10 + 8 + 12 + 14 = 56','There are 7 numbers','Mean = 56 ÷ 7 = <b>8</b>'],q:['2018p1q8'],
  so:'Celceliska: isku dar tirooyinka oo dhan, kadib u qaybi inta tiro ee jirta. Haddii aad taqaanno celceliska, wadarta = celcelis × tirada qiimayaasha.'},
 {t:'Harder mean questions',b:{l:['h|Use totals','y|total = mean × n','b|6 × 4 = 24, 2 × 2 = 4','p|(24 − 4) ÷ 4 = 5']},sim:'Change the means into totals, then work with the totals.',
  n:['Step 1: find each total. Step 2: add or subtract the totals. Step 3: divide by the new number of values.'],
  ex:['The mean height of 4 people is 1.4 m. A person of 1.75 m joins. Find the new mean.','Total of four = 4 × 1.4 = 5.6 m','New total = 5.6 + 1.75 = 7.35 m','New mean = 7.35 ÷ 5 = <b>1.47 m</b>'],q:['2016p1q8','2010p1q25'],
  so:'Celcelisyada u beddel wadarro, kadib ku shaqee wadarrada. Tallaabada 1: hel wadar kasta. Tallaabada 2: isku dar ama kala jar. Tallaabada 3: u qaybi tirada cusub.'},
 {t:'The median',b:{l:['h|Median = middle','y|1, 2, 2, (5), 6, 7, 7','b|even number of values:','p|middle two ÷ 2']},sim:'Put the numbers in order first. The median is the one in the middle.',
  n:['With n values, the median is at position (n + 1) ÷ 2.','If there are two middle numbers, add them and divide by 2.'],
  ex:['Find the median of 12, 23, 10, 8, 22, 14, 30, 18.','In order: 8, 10, 12, 14, 18, 22, 23, 30','The two middle numbers are 14 and 18','(14 + 18) ÷ 2 = <b>16</b>'],q:['2019p1q1','2009p2q18'],
  so:'Marka hore tirooyinka habee. Dhexaha waa midka dhexda ku jira. Haddii ay jiraan laba tiro oo dhexe, isku dar oo u qaybi 2.'},
 {t:'The mode and the range',b:{l:['h|Mode and range','y|mode = most often','b|range = largest − smallest','p|29 − 3 = 26']},sim:'The mode is the most common value. The range shows how spread out the data is.',
  n:['There can be more than one mode, or no mode.','Exam favourite: "the sum of the median and the mode". Find each one, then add.'],
  ex:['For 2, 3, 9, 4, 7, 2, 1 find median + mode.','In order: 1, 2, 2, 3, 4, 7, 9','Median = 3 (4th value); mode = 2','3 + 2 = <b>5</b>'],q:['2007p1q7','2016p1q6','2023p1q8','2017p1q12','2019p1q30','2023p1q16'],
  so:'Badanuhu waa qiimaha ugu badan ee soo noqnoqda. Kala-fogaanshuhu waa ugu weyn laga jaray ugu yar; wuxuu muujiyaa sida xogtu u kala fidsan tahay.'}
]});

/* ---------- maths_7 Trigonometry: sine, cosine and solving triangles ---------- */
QQ('2018p1q29','Given sin θ = 5/13, find cos θ.',['6/13','7/13','1/13','12/13'],3,'Draw a right triangle: opposite 5, hypotenuse 13, so adjacent = √(169 − 25) = 12. cos θ = 12/13.');
QQ('2019p1q14','If cos B = 3/5, find sin B.',['1/5','3/4','1/4','4/5'],3,'Adjacent 3, hypotenuse 5, so opposite = 4. sin B = 4/5.');
QQ('2022p1q14','Given that sin A = 3/5 and A is an acute angle, calculate sec A.',['−3/4','4/5','5/3','5/4'],3,'Opposite 3, hypotenuse 5, adjacent 4. cos A = 4/5, so sec A = 1/cos A = 5/4.');
QQ('x7a','In a right-angled triangle, the hypotenuse is 20 cm and one angle is 30°. The side opposite 30° is:',['10 cm','17.3 cm','40 cm','11.5 cm'],0,'opp = hyp × sin 30° = 20 × 0.5 = 10 cm.');
QQ('x7b','A ladder makes an angle of 60° with the ground. Its foot is 3 m from the wall. The length of the ladder is:',['1.5 m','6 m','5.2 m','3.5 m'],1,'cos 60° = adj ÷ hyp → hyp = 3 ÷ 0.5 = 6 m.');
QQ('x7c','In triangle ABC, a = 8 cm, A = 30° and B = 45°. Find b (sin 45° = 0.707).',['11.3 cm','5.7 cm','16 cm','8 cm'],0,'b = a sin B ÷ sin A = 8 × 0.707 ÷ 0.5 = 11.3 cm.');
TP('maths_7',{intro:'Sine, cosine and tangent in right-angled triangles, finding sides and angles, and the sine and cosine rules for any triangle.',
kw:[['Sine (sin)','sin = opposite ÷ hypotenuse.','Saynis: ka soo horjeeda ÷ dhinaca ugu dheer.','sin θ = 5/13.'],
 ['Cosine (cos)','cos = adjacent ÷ hypotenuse.','Kosaynis: ku xiga ÷ dhinaca ugu dheer.','cos θ = 12/13.'],
 ['Tangent (tan)','tan = opposite ÷ adjacent.','Tanjent: ka soo horjeeda ÷ ku xiga.','tan θ = 5/12.'],
 ['Opposite','The side facing the angle.','Dhinaca ka soo horjeeda xagasha.','Dhinaca 5 wuxuu ka soo horjeedaa θ.'],
 ['Adjacent','The side next to the angle (not the hypotenuse).','Dhinaca ku xiga xagasha.','Dhinaca 12 waa ku xiga.'],
 ['Hypotenuse','The longest side, opposite the right angle.','Dhinaca ugu dheer.','13 waa hypotenuse.'],
 ['Acute angle','An angle less than 90°.','Xagal ka yar 90°.','A waa xagal ka yar 90°.'],
 ['Elevation','The angle looking up from the horizontal.','Xagasha kor u eegista.','Xagasha kor u eegista dhismaha.']],
s:[
 {t:'Naming the sides',b:{l:['h|Name the sides from θ','b|adjacent: next to θ','p|opposite: facing θ','g|hypotenuse: longest'],g:{t:'tri',a:'opposite',b:'adjacent',c:'hypotenuse',ang:'θ'}},sim:'Stand at the angle θ. The side you face is "opposite". The side next to you is "adjacent". The longest side is the "hypotenuse".',
  n:['The hypotenuse is always opposite the right angle.','Opposite and adjacent change when you use the other angle.'],
  so:'Is dhig xagasha θ. Dhinaca aad wajahayso waa "opposite" (ka soo horjeeda). Dhinaca kugu xiga waa "adjacent". Dhinaca ugu dheer waa "hypotenuse".'},
 {t:'SOH CAH TOA',b:{l:['h|SOH CAH TOA','y|sin θ = opp / hyp','b|cos θ = adj / hyp','p|tan θ = opp / adj']},sim:'Remember the word SOH-CAH-TOA to choose sin, cos or tan.',
  n:['SOH: Sin = Opposite ÷ Hypotenuse.','CAH: Cos = Adjacent ÷ Hypotenuse.','TOA: Tan = Opposite ÷ Adjacent.'],
  ex:['Hypotenuse 20 cm, angle 30°. Find the side opposite 30°.','We have hyp, we want opp → SOH','opp = 20 × sin 30° = 20 × 0.5','= <b>10 cm</b>'],q:['x7a'],
  so:'Xasuuso erayga SOH-CAH-TOA si aad u doorato sin, cos ama tan. Sin = ka soo horjeeda ÷ ugu dheer. Cos = ku xiga ÷ ugu dheer. Tan = ka soo horjeeda ÷ ku xiga.'},
 {t:'From one ratio to another',b:{l:['h|sin θ = 5/13','y|opp = 5, hyp = 13','b|adj = √(13² − 5²) = 12','p|cos θ = 12/13 &nbsp; tan θ = 5/12'],g:{t:'tri',a:'5',b:'12',c:'13',ang:'θ'}},sim:'Draw the triangle, use Pythagoras to find the missing side, then read the ratio you want.',
  n:['This is the most common trig question in Paper 1.','sec = 1/cos, cosec = 1/sin, cot = 1/tan.'],
  ex:['Given sin θ = 5/13, find cos θ.','opp = 5, hyp = 13','adj = √(169 − 25) = √144 = 12','cos θ = adj ÷ hyp = <b>12/13</b>'],q:['2018p1q29','2019p1q14','2022p1q14'],
  so:'Sawir saddex-xagalka, isticmaal Pythagoras si aad u hesho dhinaca maqan, kadib akhri saamiga aad rabto. Sec = 1/cos.'},
 {t:'Finding a side',b:{l:['h|Find a side','y|cos 60° = adj / hyp','b|0.5 = 3 / hyp','p|hyp = 3 ÷ 0.5 = 6 m']},sim:'Write the ratio, put in what you know, then solve.',
  n:['If the unknown is on top, multiply. If the unknown is at the bottom, divide.','Special values: sin 30° = 0.5, cos 60° = 0.5, tan 45° = 1.'],
  ex:['A ladder makes 60° with the ground. Its foot is 3 m from the wall. Find its length.','adj = 3, want hyp → CAH','cos 60° = 3 ÷ hyp','hyp = 3 ÷ 0.5 = <b>6 m</b>'],q:['x7b'],
  so:'Qor saamiga, geli waxa aad taqaanno, kadib xalli. Haddii aan la aqoon ay kor ku jirto, ku dhufo. Haddii ay hoos ku jirto, qaybi.'},
 {t:'Finding an angle',b:{l:['h|Find an angle','y|tan θ = 4 / 4 = 1','b|θ = tan⁻¹(1)','p|θ = 45°']},sim:'Work out the ratio as a number, then use sin⁻¹, cos⁻¹ or tan⁻¹ on the calculator.',
  n:['sin⁻¹ is "shift sin" on the calculator.','sin 30° = ½, cos 30° = √3/2, sin 45° = cos 45° = √2/2.'],
  so:'Xisaabi saamiga sida tiro, kadib xisaabiyaha ku isticmaal sin⁻¹, cos⁻¹ ama tan⁻¹ si aad u hesho xagasha.'},
 {t:'Sine rule and cosine rule',b:{l:['h|Any triangle','y|a/sin A = b/sin B = c/sin C','b|a² = b² + c² − 2bc cos A','p|Area = ½ ab sin C']},sim:'For triangles without a right angle, use the sine rule or the cosine rule.',
  n:['Sine rule: use when you know a side and its opposite angle.','Cosine rule: use when you know two sides and the angle between them, or all three sides.'],
  ex:['a = 8 cm, A = 30°, B = 45°. Find b.','Sine rule: b/sin 45° = 8/sin 30°','b = 8 × 0.707 ÷ 0.5','<b>b ≈ 11.3 cm</b>'],q:['x7c'],
  so:'Saddex-xagallada aan lahayn xagal qumman, isticmaal sharciga sine ama sharciga cosine. Sharciga sine: marka aad taqaanno dhinac iyo xagashiisa ka soo horjeedda. Sharciga cosine: laba dhinac iyo xagasha u dhexaysa.'}
]});

/* ---------- maths_8 Geometry: similarity, circles and constructions ---------- */
QQ('2023p1q17','AB is a diameter of a circle and C is a point on the circle. Angle ACB is:',['90°','60°','180°','360°'],0,'The angle in a semicircle is always 90°.');
QQ('2010p1q18','The diagram shows the construction of the perpendicular bisector of AB, cutting AB at C. Which statement is NOT true?',['AC = CB','AC = 2AB','The bisector makes 90° with AB','AC + CB = AB'],1,'C is the midpoint, so AC = CB = ½AB. "AC = 2AB" is false.');
QQ('x8a','Two similar triangles have corresponding sides 4 cm and 10 cm. A side of 6 cm in the small triangle matches which length in the big one?',['12 cm','15 cm','24 cm','2.4 cm'],1,'Scale factor = 10 ÷ 4 = 2.5. 6 × 2.5 = 15 cm.');
QQ('x8b','The angle at the centre of a circle is 110°. The angle at the circumference standing on the same arc is:',['55°','110°','220°','70°'],0,'Angle at the centre is twice the angle at the circumference: 110 ÷ 2 = 55°.');
QQ('x8c','ABCD is a cyclic quadrilateral. Angle A = 75°. Angle C is:',['75°','105°','15°','285°'],1,'Opposite angles of a cyclic quadrilateral add to 180°: 180 − 75 = 105°.');
TP('maths_8',{intro:'Similar shapes and scale factors, the circle theorems, and constructions with a ruler and compasses.',
kw:[['Similar','Same shape but a different size. Angles are equal, sides are in the same ratio.','Isku-eg. Qaab isku mid ah laakiin cabbir kala duwan.','Laba saddex-xagal oo isku eg.'],
 ['Scale factor','The number you multiply lengths by to enlarge.','Tirada weyneynta (scale factor).','Tirada weyneynta = 2.5.'],
 ['Circle','A round shape; every point is the same distance from the centre.','Goobo.','Xarunta goobada.'],
 ['Diameter','A line across the circle through the centre.','Dhexroor.','AB waa dhexroor.'],
 ['Chord','A straight line joining two points on a circle.','Xadhig. Xariiq toosan oo isku xidha laba dhibic oo goobada ku yaal.','Xadhigga PQ.'],
 ['Tangent','A line that touches a circle at one point.','Taabane. Xariiq goobada ku taabata hal dhibic.','Taabanuhu wuxuu 90° la sameeyaa gacanta.'],
 ['Bisector','A line that cuts something into two equal parts.','Kala-bar. Xariiq u qaybisa laba qaybood oo siman.','Kala-barka qumman ee AB.'],
 ['Construct','Draw accurately with a ruler and compasses.','Dhis (sawir sax ah adigoo isticmaalaya mastarad iyo kombaas).','Dhis xagal 60°.']],
s:[
 {t:'Similar shapes',b:{l:['h|Similar triangles','y|equal angles','b|sides in the same ratio','p|k = big ÷ small'],g:{t:'svg',s:'<path d="M15,150 L85,150 L40,95 Z" stroke="#ffe27a" stroke-width="2.4" fill="none"/><path d="M110,150 L225,150 L150,60 Z" stroke="#9fd8ff" stroke-width="2.4" fill="none"/><text x="50" y="168" fill="#ffe27a" font-size="13" font-family="Kalam">4</text><text x="165" y="168" fill="#9fd8ff" font-size="13" font-family="Kalam">10</text><text x="120" y="40" fill="#ff9fc4" font-size="14" font-family="Kalam">k = 10 ÷ 4 = 2.5</text>'}},sim:'Similar shapes are enlargements of each other. Find the scale factor, then multiply.',
  n:['Scale factor k = big side ÷ matching small side.','Areas grow by k². Volumes grow by k³.'],
  ex:['Similar triangles have matching sides 4 cm and 10 cm. Find the side that matches 6 cm.','k = 10 ÷ 4 = 2.5','6 × 2.5','= <b>15 cm</b>'],q:['x8a'],
  so:'Qaababka isku ega waa weyneyn midba midka kale. Hel tirada weyneynta (k = dhinaca weyn ÷ dhinaca yar), kadib ku dhufo. Bedku wuxuu ku koraa k², muggana k³.'},
 {t:'Parts of a circle',b:{l:['h|Circle words','y|radius, diameter','b|chord, arc, sector','p|tangent ⟂ radius'],g:{t:'circle',ang:80,r:'radius',th:'',arc:'arc'}},sim:'Learn the names of the parts of a circle. Exam questions use these words.',
  n:['A chord joins two points on the circle. The diameter is the longest chord.','A tangent touches the circle at one point and makes 90° with the radius.'],
  so:'Baro magacyada qaybaha goobada. Xadhiggu wuxuu isku xidhaa laba dhibic oo goobada ah. Dhexroorku waa xadhigga ugu dheer. Taabanuhu wuxuu 90° la sameeyaa gacanta.'},
 {t:'Circle theorems 1',b:{l:['h|Circle theorems','y|angle in a semicircle = 90°','b|centre angle = 2 × edge angle','p|angles in the same segment are equal']},sim:'If AB is a diameter, any angle ACB at the edge is 90°.',
  n:['The angle at the centre is twice the angle at the circumference on the same arc.','Angles on the same arc (same segment) are equal.'],
  ex:['The angle at the centre is 110°. Find the angle at the circumference on the same arc.','Centre angle = 2 × circumference angle','110 = 2x','<b>x = 55°</b>'],q:['2023p1q17','x8b'],
  so:'Haddii AB uu yahay dhexroor, xagal kasta oo ACB ah oo cidhifka ku yaal waa 90°. Xagasha xarunta waa laba jeer xagasha cidhifka ee isla qaansada.'},
 {t:'Circle theorems 2',b:{l:['h|More theorems','y|cyclic quad: opposite angles = 180°','b|two tangents from a point are equal','p|tangent ⟂ radius']},sim:'In a four-sided shape inside a circle, opposite angles add up to 180°.',
  n:['A cyclic quadrilateral has all four corners on the circle.','Alternate segment: the angle between a tangent and a chord equals the angle in the other segment.'],
  ex:['ABCD is a cyclic quadrilateral with angle A = 75°. Find angle C.','A and C are opposite','A + C = 180°','C = 180 − 75 = <b>105°</b>'],q:['x8c'],
  so:'Afar-geesle goobo gudaheed ku jira, xaglaha ka soo horjeeda waxay isu geynayaan 180°. Laba taabane oo hal dhibic ka yimid way siman yihiin.'},
 {t:'Constructions',b:{l:['h|Ruler and compasses','y|perpendicular bisector of AB','b|bisect an angle','p|construct 60° and 90°']},sim:'Use compasses to draw arcs. Keep the compasses the same width for both arcs.',
  n:['Perpendicular bisector: arcs from A and B meet above and below; join them. It cuts AB in half at 90°.','So if C is on AB, AC = CB = ½AB.','60° comes from an equilateral triangle. Bisect 60° to get 30°; bisect 90° to get 45°.'],
  q:['2010p1q18'],
  so:'Kombaaska ku sawir qaansooyin. Kala-barka qumman ee AB wuxuu AB u qaybiyaa laba qaybood oo siman, 90°. Haddaba AC = CB = ½AB. 60° waxay ka timaaddaa saddex-xagal siman.'}
]});
