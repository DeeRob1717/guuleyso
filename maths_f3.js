/* ================= MATHS FORM 3 ================= */

/* ---------- maths_20 Limits of accuracy, ratio and rates ---------- */
QQ('2018p1q28','The height of a tree is 170 m to the nearest metre. The lower and upper bounds of its height are:',['169 and 171','169.5 and 170.5','160 and 170','165 and 175'],1,'Half of 1 m is 0.5 m. Lower = 170 − 0.5 = 169.5, upper = 170 + 0.5 = 170.5.');
QQ('2018p1q13','y is directly proportional to x. If x = 3 when y = 12, then the constant of proportionality is:',['3','4','6','12'],1,'y = kx → 12 = 3k → k = 4.');
QQ('2022p1q17','If 8 people can clean the school in 6 hours, how many people are needed to clean the school in 4 hours?',['5','3','12','8'],2,'Work = 8 × 6 = 48 person-hours. 48 ÷ 4 = 12 people.');
QQ('2010p1q22','If 5 people equally share the total cost of a rental car, each person pays $360. If 9 people equally share the same total cost, how much will each person pay?',['$200','$180','$648','$40'],0,'Total = 5 × 360 = $1800. 1800 ÷ 9 = $200.');
QQ('2019p2q3','If 6 tickets for a play cost 48 000, calculate the cost of 15 tickets.',['9600','408 000','120 000','816 000'],2,'One ticket = 48 000 ÷ 6 = 8000. 15 × 8000 = 120 000.');
QQ('x20a','A car travels 150 km in 2.5 hours. Its average speed is:',['60 km/h','375 km/h','37.5 km/h','65 km/h'],0,'Speed = distance ÷ time = 150 ÷ 2.5 = 60 km/h.');
TP('maths_20',{intro:'Upper and lower bounds, direct and inverse proportion, and rates such as speed, density and unit cost.',
kw:[['Bound','The smallest or largest value a rounded number could be.','Xad. Qiimaha ugu yar ama ugu weyn ee tiro la soo koobay noqon karto.','Xadka hoose waa 169.5.'],
 ['Nearest','Rounded to the closest unit.','Ugu dhow.','Mitirka ugu dhow.'],
 ['Proportional','Changing at the same rate (y = kx).','Saami-siman. y = kx.','y wuxuu saami-siman la yahay x.'],
 ['Constant','A number that does not change (k).','Joogto (k).','k = 4.'],
 ['Inverse proportion','When one goes up, the other goes down (y = k/x).','Saami-rogan. Mid kor u kaco, kan kalena hoos u dhaco.','Dad badan, saacado yar.'],
 ['Rate','How much of one thing per one unit of another.','Heer.','60 km saacaddii.'],
 ['Speed','Distance ÷ time.','Xawaare: masaafo ÷ waqti.','60 km/h.'],
 ['Share','Divide between people.','Qaybso.','9 qof ayaa qaybsanaya.']],
s:[
 {t:'Upper and lower bounds',b:{l:['h|Bounds','y|170 m to the nearest metre','b|half of 1 m = 0.5 m','p|169.5 ≤ h < 170.5']},sim:'A rounded number could really be a little smaller or a little bigger. Add and take away half of the rounding unit.',
  n:['To the nearest 10 → ± 5. To the nearest 0.1 → ± 0.05.','For the biggest sum, add the upper bounds. For the biggest difference, take the upper minus the lower bound.'],
  ex:['A tree is 170 m to the nearest metre. Find the bounds.','The unit is 1 m; half is 0.5 m','Lower = 170 − 0.5 = 169.5','Upper = 170 + 0.5 = <b>170.5</b>'],q:['2018p1q28'],
  so:'Tiro la soo koobay runtii way ka yaraan kartaa ama way ka badnaan kartaa wax yar. Ku dar oo ka jar kala badh halbeegga soo koobidda. 170 m: xadka hoose 169.5, xadka sare 170.5.'},
 {t:'Direct proportion',b:{l:['h|y ∝ x','y|y = kx','b|12 = k × 3','p|k = 4 → y = 4x'],g:{t:'plot',xr:[0,4],yr:[0,16],ticks:false,fn:[['4*x','y','y = 4x']],pts:[[3,12,'(3, 12)']]}},sim:'If x doubles, y doubles. Use y = kx and find k first.',
  ex:['y ∝ x and y = 12 when x = 3. Find k.','y = kx','12 = 3k','<b>k = 4</b>'],q:['2018p1q13','2019p2q3'],
  so:'Haddii x labanlaabmo, y-na wuu labanlaabmaa. Isticmaal y = kx oo marka hore hel k.'},
 {t:'Inverse proportion',b:{l:['h|y ∝ 1/x','y|people × hours = same','b|8 × 6 = 48','p|48 ÷ 4 = 12 people']},sim:'More workers need less time. Multiply to get the total work, then divide.',
  n:['Inverse proportion: y = k/x, so xy = k (a constant).','Sharing a cost is inverse: more people → each pays less.'],
  ex:['8 people clean the school in 6 hours. How many people for 4 hours?','Total work = 8 × 6 = 48 person-hours','People = 48 ÷ 4','= <b>12 people</b>'],q:['2022p1q17','2010p1q22'],
  so:'Shaqaale badan waqti yar ayay u baahdaan. Isku dhufo si aad u hesho shaqada guud, kadib qaybi. xy = k (joogto).'},
 {t:'Rates and speed',b:{l:['h|Speed, distance, time','y|S = D ÷ T','b|D = S × T','p|T = D ÷ S']},sim:'Speed tells how far you go in one hour.',
  n:['Change minutes to hours: 30 min = 0.5 h.','Density = mass ÷ volume. Unit price = cost ÷ number of items.'],
  ex:['A car travels 150 km in 2.5 hours. Find its speed.','S = D ÷ T','= 150 ÷ 2.5','= <b>60 km/h</b>'],q:['x20a'],
  so:'Xawaaruhu wuxuu sheegaa inta aad socoto hal saac. S = D ÷ T. Daqiiqadaha u beddel saacado: 30 daqiiqo = 0.5 saac.'}
]});

/* ---------- maths_21 Functions and graphs of functions ---------- */
QQ('2018p1q2','If f(x) = 2x + 5, then f(3) is equal to:',['7','9','11','6'],2,'f(3) = 2(3) + 5 = 11.');
QQ('2010p1q28','If f(x) = 3x + 2, then f(3) is:',['11','9','12','8'],0,'f(3) = 3(3) + 2 = 11.');
QQ('2016p1q26','Given f(x) = 7x + 12, find f(−3).',['33','12','−9','21'],2,'f(−3) = 7(−3) + 12 = −21 + 12 = −9.');
QQ('2023p1q14','If f(x) = 2x + 3, then f(−3) is:',['−3','−6','3','−12'],0,'f(−3) = 2(−3) + 3 = −6 + 3 = −3.');
QQ('2018p1q6','The inverse of f(x) = 3x + 2 is:',['(x − 2)/3','(x + 2)/3','3x − 2','(2 − x)/3'],0,'y = 3x + 2 → x = (y − 2)/3, so f⁻¹(x) = (x − 2)/3.');
QQ('2008p2q15','The graph of y = x² − 2x − 1 crosses the x-axis at about:',['x = −0.414 and x = 2.414','x = 1 and x = −1','x = 0.414 and x = −2.414','x = 2 and x = −1'],0,'x = [2 ± √(4 + 4)]/2 = 1 ± √2 ≈ 2.414 and −0.414.');
QQ('x21a','If f(x) = 2x and g(x) = x + 3, then fg(2) is:',['10','7','5','12'],0,'g(2) = 5, then f(5) = 10.');
TP('maths_21',{intro:'Function notation, finding f(a), composite and inverse functions, and drawing and reading graphs of lines, quadratics and other curves.',
kw:[['Function','A rule that turns each input into one output.','Shaqo (function). Xeer u beddela gelin kasta hal soo-saar.','f(x) = 2x + 5.'],
 ['Inverse','The function that undoes another (f⁻¹).','Rogaal (f⁻¹).','f⁻¹(x) = (x − 2)/3.'],
 ['Domain','The set of input values.','Goobta gelinta (domain).','x waa tiro dhab ah.'],
 ['Range','The set of output values.','Goobta soo-saarka (range).','y ≥ 0.'],
 ['Graph','A picture of a function on axes.','Garaaf.','Garaafka y = x².'],
 ['Curve','A line that bends.','Qalooc.','Qalooca parabola.'],
 ['Composite function','One function after another, like fg(x).','Shaqo isku dhafan.','fg(2) = f(g(2)).'],
 ['Evaluate','Put in the number and work it out.','Xisaabi.','Xisaabi f(3).']],
s:[
 {t:'Function notation',b:{l:['h|f(x) = 2x + 5','y|f(3) = 2(3) + 5 = 11','b|f(−3) = 2(−3) + 5 = −1','p|replace x with the number']},sim:'f(3) means "put 3 in place of x".',
  n:['Use brackets for negative numbers: 7(−3) = −21.','f(x) = 0 means "find x that gives 0".'],
  ex:['Given f(x) = 7x + 12, find f(−3).','Replace x with −3','7(−3) + 12 = −21 + 12','<b>f(−3) = −9</b>'],q:['2018p1q2','2010p1q28','2016p1q26','2023p1q14'],
  so:'f(3) macnaheedu waa "3 geli meesha x". Tirooyinka taban qaansooyin ku qor.'},
 {t:'Composite functions',b:{l:['h|fg(x) = f(g(x))','y|g(2) = 2 + 3 = 5','b|f(5) = 2 × 5 = 10','p|work from the inside out']},sim:'For fg(x), do g first, then put the answer into f.',
  ex:['f(x) = 2x, g(x) = x + 3. Find fg(2).','First g(2) = 2 + 3 = 5','Then f(5) = 2 × 5','<b>fg(2) = 10</b>'],q:['x21a'],
  so:'fg(x), marka hore samee g, kadib jawaabta geli f. Ka shaqee gudaha ilaa dibadda.'},
 {t:'Inverse functions',b:{l:['h|Find f⁻¹','y|y = 3x + 2','b|x = (y − 2)/3','p|f⁻¹(x) = (x − 2)/3']},sim:'Write y = f(x), make x the subject, then swap the letters.',
  n:['The inverse undoes the function: f⁻¹(f(x)) = x.','The graph of f⁻¹ is the reflection of f in the line y = x.'],
  ex:['Find the inverse of f(x) = 3x + 2.','y = 3x + 2 → y − 2 = 3x','x = (y − 2)/3','<b>f⁻¹(x) = (x − 2)/3</b>'],q:['2018p1q6'],
  so:'Qor y = f(x), x ka dhig mawduuca, kadibna xarfaha is weydaarsii. Rogaalku wuxuu burinayaa shaqada.'},
 {t:'Graphs of quadratics',b:{l:['h|y = x² − 2x − 1','y|roots: x = 1 ± √2','b|≈ 2.414 and −0.414','p|turning point (1, −2)'],g:{t:'plot',xr:[-2,4],yr:[-3,5],fn:[['x*x-2*x-1','y']],pts:[[2.414,0,'2.41'],[-0.414,0,'−0.41'],[1,-2,'(1, −2)','b']]}},sim:'A quadratic graph is a U-shaped curve (parabola). It crosses the x-axis at the roots.',
  n:['If the number in front of x² is negative, the curve is upside down (∩).','The line of symmetry is x = −b/2a.'],
  ex:['Where does y = x² − 2x − 1 cross the x-axis?','Solve x² − 2x − 1 = 0 with the formula','x = [2 ± √8]/2 = 1 ± √2','<b>x ≈ 2.414 and x ≈ −0.414</b>'],q:['2008p2q15'],
  so:'Garaafka quadratic-gu waa qalooc U u eg (parabola). Wuxuu dhidibka x ka gooyaa xididdada. Haddii tirada x² hortiisa ku jirta ay taban tahay, qaloocu wuu foorara (∩).'},
 {t:'Other graphs',b:{l:[],g:{t:'plot',xr:[-3,3],yr:[-4,8],fn:[['x*x*x','y','y = x³'],['1/x','b'],['Math.pow(2,x)','p']]}},sim:'Learn the shapes: cubic (S-shape), reciprocal 1/x (two parts), and exponential 2ˣ (grows fast).',
  n:['y = x³ goes through the origin and climbs steeply.','y = 1/x never touches the axes.','y = 2ˣ always stays above the x-axis and passes through (0, 1).'],
  so:'Baro qaababka: cubic (qaab S), reciprocal 1/x (laba qaybood), iyo exponential 2ˣ (si dhakhso ah u kora). y = 2ˣ wuxuu mar walba ka sarreeyaa dhidibka x oo wuxuu maraa (0, 1).'}
]});

/* ---------- maths_22 Linear programming ---------- */
QQ('x22a','Which point satisfies x ≥ 0, y ≥ 0, x + y ≤ 6 and y ≤ 2x?',['(2, 3)','(1, 5)','(5, 3)','(0, 4)'],0,'(2, 3): 2 + 3 = 5 ≤ 6 ✓ and 3 ≤ 4 ✓.');
QQ('x22b','The objective P = 3x + 2y is tested at the corners (0, 0), (2, 4) and (6, 0). The maximum value of P is:',['18','14','0','12'],0,'P(0,0) = 0, P(2,4) = 14, P(6,0) = 18. The maximum is 18.');
QQ('x22c','The region below the line y = 2x + 1 is described by:',['y < 2x + 1','y > 2x + 1','y = 2x + 1','x < 2y + 1'],0,'Below the line means smaller y values: y < 2x + 1.');
TP('maths_22',{intro:'Writing inequalities from words, shading regions on a graph, and finding the best (maximum or minimum) answer at the corners.',
kw:[['Inequality','A statement with <, >, ≤ or ≥.','Sinnaan la’aan.','x + y ≤ 6.'],
 ['Region','An area of the graph that satisfies the inequalities.','Gobol (aagga garaafka).','Gobolka la hadhaysiiyey.'],
 ['Shade','Colour an area of the graph.','Hadhaysii.','Hadhaysii gobolka aan loo baahnayn.'],
 ['Maximum','The biggest value.','Ugu badnaan.','Faa’iidada ugu badan.'],
 ['Minimum','The smallest value.','Ugu yaraan.','Kharashka ugu yar.'],
 ['Objective function','The formula you want to make biggest or smallest.','Shaqada ujeedada.','P = 3x + 2y.'],
 ['Constraint','A limit written as an inequality.','Xaddidaad.','x ≥ 0.'],
 ['Vertex','A corner of the region.','Gees (gees-goob).','(2, 4).']],
s:[
 {t:'Inequalities on a graph',b:{l:['h|Draw the line, then shade','y|≤ or ≥ → solid line','b|< or > → dashed line','p|test the point (0, 0)'],g:{t:'plot',xr:[-1,4],yr:[-1,7],fn:[['2*x+1','y','y = 2x + 1']],region:[[-1,-1],[-1,-1],[2.9,6.8],[4,6.8],[4,-1]]}},sim:'Draw the boundary line. Then decide which side is true by testing a point.',
  n:['Put (0, 0) into the inequality. If it is true, the side with (0, 0) is the wanted side.','"Below the line" means y < … and "above the line" means y > ….'],
  q:['x22c'],
  so:'Sawir xariiqda xadka. Kadib go’aami dhinaca saxda ah adigoo tijaabinaya dhibic. Geli (0, 0); haddii ay run tahay, dhinaca (0, 0) ku jiraa waa kan la rabo.'},
 {t:'Writing constraints from words',b:{l:['h|Words → inequalities','y|"at least 5" → ≥ 5','b|"at most 20" → ≤ 20','p|"not more than 6 in total" → x + y ≤ 6']},sim:'Change each sentence in the question into an inequality.',
  n:['Numbers of things cannot be negative: x ≥ 0, y ≥ 0.','Money or space limits: cost of x + cost of y ≤ budget.'],
  so:'Weedh kasta oo su’aasha ku jirta u beddel sinnaan la’aan. "Ugu yaraan 5" → ≥ 5. "Ugu badnaan 20" → ≤ 20. Tirada walxaha ma noqon karto taban.'},
 {t:'The feasible region',b:{l:['h|Feasible region','y|x ≥ 0, y ≥ 0','b|x + y ≤ 6','p|y ≤ 2x'],g:{t:'plot',xr:[-1,7],yr:[-1,7],fn:[['6-x','y'],['2*x','b']],region:[[0,0],[2,4],[6,0]],pts:[[2,4,'(2, 4)'],[6,0,'(6, 0)']]}},sim:'The region where ALL the inequalities are true at the same time is the feasible region.',
  ex:['Does (2, 3) satisfy x + y ≤ 6 and y ≤ 2x?','x + y = 5, and 5 ≤ 6 ✓','y = 3 and 2x = 4, and 3 ≤ 4 ✓','<b>Yes, (2, 3) is in the region</b>'],q:['x22a'],
  so:'Gobolka ay dhammaan sinnaan la’aanuhu hal mar run ka yihiin waa gobolka suurtagalka ah (feasible region).'},
 {t:'Finding the best answer',b:{l:['h|Test the corners','y|P = 3x + 2y','b|(0,0): 0 &nbsp; (2,4): 14','p|(6,0): 18 ← maximum']},sim:'The best answer is always at a corner of the region. Test every corner.',
  ex:['Maximise P = 3x + 2y with corners (0, 0), (2, 4), (6, 0).','P(0, 0) = 0; P(2, 4) = 6 + 8 = 14','P(6, 0) = 18 + 0 = 18','Maximum <b>P = 18 at (6, 0)</b>'],q:['x22b'],
  so:'Jawaabta ugu fiican mar walba waxay ku taal gees ka mid ah gobolka. Tijaabi gees kasta oo geli shaqada ujeedada.'}
]});

/* ---------- maths_23 Statistics 2 and probability ---------- */
QQ('2022p1q12','Compute the interquartile range for the data set 6, 12, 13, 9, 3, 10 and 4.',['6','4','8','16'],2,'In order: 3, 4, 6, 9, 10, 12, 13. Q1 = 4, Q3 = 12. IQR = 12 − 4 = 8.');
QQ('2018p1q12','The interquartile range for 8, 11, 13, 15, 18, 26, 29, 31, 33, 36 is:',['22','18','2','3'],1,'Lower half 8, 11, 13, 15, 18 → Q1 = 13. Upper half 26, 29, 31, 33, 36 → Q3 = 31. IQR = 18.');
QQ('2010p1q23','In a class of 20 girls and 15 boys, a monitor is chosen at random. The probability that it will be a girl is:',['4/7','3/7','20/15','1/20'],0,'P(girl) = 20/35 = 4/7.');
QQ('2016p1q28','A six-sided die is rolled. Find the probability of getting a 2.',['1/6','1/3','1/2','0'],0,'One "2" out of 6 equally likely outcomes: 1/6.');
QQ('2018p1q17','A number is chosen at random from 1 to 14. What is the probability that it is odd?',['3/7','6/13','1/2','1/3'],2,'There are 7 odd numbers out of 14: 7/14 = 1/2.');
QQ('2019p1q26','A box contains 7 white balls and 6 red balls. What is the probability of getting a white ball?',['1/13','6/13','7/13','1/2'],2,'7 white out of 13 balls: 7/13.');
QQ('2019p1q29','When a die is rolled, the probability of getting an odd number is:',['4/6','1/6','2/3','1/2'],3,'Odd numbers 1, 3, 5: 3/6 = 1/2.');
QQ('2022p1q7','An ordinary die is thrown once. What is the probability of getting an even number?',['1/6','1/2','2/3','1/3'],1,'Even numbers 2, 4, 6: 3/6 = 1/2.');
QQ('2023p1q7','An ordinary die is thrown once. The probability of getting a prime number is:',['1/3','1/2','2/3','1/6'],1,'Primes on a die: 2, 3, 5. 3/6 = 1/2.');
QQ('2019p2q6','A ticket is randomly selected from a basket containing 4 green, 6 yellow and 5 blue tickets. The probability of getting a green ticket is:',['4/15','2/5','1/3','4/11'],0,'Total = 15 tickets. P(green) = 4/15.');
QQ('2019p2q15','Records show that 60 out of 3600 bulbs produced are defective. The probability of a newly produced bulb being defective is:',['1/60','1/6','1/36','60/36'],0,'60/3600 = 1/60.');
TP('maths_23',{intro:'Grouped data, cumulative frequency, quartiles and the interquartile range, and the rules of probability.',
kw:[['Probability','How likely something is, from 0 (impossible) to 1 (certain).','Suurtagalnimo (fursad). Laga bilaabo 0 ilaa 1.','P(lambar dhab ah) = 1/2.'],
 ['Random','Chosen by chance, each one equally likely.','Si aan kala dooro lahayn.','Si aan kala dooro lahayn loo doortay.'],
 ['Outcome','A possible result.','Natiijo.','Lix natiijo ayaa dhici kara.'],
 ['Event','A result or set of results we are interested in.','Dhacdo.','Helitaanka lambar kisi ah.'],
 ['Interquartile range','Q3 − Q1. The spread of the middle half.','Kala fogaanshaha rubuc-dhexaadka: Q3 − Q1.','IQR = 8.'],
 ['Quartile','Values that cut ordered data into four equal parts.','Rubuc.','Q1, Q2, Q3.'],
 ['Cumulative frequency','The running total of frequencies.','Soo-noqnoqosho isku-gayn.','Wadarta socota.'],
 ['Die','A cube with 1 to 6 on its faces. (Plural: dice.)','Laadhuu.','Laadhuu la tuuray.']],
s:[
 {t:'Grouped data and the mean',b:{l:['h|Grouped data','y|mid-point × frequency','b|mean = Σfx ÷ Σf','p|use class mid-points']},sim:'When data is in groups, use the middle of each group as its value.',
  n:['Mid-point of 10–20 is 15.','Multiply each mid-point by its frequency, add them, then divide by the total frequency.','The modal class is the group with the highest frequency.'],
  so:'Marka xogtu kooxo ku jirto, isticmaal bartamaha koox kasta qiimahiisa. Ku dhufo bartame kasta soo-noqnoqoshadiisa, isku dar, kadib u qaybi wadarta soo-noqnoqoshada.'},
 {t:'Quartiles and the interquartile range',b:{l:['h|Quartiles','y|3, (4), 6, [9], 10, (12), 13','b|Q1 = 4, median = 9, Q3 = 12','p|IQR = Q3 − Q1 = 8']},sim:'Put the data in order. Q1 is the middle of the lower half, Q3 is the middle of the upper half.',
  n:['IQR shows the spread of the middle half of the data. It is not affected by extreme values.','With a cumulative frequency graph: Q1 at n/4, median at n/2, Q3 at 3n/4.'],
  ex:['Find the IQR of 6, 12, 13, 9, 3, 10, 4.','In order: 3, 4, 6, 9, 10, 12, 13','Lower half 3, 4, 6 → Q1 = 4; upper half 10, 12, 13 → Q3 = 12','IQR = 12 − 4 = <b>8</b>'],q:['2022p1q12','2018p1q12'],
  so:'Xogta habee. Q1 waa bartamaha qaybta hoose, Q3 waa bartamaha qaybta sare. IQR = Q3 − Q1 wuxuu muujiyaa sida kala badh dhexe u kala fidsan yahay.'},
 {t:'Cumulative frequency graphs',b:{l:[],g:{t:'plot',xr:[0,6],yr:[0,8],ticks:false,fn:[['8/(1+Math.exp(-1.6*(x-3)))','y']],poly:[[[[0,4],[3,4],[3,0]],'p',false],[[[0,2],[2.31,2],[2.31,0]],'b',false],[[[0,6],[3.69,6],[3.69,0]],'b',false]],pts:[[3,4,'median'],[2.31,2,'Q1','b'],[3.69,6,'Q3','b']]}},sim:'Plot the running totals at the end of each group and join them with a smooth S-shaped curve.',
  n:['Read across from n/2 to the curve, then down, to get the median.','Read across from n/4 and 3n/4 to get Q1 and Q3.'],
  so:'Wadarta socota ku sawir dhammaadka koox kasta, kadib ku xidh qalooc S u eg. Ka akhri n/2 si aad u hesho dhexaha; n/4 iyo 3n/4 si aad u hesho Q1 iyo Q3.'},
 {t:'Probability of one event',b:{l:['h|Probability','y|P = favourable ÷ total','b|die: P(even) = 3/6 = 1/2','p|0 ≤ P ≤ 1']},sim:'Count the ways you want, and divide by all the possible ways.',
  n:['P(not A) = 1 − P(A).','On a die: even 2, 4, 6; odd 1, 3, 5; prime 2, 3, 5.'],
  ex:['20 girls and 15 boys. A monitor is chosen at random. P(girl)?','Favourable = 20 girls','Total = 35 students','P = 20/35 = <b>4/7</b>'],q:['2010p1q23','2016p1q28','2019p1q29','2022p1q7','2023p1q7','2018p1q17','2019p1q26','2019p2q6','2019p2q15'],
  so:'Tiri siyaabaha aad rabto, kadib u qaybi dhammaan siyaabaha suurtagalka ah. P(maaha A) = 1 − P(A). Laadhuuga: dhab 2, 4, 6; kisi 1, 3, 5; mutux (prime) 2, 3, 5.'},
 {t:'Two events: AND and OR',b:{l:['h|Two events','y|A and B (independent): P(A) × P(B)','b|A or B (cannot both happen): P(A) + P(B)','p|use a tree diagram']},sim:'"And" means multiply. "Or" means add.',
  n:['A tree diagram shows every outcome. Multiply along the branches, add the end results you need.','Without replacement: the second probability changes because one item is gone.'],
  so:'"Iyo" (and) macnaheedu waa isku dhufo. "Ama" (or) macnaheedu waa isku dar. Jaantuska geedka wuxuu muujiyaa natiijo kasta.'}
]});

/* ---------- maths_24 Loci and mensuration ---------- */
QQ('2019p2q5','Is the point (0.1, 3.1) inside, outside or on the circle x² + y² − 2x + 4y + 3 = 0?',['Inside','Outside','On the circle','None of these'],1,'Put in the point: 0.01 + 9.61 − 0.2 + 12.4 + 3 = 24.82 > 0, so the point is outside.');
QQ('x24a','The locus of points 3 cm from a fixed point P is:',['a circle of radius 3 cm, centre P','a straight line','two parallel lines','a square'],0,'All points at the same distance from one point form a circle.');
QQ('x24b','The locus of points equidistant from A and B is:',['the perpendicular bisector of AB','a circle through A and B','the line AB','the bisector of angle A'],0,'Points the same distance from two points lie on the perpendicular bisector.');
QQ('x24c','The centre and radius of x² + y² − 6x + 8y = 0 are:',['(3, −4), r = 5','(−3, 4), r = 5','(3, −4), r = 25','(6, −8), r = 10'],0,'(x − 3)² + (y + 4)² = 9 + 16 = 25. Centre (3, −4), r = 5.');
TP('maths_24',{intro:'Loci (sets of points that follow a rule), the equation of a circle, and area and volume problems with combined shapes.',
kw:[['Locus','The path or set of points that follow a rule. (Plural: loci.)','Goob-dhibcood (locus). Dhibcaha raacaya xeer.','Goob-dhibcoodka 3 cm ka fog P.'],
 ['Equidistant','The same distance from two things.','Isku masaafo ah.','Isku masaafo A iyo B.'],
 ['Perpendicular bisector','A line cutting AB in half at 90°.','Kala-barka qumman.','Kala-barka qumman ee AB.'],
 ['Circle','All points the same distance from a centre.','Goobo.','(x − a)² + (y − b)² = r².'],
 ['Centre','The middle point.','Xarun.','Xarunta (3, −4).'],
 ['Radius','Distance from the centre to the edge.','Gacan.','r = 5.'],
 ['Inside','Within the shape.','Gudaha.','Dhibicdu gudaha ayay ku jirtaa.'],
 ['Outside','Not within the shape.','Dibadda.','Dhibicdu dibadda ayay ku jirtaa.']],
s:[
 {t:'Basic loci',b:{l:['h|Four loci','y|fixed distance from a point → circle','b|fixed distance from a line → parallel lines','p|equidistant from A and B → perpendicular bisector','g|equidistant from two lines → angle bisector']},sim:'A locus is all the places a point can be if it follows a rule.',
  n:['Use compasses and a ruler to draw loci accurately.','When two loci are drawn, the answer is where they meet or the region they share.'],
  q:['x24a','x24b'],
  so:'Goob-dhibcoodku waa dhammaan meelaha dhibic noqon karto haddii ay raacdo xeer. Masaafo go’an hal dhibic → goobo. Isku masaafo A iyo B → kala-barka qumman.'},
 {t:'Equation of a circle',b:{l:['h|Circle','y|(x − a)² + (y − b)² = r²','b|centre (a, b), radius r','p|x² + y² = 25: centre (0,0), r = 5'],g:{t:'plot',xr:[-6,6],yr:[-6,6],ticks:false,fn:[['Math.sqrt(25-x*x)','y'],['-Math.sqrt(25-x*x)','y']],pts:[[0,0,'O'],[3,4,'(3, 4)','b']]}},sim:'Every point on a circle is the same distance r from the centre.',
  n:['Complete the square to find the centre: x² − 6x = (x − 3)² − 9.'],
  ex:['Find the centre and radius of x² + y² − 6x + 8y = 0.','x² − 6x = (x − 3)² − 9; y² + 8y = (y + 4)² − 16','(x − 3)² + (y + 4)² = 25','Centre <b>(3, −4)</b>, radius <b>5</b>'],q:['x24c'],
  so:'Dhibic kasta oo goobada ku taal waxay xarunta u jirtaa isla masaafada r. (x − a)² + (y − b)² = r²: xarunta waa (a, b), gacantuna waa r.'},
 {t:'Inside, outside or on a circle',b:{l:['h|Put the point in','y|result < 0 → inside','b|result = 0 → on the circle','p|result > 0 → outside']},sim:'Put the point into the left side of x² + y² + … = 0 and look at the sign of the answer.',
  ex:['Is (0.1, 3.1) inside or outside x² + y² − 2x + 4y + 3 = 0?','0.01 + 9.61 − 0.2 + 12.4 + 3','= 24.82','24.82 > 0, so the point is <b>outside</b>'],q:['2019p2q5'],
  so:'Dhibicda geli dhinaca bidix ee isla’egta goobada oo eeg calaamadda jawaabta. Ka yar 0 → gudaha. 0 → goobada dul saaran. Ka weyn 0 → dibadda.'},
 {t:'Combined shapes',b:{l:['h|Split the shape','y|total = part A + part B','b|shaded = big − small','p|ring = πR² − πr²']},sim:'Break a hard shape into easy shapes. Add or subtract their areas or volumes.',
  n:['A path around a garden: area of the big rectangle minus the small one.','A rocket: cone + cylinder. A capsule: cylinder + two hemispheres.'],
  so:'Qaab adag u kala jar qaabab fudud. Isku dar ama kala jar bedadkooda ama muggooda. Goobo-giraan: πR² − πr².'}
]});

/* ---------- maths_25 Trigonometry 3 and radians ---------- */
QQ('2017p1q1','The angle 620° lies in the:',['first quadrant','second quadrant','third quadrant','fourth quadrant'],2,'620° − 360° = 260°, which is between 180° and 270°: third quadrant.');
QQ('2023p1q2','In which quadrant does 120° lie?',['I','II','III','IV'],1,'120° is between 90° and 180°: second quadrant.');
QQ('2017p1q4','The reference angle of 150° is:',['30°','60°','90°','45°'],0,'In the second quadrant the reference angle is 180° − 150° = 30°.');
QQ('2017p1q5','The value of sin 135° is:',['1/2','√2/2','√3/2','−√2/2'],1,'sin 135° = sin 45° = √2/2 (sin is positive in the second quadrant).');
QQ('2019p1q25','Evaluate cot 135°.',['1','−1','2','−√2/2'],1,'tan 135° = −1, so cot 135° = 1/(−1) = −1.');
QQ('2018p1q14','Convert 270° to radian measure.',['3π/2','2π/3','3π/4','5π/4'],0,'270 × π/180 = 3π/2.');
QQ('2018p1q15','Convert 11π/6 to degrees.',['130°','230°','330°','110°'],2,'11π/6 × 180/π = 11 × 30 = 330°.');
QQ('2019p1q16','Convert 240° to radians.',['3π/2','π/3','4π/3','2π/3'],2,'240 × π/180 = 4π/3.');
QQ('2022p1q16','Change 540° to radians.',['3π','4π','3π/2','3π/4'],0,'540 × π/180 = 3π.');
QQ('2017p1q6','The identity sin²x + cos²x is equal to:',['1','0','2','sin 2x'],0,'This is the basic identity: sin²x + cos²x = 1.');
QQ('2023p1q5','Which one of the following is equivalent to sin 2A?',['2cos A − 1','2 sin A cos A','4 sin 2A cos 2A','sin²A + cos²A'],1,'Double angle formula: sin 2A = 2 sin A cos A.');
QQ('2009p2q13','sin 2A is equal to:',['sin A + sin A','2 sin A cos A','2 sin A','cos²A − sin²A'],1,'sin 2A = 2 sin A cos A.');
QQ('2019p2q8','Solve 2 cos x − √3 = 0 for the principal value of x.',['30°','60°','45°','0°'],0,'cos x = √3/2, so x = 30°.');
TP('maths_25',{intro:'Angles of any size, the four quadrants, radians, exact values, identities and solving trigonometric equations.',
kw:[['Radian','A unit for angles. π rad = 180°.','Raadiyaan. π = 180°.','270° = 3π/2.'],
 ['Convert','Change from one unit to another.','U beddel.','U beddel 240° raadiyaan.'],
 ['Quadrant','One of the four quarters of the plane.','Rubuc (afar meelood midkood).','Rubuca labaad.'],
 ['Reference angle','The acute angle to the x-axis.','Xagasha tixraaca.','Xagasha tixraaca 150° waa 30°.'],
 ['Identity','An equation true for every angle.','Aqoonsi (isla’eg mar walba run ah).','sin²x + cos²x = 1.'],
 ['Principal value','The main answer from the calculator range.','Qiimaha ugu muhiimsan.','x = 30°.'],
 ['Equivalent','Equal in value.','U dhigma.','sin 2A u dhigma 2 sin A cos A.'],
 ['Degrees','The usual unit for angles. 360° in a full turn.','Darajo.','360° waa wareeg dhan.']],
s:[
 {t:'Radians',b:{l:['h|Radians','y|π rad = 180°','b|degrees → radians: × π/180','p|radians → degrees: × 180/π','g|270° = 3π/2 &nbsp; 11π/6 = 330°']},sim:'π radians is the same as 180°. Multiply by π/180 to change degrees to radians.',
  n:['Useful: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2.','To change radians to degrees, replace π with 180.'],
  ex:['Convert 240° to radians.','240 × π/180','= 4π/3 (divide top and bottom by 60)','<b>4π/3</b>'],q:['2018p1q14','2019p1q16','2022p1q16','2018p1q15'],
  so:'π raadiyaan waxay la mid tahay 180°. Ku dhufo π/180 si aad darajo u beddesho raadiyaan. Si aad raadiyaan u beddesho darajo, π ku beddel 180.'},
 {t:'The four quadrants',b:{l:['h|ASTC','y|I (0–90°): All positive','b|II (90–180°): Sin positive','p|III (180–270°): Tan positive','g|IV (270–360°): Cos positive']},sim:'Find the quadrant, then decide if the answer is positive or negative.',
  n:['For angles over 360°, take away 360° first: 620° → 260°.','Remember "All Students Take Coffee".'],
  ex:['Which quadrant is 620° in?','620 − 360 = 260°','180° < 260° < 270°','<b>Third quadrant</b>'],q:['2017p1q1','2023p1q2'],
  so:'Hel rubuca, kadib go’aami haddii jawaabtu tahay togan ama taban. Xaglaha ka badan 360°, marka hore ka jar 360°. Xasuuso "ASTC".'},
 {t:'Reference angles and exact values',b:{l:['h|Reference angle','y|II: 180° − θ &nbsp; III: θ − 180°','b|IV: 360° − θ','p|sin 135° = sin 45° = √2/2']},sim:'Find the acute angle to the x-axis. Use its value, then put the right sign.',
  n:['sin 30° = ½, cos 30° = √3/2, tan 45° = 1, sin 60° = √3/2.','cot = 1/tan, sec = 1/cos, cosec = 1/sin.'],
  ex:['Evaluate cot 135°.','135° is in quadrant II; reference angle 45°','tan 135° = −tan 45° = −1','cot 135° = 1/(−1) = <b>−1</b>'],q:['2017p1q4','2017p1q5','2019p1q25'],
  so:'Hel xagasha yar ee dhidibka x la sameysa (xagasha tixraaca). Isticmaal qiimaheeda, kadib geli calaamadda saxda ah ee rubuca.'},
 {t:'Trigonometric identities',b:{l:['h|Identities','y|sin²x + cos²x = 1','b|tan x = sin x / cos x','p|sin 2A = 2 sin A cos A','g|cos 2A = cos²A − sin²A = 1 − 2sin²A']},sim:'Identities are always true. Use them to simplify and to change from one function to another.',
  n:['1 + tan²x = sec²x.','cos 2A has three forms: cos²A − sin²A, 2cos²A − 1, 1 − 2sin²A.'],q:['2017p1q6','2023p1q5','2009p2q13'],
  so:'Aqoonsiyadu mar walba waa run. U isticmaal inaad fududayso iyo inaad hal shaqo u beddesho mid kale. sin²x + cos²x = 1. sin 2A = 2 sin A cos A.'},
 {t:'Trig graphs and equations',b:{l:['h|Solve 2cos x − √3 = 0','y|cos x = √3/2','b|x = 30° (or 330°)'],g:{t:'plot',xr:[0,6.3],yr:[-1.5,1.5],ticks:false,fn:[['Math.cos(x)','y','cos x'],['Math.sin(x)','b']],pts:[[0.5236,0.866,'30°']]}},sim:'Make sin, cos or tan the subject, use the inverse on the calculator, then find other answers in the range.',
  n:['sin and cos graphs repeat every 360° and stay between −1 and 1.','cos x = k has answers x and 360° − x.'],
  ex:['Solve 2cos x − √3 = 0 (principal value).','2cos x = √3','cos x = √3/2','<b>x = 30°</b>'],q:['2019p2q8'],
  so:'sin, cos ama tan ka dhig mawduuca, xisaabiyaha ku isticmaal rogaalka, kadib hel jawaabaha kale ee xadka ku jira. Garaafyada sin iyo cos waxay soo noqnoqdaan 360° kasta.'}
]});
