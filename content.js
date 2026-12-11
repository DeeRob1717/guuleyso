/* ============ CONTENT ============ */
const F=(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`;
const B=(t)=>`<b class="k">${t}</b>`;           // highlighted key word
const LOG=(b,x)=>`log<sub>${b}</sub>&#8202;${x}`;

/* ---------- Subjects and topics (from the Somaliland secondary syllabus) ---------- */
const SUBJECTS=[
 {id:'maths',name:'Maths',icon:'img/maths.webp',topics:[
  [1,'Indices, standard form and logarithms','m1'],[1,'Directed numbers, percentages and ratio'],[1,'Solving equations and simultaneous equations'],[1,'Pythagoras and angles between lines'],[1,'Plane shapes, solids, volume and surface area'],[1,'Financial mathematics 1'],[1,'Statistics 1: data and averages'],[1,'Trigonometry: sine, cosine and solving triangles'],[1,'Geometry: similarity, circles and constructions'],
  [2,'Rational and irrational numbers, surds'],[2,'Arithmetic and geometric progressions'],[2,'Factorisation, algebraic fractions and inequalities'],[2,'Quadratic equations'],[2,'Mensuration: arcs, sectors and solids'],[2,'Sets and Venn diagrams'],[2,'Coordinate geometry and straight lines'],[2,'Vectors'],[2,'Matrices'],[2,'Transformation geometry'],[2,'Financial mathematics 2'],
  [3,'Limits of accuracy, ratio and rates'],[3,'Functions and graphs of functions'],[3,'Linear programming'],[3,'Statistics 2 and probability'],[3,'Loci and mensuration'],[3,'Trigonometry 3 and radians'],
  [4,'Calculus: limits, differentiation and integration'],[4,'Statistics: dispersion and standard deviation'],[4,'Permutations, combinations and probability'],[4,'Complex numbers']]},
 {id:'english',name:'English',icon:'img/english.webp',topics:[[1,'Reading textbooks and finding information'],[1,'Grammar: tenses (present, past, future)'],[1,'Punctuation and capital letters'],[1,'Describing people, objects and processes'],[2,'Note-taking and summarising'],[2,'Vocabulary from context'],[2,'Instructions and directions'],[3,'Reading comprehension: skim and scan'],[3,'Fact and opinion'],[3,'Letters, forms and reports'],[4,'Composition and essay writing'],[4,'Modals, conditionals and reported speech'],[4,'Literature: novels, stories and plays']]},
 {id:'physics',name:'Physics',icon:'img/physics.webp',topics:[[1,'Measurement and units'],[1,'Force and weight'],[1,'Motion and speed'],[1,'Energy: types and sources'],[1,'Electrostatics and simple circuits'],[2,'Properties of matter'],[2,'Heat and temperature'],[2,'Magnetism'],[2,'Oscillations, waves, sound and light'],[2,"Newton's laws, moments and pressure"],[2,'Work, power and machines'],[2,'The solar system'],[3,'Quantity of heat and gas laws'],[3,'Electrostatics and capacitors'],[3,'Electrical circuits and electronics'],[3,'Light: reflection and refraction'],[3,'Sound'],[4,'Forces and motion'],[4,'Waves and the electromagnetic spectrum'],[4,'Radioactivity'],[4,'Electromagnetic induction']]},
 {id:'biology',name:'Biology',icon:'img/biology.webp',topics:[[1,'Introduction to biology and the cell'],[1,'Green plants'],[1,'The human machine'],[1,'Environment'],[1,'Health education'],[2,'Cells and respiration'],[2,'Nutrition and digestion'],[2,'Sensitivity and coordination'],[2,'Inheritance and genetics'],[2,'Classification of living things'],[3,'Flowering plants'],[3,'Human physiology'],[3,'Diversity of organisms'],[3,'Ecology and ecosystems'],[4,'Cell biology'],[4,'Nutrition and respiration'],[4,'Genetics and heredity'],[4,'Micro-organisms and humans']]},
 {id:'chemistry',name:'Chemistry',icon:'img/chemistry.webp',topics:[[1,'Introduction to chemistry'],[1,'Mixtures, elements and compounds'],[1,'Materials and metals'],[1,'Physical and chemical changes'],[1,'Acids and bases'],[2,'More about matter'],[2,'Using the periodic table'],[2,'Bonding'],[2,'Air, earth and water'],[2,'The mole'],[2,'Chemical reactions and equations'],[2,'Carbon and organic compounds'],[3,'Acids, bases and salts'],[3,'Metals and reactivity'],[3,'Electrolysis'],[3,'Non-metals'],[3,'More organic chemistry'],[3,'Rates and equilibria'],[4,'Atomic structure'],[4,'Bonding and structure'],[4,'Moles and stoichiometry'],[4,'Energy in chemistry'],[4,'Organic chemistry']]},
 {id:'history',name:'History',icon:'img/history.webp',topics:[[1,'Introduction to history'],[1,'African traditional economies'],[1,'Somali history: origins and settlement'],[1,'Ancient Egypt, Kush, Axum and Meroe'],[1,'Mesopotamia, Persia, Indus Valley and Greece'],[1,'Introduction to government'],[2,'The rise of Islam'],[2,'Islamisation of the Somali people'],[2,'Enlightenment and revolutions'],[2,'Africa before colonial rule'],[2,'The scramble for Africa'],[2,'Somaliland since independence'],[2,'National unity and conflict resolution'],[3,'Ottoman, Safavid and Mughal empires'],[3,'Europe in the Middle Ages'],[3,'West and southern African states'],[3,'Unification of Italy and Germany'],[3,'The First World War'],[3,'Nationalism in Africa'],[3,'Democracy and human rights'],[4,'Somaliland between the World Wars to 1960'],[4,'Independence, union and the 1969 coup'],[4,'The SNM and Somaliland since 1991'],[4,'Pan-Africanism and the OAU'],[4,'The Second World War'],[4,'The Cold War, the UN and the Middle East'],[4,'Trade and local authorities']]},
 {id:'geography',name:'Geography',icon:'img/geography.webp',topics:[[1,'Introduction to geography'],[1,'The Earth and the solar system'],[1,'Maps and map work'],[1,'Weather and climate'],[1,'Hydrosphere and natural vegetation'],[1,'Soils'],[2,'Lithosphere and rocks'],[2,'Folding, faulting and volcanicity'],[2,'Earthquakes'],[2,'Weathering, mass wasting and rivers'],[2,'Population'],[3,'Environment and settlement'],[3,'Climatic regions of the world'],[3,'Maps: latitude and longitude'],[3,'Lakes, oceans and coasts'],[4,'Agriculture and pastoralism'],[4,'Forestry'],[4,'Mining and minerals'],[4,'Manufacturing industry'],[4,'Population and statistics'],[4,'Fishing']]}
];
SUBJECTS.forEach(s=>{s.topics=s.topics.map((t,i)=>({id:t[2]||(s.id+'_'+i),form:t[0],title:t[1],ready:!!t[2],premiumDefault:i%3===2}))});

/* ---------- Diagrams (drawn in code so labels are always exact) ---------- */
const DIAG={
 power(step){ // 2^5 = 2x2x2x2x2 = 32
  const boxes=[0,1,2,3,4].map(i=>`<g opacity="${step>=1?1:0}" style="transition:opacity .4s ${i*0.12}s"><rect x="${150+i*62}" y="40" width="50" height="50" rx="10" fill="#E6F7EC" stroke="#1E8E4E" stroke-width="3"/><text x="${175+i*62}" y="74" text-anchor="middle" font-size="26" font-weight="900" fill="#1E8E4E">2</text>${i<4?`<text x="${206+i*62}" y="72" text-anchor="middle" font-size="18" fill="#17331F">×</text>`:''}</g>`).join('');
  return `<svg viewBox="0 0 480 170" class="dg" role="img" aria-label="2 to the power 5 means five 2s multiplied"><text x="40" y="88" font-size="60" font-weight="900" fill="#1E8E4E">2</text><text x="78" y="52" font-size="32" font-weight="900" fill="#EA7A1A">5</text>
  <text x="24" y="140" font-size="17" font-weight="800" fill="#1E8E4E">base</text><text x="78" y="22" font-size="17" font-weight="800" fill="#EA7A1A">index</text>${boxes}
  <g opacity="${step>=2?1:0}" style="transition:opacity .4s"><path d="M150 104 h300" stroke="#EA7A1A" stroke-width="3" stroke-dasharray="6 5"/><text x="300" y="130" text-anchor="middle" font-size="16" font-weight="800" fill="#EA7A1A">5 twos multiplied</text></g>
  <g opacity="${step>=3?1:0}" style="transition:opacity .4s"><text x="300" y="162" text-anchor="middle" font-size="22" font-weight="900" fill="#17331F">= 32</text></g></svg>`;},
 multiply(step){ // 2^3 x 2^2 = 2^5
  const g=(n,x,c)=>Array.from({length:n},(_,i)=>`<rect x="${x+i*44}" y="50" width="36" height="36" rx="8" fill="${c}" stroke="#17331F" stroke-opacity=".15"/>`).join('');
  return `<svg viewBox="0 0 480 170" class="dg" role="img" aria-label="2 cubed times 2 squared: three twos and two twos join to make five twos">
  <text x="20" y="36" font-size="20" font-weight="900" fill="#17331F">2<tspan font-size="16" dy="-10" fill="#2563EB">3</tspan><tspan dy="10"> × 2</tspan><tspan font-size="16" dy="-10" fill="#C026D3">2</tspan></text>
  <g transform="translate(${step>=2?0:0},0)">${g(3,20,'#BFDBFE')}</g><g style="transition:transform .6s" transform="translate(${step>=2?-40:0},0)">${g(2,190,'#F5D0FE')}</g>
  <text x="${step>=2?250:166}" y="76" font-size="18" font-weight="900" fill="#17331F" opacity="${step>=2?0:1}">×</text>
  <g opacity="${step>=1?1:0}"><text x="60" y="110" text-anchor="middle" font-size="16" font-weight="800" fill="#2563EB">three 2s</text><text x="${step>=2?170:230}" y="110" text-anchor="middle" font-size="16" font-weight="800" fill="#C026D3">two 2s</text></g>
  <g opacity="${step>=3?1:0}" style="transition:opacity .4s"><text x="20" y="150" font-size="20" font-weight="900" fill="#1E8E4E">3 + 2 = 5 twos, so 2<tspan font-size="16" dy="-10">5</tspan><tspan dy="10"> = 32</tspan></text></g></svg>`;},
 divide(step){ // 5^6 / 5^4
  const top=[0,1,2,3,4,5].map(i=>`<g><rect x="${60+i*52}" y="20" width="40" height="40" rx="8" fill="#E6F7EC" stroke="#1E8E4E" stroke-width="2"/><text x="${80+i*52}" y="47" text-anchor="middle" font-size="20" font-weight="900" fill="#1E8E4E">5</text>${i<4&&step>=1?`<line x1="${62+i*52}" y1="58" x2="${98+i*52}" y2="22" stroke="#DC2626" stroke-width="4"/>`:''}</g>`).join('');
  const bot=[0,1,2,3].map(i=>`<g><rect x="${60+i*52}" y="80" width="40" height="40" rx="8" fill="#FFF4DE" stroke="#B45309" stroke-width="2"/><text x="${80+i*52}" y="107" text-anchor="middle" font-size="20" font-weight="900" fill="#B45309">5</text>${step>=1?`<line x1="${62+i*52}" y1="118" x2="${98+i*52}" y2="82" stroke="#DC2626" stroke-width="4"/>`:''}</g>`).join('');
  return `<svg viewBox="0 0 480 170" class="dg" role="img" aria-label="5 to the 6 divided by 5 to the 4: four fives cancel, two are left"><line x1="50" y1="70" x2="380" y2="70" stroke="#17331F" stroke-width="3"/>${top}${bot}
  <g opacity="${step>=2?1:0}" style="transition:opacity .4s"><text x="20" y="155" font-size="19" font-weight="900" fill="#1E8E4E">6 − 4 = 2 left, so 5<tspan font-size="16" dy="-9">2</tspan><tspan dy="9"> = 25</tspan></text></g></svg>`;},
 halving(step){
  const rows=[['2³','8'],['2²','4'],['2¹','2'],['2⁰','1'],['2⁻¹','½'],['2⁻²','¼'],['2⁻³','⅛']];
  return `<svg viewBox="0 0 480 190" class="dg" role="img" aria-label="Powers of 2 going down: each step divides by 2, so 2 to the 0 is 1 and negative powers are fractions">${rows.map((r,i)=>{const show=step>=(i<3?0:i-2);const neg=i>3;return `<g opacity="${show?1:0}" style="transition:opacity .4s"><rect x="${12+i*66}" y="40" width="58" height="96" rx="12" fill="${i===3?'#FFD27A':neg?'#F5D0FE':'#E6F7EC'}"/><text x="${41+i*66}" y="78" text-anchor="middle" font-size="22" font-weight="900" fill="#17331F">${r[0]}</text><text x="${41+i*66}" y="118" text-anchor="middle" font-size="24" font-weight="900" fill="${neg?'#86198F':'#1E8E4E'}">${r[1]}</text>${i<6?`<text x="${74+i*66}" y="160" text-anchor="middle" font-size="16" font-weight="800" fill="#B45309">÷2</text><path d="M${52+i*66} 145 q22 12 44 0" fill="none" stroke="#B45309" stroke-width="2"/>`:''}</g>`}).join('')}
  <text x="12" y="26" font-size="17" font-weight="800" fill="#17331F">Each step right: index − 1, answer ÷ 2</text></svg>`;},
 root(step){ // area model 64 -> side 8
  const s=150;
  return `<svg viewBox="0 0 480 200" class="dg" role="img" aria-label="A square with area 64 has side 8, so 64 to the power half is 8">
  <rect x="40" y="25" width="${s}" height="${s}" fill="#E6F7EC" stroke="#1E8E4E" stroke-width="3"/>
  ${step>=1?Array.from({length:7},(_,i)=>`<line x1="${40+(i+1)*s/8}" y1="25" x2="${40+(i+1)*s/8}" y2="${25+s}" stroke="#1E8E4E" stroke-opacity=".35"/><line x1="40" y1="${25+(i+1)*s/8}" x2="${40+s}" y2="${25+(i+1)*s/8}" stroke="#1E8E4E" stroke-opacity=".35"/>`).join(''):''}
  <text x="${40+s/2}" y="${25+s/2+10}" text-anchor="middle" font-size="30" font-weight="900" fill="#17331F" opacity="${step>=1?0:1}">64</text>
  <g opacity="${step>=2?1:0}" style="transition:opacity .4s"><text x="${40+s/2}" y="${25+s+22}" text-anchor="middle" font-size="18" font-weight="900" fill="#EA7A1A">side = 8</text><text x="20" y="${25+s/2+6}" text-anchor="middle" font-size="18" font-weight="900" fill="#EA7A1A">8</text></g>
  <g opacity="${step>=3?1:0}" style="transition:opacity .4s"><text x="225" y="80" font-size="20" font-weight="900" fill="#17331F">Area = 8 × 8 = 64</text><text x="225" y="115" font-size="20" font-weight="900" fill="#1E8E4E">√64 = 8</text><text x="225" y="150" font-size="20" font-weight="900" fill="#1E8E4E">64<tspan font-size="16" dy="-10">½</tspan><tspan dy="10"> = 8</tspan></text></g></svg>`;},
 stdform(step){ // 457 170 000 -> 4.5717 x 10^8
  const digits='457170000'.split('');
  const cells=digits.map((d,i)=>`<text x="${60+i*40}" y="80" text-anchor="middle" font-size="30" font-weight="900" fill="${i===0?'#1E8E4E':'#17331F'}">${d}</text>`).join('');
  const jumps=step>=2?Array.from({length:8},(_,i)=>`<path d="M${380-i*40} 92 q-20 26 -40 0" fill="none" stroke="#EA7A1A" stroke-width="3" marker-end="url(#ah)"/><text x="${360-i*40}" y="128" text-anchor="middle" font-size="16" font-weight="900" fill="#EA7A1A">${i+1}</text>`).join(''):'';
  return `<svg viewBox="0 0 480 200" class="dg" role="img" aria-label="Moving the decimal point 8 places to the left changes 457170000 into 4.5717 times 10 to the 8"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#EA7A1A"/></marker></defs>
  ${cells}<circle cx="${step>=2?80:400}" cy="80" r="5" fill="#DC2626" style="transition:cx .8s"/>${jumps}
  <text x="20" y="30" font-size="17" font-weight="800" fill="#17331F">${step>=1?'Put the point after the FIRST digit (4)':'457 170 000 has its decimal point at the end'}</text>
  <g opacity="${step>=3?1:0}" style="transition:opacity .4s"><text x="20" y="175" font-size="22" font-weight="900" fill="#1E8E4E">8 jumps left → 4.5717 × 10<tspan font-size="17" dy="-10">8</tspan></text></g></svg>`;},
 logtri(step){
  return `<svg viewBox="0 0 480 210" class="dg" role="img" aria-label="The same fact two ways: 2 to the 3 is 8, and log base 2 of 8 is 3">
  <polygon points="240,20 120,180 360,180" fill="#F6FCF8" stroke="#1E8E4E" stroke-width="3"/>
  <circle cx="240" cy="62" r="26" fill="#FFD27A"/><text x="240" y="72" text-anchor="middle" font-size="28" font-weight="900" fill="#17331F">8</text><text x="240" y="16" text-anchor="middle" font-size="16" font-weight="800" fill="#B45309">answer</text>
  <circle cx="165" cy="150" r="26" fill="#BFDBFE"/><text x="165" y="160" text-anchor="middle" font-size="28" font-weight="900" fill="#1D4ED8">2</text><text x="110" y="200" font-size="16" font-weight="800" fill="#1D4ED8">base</text>
  <circle cx="315" cy="150" r="26" fill="#F5D0FE"/><text x="315" y="160" text-anchor="middle" font-size="28" font-weight="900" fill="#86198F">3</text><text x="330" y="200" font-size="16" font-weight="800" fill="#86198F">power (index)</text>
  <g opacity="${step>=1?1:0}" style="transition:opacity .4s"><text x="20" y="60" font-size="20" font-weight="900" fill="#17331F">2<tspan font-size="16" dy="-10" fill="#86198F">3</tspan><tspan dy="10"> = 8</tspan></text><text x="20" y="84" font-size="16" font-weight="700" fill="#3D5A45">power form</text></g>
  <g opacity="${step>=2?1:0}" style="transition:opacity .4s"><text x="360" y="60" font-size="20" font-weight="900" fill="#17331F">log<tspan font-size="16" dy="6" fill="#1D4ED8">2</tspan><tspan dy="-6"> 8 = </tspan><tspan fill="#86198F">3</tspan></text><text x="360" y="84" font-size="16" font-weight="700" fill="#3D5A45">log form</text></g>
  <g opacity="${step>=3?1:0}" style="transition:opacity .4s"><text x="240" y="112" text-anchor="middle" font-size="16" font-weight="900" fill="#1E8E4E">A log gives the POWER</text></g></svg>`;},
 loglaw(step){
  return `<svg viewBox="0 0 480 190" class="dg" role="img" aria-label="log of 8 equals log of 2 times 2 times 2 equals 3 log 2">
  <text x="20" y="40" font-size="22" font-weight="900" fill="#17331F">log 8</text>
  <g opacity="${step>=1?1:0}" style="transition:opacity .4s"><text x="110" y="40" font-size="22" font-weight="900" fill="#17331F">= log (2 × 2 × 2)</text></g>
  <g opacity="${step>=2?1:0}" style="transition:opacity .4s"><text x="110" y="90" font-size="22" font-weight="900" fill="#17331F">= log 2 <tspan fill="#EA7A1A">+</tspan> log 2 <tspan fill="#EA7A1A">+</tspan> log 2</text><text x="110" y="114" font-size="16" font-weight="800" fill="#EA7A1A">× inside the log becomes + outside</text></g>
  <g opacity="${step>=3?1:0}" style="transition:opacity .4s"><text x="110" y="160" font-size="24" font-weight="900" fill="#1E8E4E">= 3 log 2</text><text x="250" y="160" font-size="17" font-weight="800" fill="#3D5A45">so  log 8 ÷ log 2 = 3</text></g></svg>`;}
};

/* ---------- Topic: Maths Form 1 – Indices, standard form and logarithms ---------- */
const TOPICS={};
TOPICS.m1={
 subject:'maths',form:1,num:1,title:'Indices, standard form and logarithms',
 intro:'Powers, the laws of indices, standard form, and logarithms. Logarithm questions came up 16 times in 9 different Maths papers between 2007 and 2024.',
 keywords:[
  {w:'Evaluate',en:'Work out the number answer.',so:'Xisaabi oo hel jawaabta tirada ah.',ex:'Xisaabi 3⁴. Jawaabtu waa 81.',years:'2007–2024',count:31,papers:17},
  {w:'Simplify',en:'Write it in a shorter, easier way.',so:'Fududee; u qor si ka gaaban oo ka sahlan.',ex:'Fududee x³ × x⁴. Jawaabtu waa x⁷.',years:'2009–2023',count:17,papers:13},
  {w:'Find the value of',en:'Work out what the answer is.',so:'Hel qiimaha.',ex:'Hel qiimaha log₂ 16. Qiimuhu waa 4.',years:'2007–2022',count:51,papers:18},
  {w:'Given',en:'You are told this information. Use it.',so:'Waxaa lagu siiyay; isticmaal xogtan.',ex:'Haddii lagu siiyay log 2 = 0.3010, isticmaal si aad u hesho log 4.',years:'2007–2024',count:63,papers:20},
  {w:'Solve',en:'Find the value of the unknown letter (x).',so:'Xalli; hel qiimaha xarafka aan la aqoon (x).',ex:'Xalli 2ˣ = 8. Markaas x waa 3.',years:'2007–2024',count:23,papers:14},
  {w:'Logarithm (log)',en:'The power you need to make a number.',so:'Logaridam: jibbaarka loo baahan yahay si tiro loo helo.',ex:'log₂ 8 = 3, maxaa yeelay 2³ = 8.',years:'2007–2022',count:16,papers:9},
  {w:'Index / power',en:'The small raised number that tells how many times to multiply.',so:'Jibbaar: tirada yar ee sare ku qoran ee sheegaysa inta jeer ee la isku dhufanayo.',ex:'2⁵ waxa uu ka dhigan yahay 2 × 2 × 2 × 2 × 2.',years:'',count:null,papers:null},
  {w:'Base',en:'The big number that is multiplied again and again.',so:'Salka: tirada weyn ee mar kale iyo mar kale la isku dhufanayo.',ex:'2⁵ dhexdeeda, salku waa 2.',years:'',count:null,papers:null},
  {w:'Standard form',en:'A number written as A × 10ⁿ, where A is from 1 up to (but not) 10.',so:'Qaabka caadiga ah: tiro loo qoro A × 10ⁿ, halkaas oo A ay u dhaxayso 1 iyo 10.',ex:'457 170 000 qaabka caadiga ah waa 4.5717 × 10⁸.',years:'2009',count:1,papers:1},
  {w:'Approximate',en:'Close to the exact answer (not exact).',so:'Qiyaas ahaan; ku dhow jawaabta saxda ah.',ex:'Qiimaha qiyaasta ah ee log 72 waa 1.857.',years:'2008–2010',count:3,papers:2}
 ],
 slides:[
  {t:'What is a power?',img:'coins',cap:'Powers grow very fast. Doubling 10 times gives 2¹⁰ = 1024.',
   notes:[`A ${B('power')} is a short way to write the same number multiplied again and again.`,`2<sup>5</sup> means 2 × 2 × 2 × 2 × 2 = 32.`,`The big number (2) is the ${B('base')}. The small raised number (5) is the ${B('index')}. The index is also called the ${B('power')} or ${B('exponent')}.`,`Say 2<sup>5</sup> as “2 to the power 5”. 3<sup>2</sup> is “3 squared”. 4<sup>3</sup> is “4 cubed”.`,`Be careful: 2<sup>5</sup> is NOT 2 × 5. 2<sup>5</sup> = 32 but 2 × 5 = 10.`],
   diag:'power',dsteps:3,
   ex:{q:`Evaluate 3<sup>4</sup>.`,steps:[`3<sup>4</sup> = 3 × 3 × 3 × 3 (four 3s)`,`3 × 3 = 9`,`9 × 3 = 27`,`27 × 3 = <b>81</b>`]},
   practice:['p1']},
  {t:'Powers you must know',img:null,
   notes:[`Learn these by heart. They help you answer index and log questions fast.`,`<table class="pt"><tr><th>2</th><td>2<sup>1</sup>=2</td><td>2<sup>2</sup>=4</td><td>2<sup>3</sup>=8</td><td>2<sup>4</sup>=16</td><td>2<sup>5</sup>=32</td><td>2<sup>6</sup>=64</td></tr><tr><th>3</th><td>3<sup>1</sup>=3</td><td>3<sup>2</sup>=9</td><td>3<sup>3</sup>=27</td><td>3<sup>4</sup>=81</td><td colspan="2">3<sup>5</sup>=243</td></tr><tr><th>4</th><td>4<sup>1</sup>=4</td><td>4<sup>2</sup>=16</td><td>4<sup>3</sup>=64</td><td colspan="3">4<sup>4</sup>=256</td></tr><tr><th>5</th><td>5<sup>1</sup>=5</td><td>5<sup>2</sup>=25</td><td>5<sup>3</sup>=125</td><td colspan="3">5<sup>4</sup>=625</td></tr><tr><th>10</th><td>10<sup>1</sup>=10</td><td>10<sup>2</sup>=100</td><td colspan="4">10<sup>3</sup>=1000</td></tr></table>`,`Some numbers can be written in more than one way: 16 = 2<sup>4</sup> = 4<sup>2</sup> and 64 = 2<sup>6</sup> = 4<sup>3</sup> = 8<sup>2</sup>.`,`${B('Square numbers')}: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100. ${B('Cube numbers')}: 1, 8, 27, 64, 125.`],
   practice:['p2']},
  {t:'Law 1: multiplying powers',img:null,
   notes:[`When you multiply powers with the ${B('same base')}, ${B('add')} the indices.`,`<span class="rule">a<sup>m</sup> × a<sup>n</sup> = a<sup>m + n</sup></span>`,`Example: x<sup>3</sup> × x<sup>4</sup> = x<sup>7</sup>.`,`With numbers in front, multiply the numbers and add the indices: 3a<sup>2</sup> × 4a<sup>5</sup> = 12a<sup>7</sup>.`,`The bases must be the same. You cannot add the indices in 2<sup>3</sup> × 3<sup>2</sup>.`],
   diag:'multiply',dsteps:3,
   ex:{q:`Simplify 2<sup>3</sup> × 2<sup>2</sup>.`,steps:[`2<sup>3</sup> = 2 × 2 × 2 and 2<sup>2</sup> = 2 × 2`,`Put them together: 2 × 2 × 2 × 2 × 2, which is five 2s`,`The quick way: add the indices, 3 + 2 = 5`,`2<sup>3</sup> × 2<sup>2</sup> = <b>2<sup>5</sup> = 32</b>`]},
   practice:['p3']},
  {t:'Law 2: dividing powers',img:null,
   notes:[`When you divide powers with the same base, ${B('subtract')} the indices.`,`<span class="rule">a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m − n</sup></span>`,`Example: y<sup>9</sup> ÷ y<sup>3</sup> = y<sup>6</sup>.`,`With numbers in front, divide the numbers and subtract the indices: 12x<sup>5</sup> ÷ 3x<sup>2</sup> = 4x<sup>3</sup>.`],
   diag:'divide',dsteps:2,
   ex:{q:`Evaluate 5<sup>6</sup> ÷ 5<sup>4</sup>.`,steps:[`Same base (5), so subtract the indices: 6 − 4 = 2`,`5<sup>6</sup> ÷ 5<sup>4</sup> = 5<sup>2</sup>`,`5<sup>2</sup> = 5 × 5 = <b>25</b>`]},
   practice:['p4']},
  {t:'Law 3: power of a power',img:null,
   notes:[`When a power is raised to another power, ${B('multiply')} the indices.`,`<span class="rule">(a<sup>m</sup>)<sup>n</sup> = a<sup>m × n</sup></span>`,`Example: (2<sup>3</sup>)<sup>2</sup> = 2<sup>3</sup> × 2<sup>3</sup> = 2<sup>6</sup> = 64.`,`Everything inside the bracket gets the power: (3x<sup>2</sup>)<sup>3</sup> = 3<sup>3</sup> × x<sup>6</sup> = 27x<sup>6</sup>.`,`Remember the three laws: multiply → ${B('add')}, divide → ${B('subtract')}, bracket power → ${B('multiply')}.`],
   ex:{q:`Simplify (x<sup>2</sup>)<sup>5</sup>.`,steps:[`The power 2 is raised to the power 5`,`Multiply the indices: 2 × 5 = 10`,`(x<sup>2</sup>)<sup>5</sup> = <b>x<sup>10</sup></b>`]},
   practice:['p5']},
  {t:'Zero and negative powers',img:null,
   notes:[`Any number to the power ${B('zero')} is 1: a<sup>0</sup> = 1. For example 7<sup>0</sup> = 1.`,`A ${B('negative')} power means “1 over”: <span class="rule">a<sup>−n</sup> = ${F(1,'a<sup>n</sup>')}</span>`,`Example: 5<sup>−2</sup> = ${F(1,'5<sup>2</sup>')} = ${F(1,25)}. And 2<sup>−3</sup> = ${F(1,8)}.`,`A negative power does NOT make the answer negative. 2<sup>−3</sup> is ${F(1,8)}, not −8.`],
   diag:'halving',dsteps:4,
   ex:{q:`If 5P<sup>−3</sup> = 8 × 5<sup>−2</sup>, find P.`,steps:[`Divide both sides by 5: P<sup>−3</sup> = 8 × 5<sup>−3</sup>`,`Write as fractions: ${F(1,'P<sup>3</sup>')} = ${F(8,125)}`,`Turn both fractions upside down: P<sup>3</sup> = ${F(125,8)}`,`Cube root: P = ${F(5,2)}, because 5<sup>3</sup> = 125 and 2<sup>3</sup> = 8`]},
   exam:['e2016p1q20']},
  {t:'Fractional powers are roots',img:null,
   notes:[`A power of ${F(1,2)} means ${B('square root')}: a<sup>½</sup> = √a. Example: 64<sup>½</sup> = √64 = 8.`,`A power of ${F(1,3)} means ${B('cube root')}: 27<sup>⅓</sup> = ∛27 = 3.`,`For a power like ${F('m','n')}: take the root first, then the power. <span class="rule">a<sup>m/n</sup> = (ⁿ√a)<sup>m</sup></span>`,`Example: 8<sup>2/3</sup> = (∛8)<sup>2</sup> = 2<sup>2</sup> = 4.`],
   diag:'root',dsteps:3,
   ex:{q:`Evaluate 16<sup>3/4</sup>.`,steps:[`Bottom number 4 means the 4th root: ⁴√16 = 2 (because 2 × 2 × 2 × 2 = 16)`,`Top number 3 means cube it: 2<sup>3</sup>`,`16<sup>3/4</sup> = <b>8</b>`]},
   exam:['e2009p1q16'],practice:['p6']},
  {t:'Standard form: big numbers',img:'earth',cap:'The Sun is about 150 000 000 km from Earth. In standard form that is 1.5 × 10⁸ km.',
   notes:[`${B('Standard form')} is a short way to write very big or very small numbers.`,`<span class="rule">A × 10<sup>n</sup>, where A is at least 1 and less than 10</span>`,`For big numbers: put the decimal point after the first digit, then count how many places the point moved to the left. That count is n.`,`Example: 36 400 000 = 3.64 × 10<sup>7</sup> (the point moved 7 places).`,`45.7 × 10<sup>7</sup> is NOT standard form, because 45.7 is bigger than 10.`],
   diag:'stdform',dsteps:3,
   ex:{q:`Write 457 170 000 in standard form.`,steps:[`Put the point after the first digit: 4.5717 (drop the zeros at the end)`,`Count the jumps: the point moved 8 places to the left`,`457 170 000 = <b>4.5717 × 10<sup>8</sup></b>`]},
   exam:['e2009p1s2bi']},
  {t:'Standard form: small numbers',img:'cell',cap:'A plant cell is about 0.00005 m wide. In standard form that is 5 × 10⁻⁵ m.',
   notes:[`For numbers smaller than 1, the power of 10 is ${B('negative')}.`,`Move the point to the ${B('right')} until it is after the first digit that is not zero. Count the jumps, and put a minus sign on that count.`,`Example: 0.000309 = 3.09 × 10<sup>−4</sup> (4 jumps to the right).`,`To change back: 5 × 10<sup>−3</sup> = 0.005 (move the point 3 places to the left).`,`Multiplying: (3 × 10<sup>4</sup>) × (2 × 10<sup>3</sup>) = 6 × 10<sup>7</sup>. Multiply the front numbers and add the powers of 10.`],
   ex:{q:`Write 0.00 000 000 656 in standard form.`,steps:[`There are 8 zeros after the point, before the 6`,`Move the point to just after the 6: 6.56, which takes 9 jumps to the right`,`Jumps to the right give a negative power: −9`,`0.00 000 000 656 = <b>6.56 × 10<sup>−9</sup></b>`]},
   exam:['e2009p1s2bii']},
  {t:'What is a logarithm?',img:null,
   notes:[`A ${B('logarithm')} (log) answers one question: “What ${B('power')} do I need?”`,`${LOG(2,8)} = 3 because 2<sup>3</sup> = 8. So the log is the power.`,`<span class="rule">If b<sup>y</sup> = x, then ${LOG('b','x')} = y</span>`,`To find ${LOG(4,16)}, ask: 4 to what power is 16? 4<sup>2</sup> = 16, so the answer is 2.`,`The small number at the bottom is the ${B('base')}. Change the log into a power, then use the table of powers.`],
   diag:'logtri',dsteps:3,
   ex:{q:`Find the value of ${LOG(3,81)}.`,steps:[`Ask: 3 to what power is 81?`,`3 × 3 = 9, 9 × 3 = 27, 27 × 3 = 81. That is four 3s, so 3<sup>4</sup> = 81`,`${LOG(3,81)} = <b>4</b>`]},
   exam:['e2009p1q22','e2016p1q9','e2016p1q27'],practice:['p7']},
  {t:'Special logs and negative answers',img:'seismo',cap:'Earthquakes are measured on a log scale: each step up means about 10 times bigger shaking.',
   notes:[`${LOG('b','b')} = 1, because b<sup>1</sup> = b. Example: ${LOG(5,5)} = 1.`,`${LOG('b',1)} = 0, because b<sup>0</sup> = 1.`,`If there is no small number, the base is 10: log 10 = 1, log 100 = 2, log 1000 = 3.`,`For fractions the answer is ${B('negative')}: ${F(1,8)} = 2<sup>−3</sup>, so ${LOG(2,F(1,8))} = −3.`],
   ex:{q:`Evaluate ${LOG(2,F(1,8))}.`,steps:[`8 = 2<sup>3</sup>, so ${F(1,8)} = ${F(1,'2<sup>3</sup>')} = 2<sup>−3</sup>`,`So the power is −3`,`${LOG(2,F(1,8))} = <b>−3</b>`]},
   exam:['e2022p1q19'],practice:['p8']},
  {t:'Laws of logarithms',img:null,
   notes:[`<span class="rule">log (xy) = log x + log y</span> Times inside the log becomes ${B('plus')} outside.`,`<span class="rule">log (${F('x','y')}) = log x − log y</span> Divide inside the log becomes ${B('minus')} outside.`,`<span class="rule">log x<sup>n</sup> = n log x</span> The power comes down to the ${B('front')}.`,`Warning: ${F('log 8','log 2')} is NOT log 4. You cannot cancel inside logs. Use the third law instead.`],
   diag:'loglaw',dsteps:3,
   ex:{q:`Find the value of ${F('log 8','log 2')}.`,steps:[`8 = 2<sup>3</sup>, so log 8 = log 2<sup>3</sup> = 3 log 2`,`${F('log 8','log 2')} = ${F('3 log 2','log 2')}`,`Cancel log 2 from the top and the bottom: the answer is <b>3</b>`]},
   exam:['e2018p2q13']},
  {t:'Using log 2 and log 3',img:null,
   notes:[`Exams often give you log 2 and log 3 and ask for the log of a bigger number.`,`Step 1: break the number into 2s and 3s. For example 12 = 2 × 2 × 3 = 2<sup>2</sup> × 3, and 72 = 2<sup>3</sup> × 3<sup>2</sup>.`,`Step 2: use the laws: log (2<sup>2</sup> × 3) = 2 log 2 + log 3.`,`Step 3: put in the numbers you were given and work it out.`],
   ex:{q:`Given log 2 = 0.3010 and log 3 = 0.4771, find log 12.`,steps:[`12 = 2 × 2 × 3 = 2<sup>2</sup> × 3`,`log 12 = log 2<sup>2</sup> + log 3 = 2 log 2 + log 3`,`= 2(0.3010) + 0.4771 = 0.6020 + 0.4771`,`log 12 = <b>1.0791</b>`]},
   exam:['e2009p1s1b','e2010p1q32b']},
  {t:'Solving log equations',img:null,
   notes:[`To solve a log equation, change it into ${B('power form')}.`,`<span class="rule">${LOG('b','(something)')} = y  →  something = b<sup>y</sup></span>`,`Then solve the normal equation that is left.`,`Example: ${LOG(3,'x<sup>2</sup>')} = 2 → x<sup>2</sup> = 3<sup>2</sup> = 9 → x = 3.`],
   ex:{q:`Solve ${LOG(8,'(x + 1)')} = ${F(2,3)}.`,steps:[`Change to power form: x + 1 = 8<sup>2/3</sup>`,`8<sup>2/3</sup> = (∛8)<sup>2</sup> = 2<sup>2</sup> = 4`,`x + 1 = 4`,`x = 4 − 1 = <b>3</b>`]},
   exam:['e2010p2q3a','e2016p2q4']},
  {t:'Summary and exam tips',img:null,
   notes:[`${B('Laws of indices')}: multiply → add, divide → subtract, (bracket)<sup>n</sup> → multiply, a<sup>0</sup> = 1, a<sup>−n</sup> = ${F(1,'a<sup>n</sup>')}, a<sup>½</sup> = √a.`,`${B('Standard form')}: A × 10<sup>n</sup> with A from 1 up to 10. Big numbers give a positive n and small numbers give a negative n.`,`${B('Logs')}: a log is a power. Change logs into powers. log(xy) = log x + log y, log x<sup>n</sup> = n log x.`,`In the exam: read the key words (Evaluate, Simplify, Given, Solve), show every step in Part Two, and check your answer by putting it back into the question.`]}
 ]
};

/* ---------- Questions ---------- */
const Q={
 // Real national exam questions (exact year, paper and question number)
 e2009p1q16:{ref:'2009 · Paper 1 · Q16',real:true,q:`Given 64<sup>½</sup> = x, then x is`,o:['32','4','8','16'],a:2,why:`64<sup>½</sup> means √64. And 8 × 8 = 64, so x = 8. (32 is wrong: ½ does not mean divide by 2.)`,slide:6},
 e2009p1q22:{ref:'2009 · Paper 1 · Q22',real:true,q:`If ${LOG(3,9)} = x, find the value of x.`,o:['27','3','3<sup>9</sup>','2'],a:3,why:`Ask: 3 to what power is 9? 3<sup>2</sup> = 9, so x = 2.`,slide:9},
 e2016p1q9:{ref:'2016 · Paper 1 · Q9',real:true,q:`Find the value of ${LOG(4,16)}.`,o:['2','3','4','8'],a:0,why:`4 to what power is 16? 4<sup>2</sup> = 16, so the answer is 2.`,slide:9},
 e2016p1q27:{ref:'2016 · Paper 1 · Q27',real:true,q:`Find the value of ${LOG(2,16)}.`,o:['2','3','4','16'],a:2,why:`2 to what power is 16? 2 × 2 × 2 × 2 = 16, so 2<sup>4</sup> = 16 and the answer is 4.`,slide:9},
 e2016p1q20:{ref:'2016 · Paper 1 · Q20',real:true,q:`If 5P<sup>−3</sup> = 8 × 5<sup>−2</sup>, then the value of P is:`,o:[F(2,5),F(4,5),F(8,5),F(5,2)],a:3,why:`Divide by 5: P<sup>−3</sup> = 8 × 5<sup>−3</sup> = ${F(8,125)}. Turn it upside down: P<sup>3</sup> = ${F(125,8)}. Cube root: P = ${F(5,2)}.`,slide:5},
 e2022p1q19:{ref:'2022 · Paper 1 · Q19',real:true,q:`Evaluate ${LOG(2,F(1,8))}`,o:['−2','+2','+3','−3'],a:3,why:`${F(1,8)} = 2<sup>−3</sup>, so the power is −3.`,slide:10},
 e2018p2q13:{ref:'2018 · Paper 2 · Q13',real:true,q:`The value of ${F('log 8','log 2')} is equal to:`,o:['3','2','5','4'],a:0,why:`log 8 = log 2<sup>3</sup> = 3 log 2. So ${F('3 log 2','log 2')} = 3. (4 is a trap: you cannot do 8 ÷ 2 inside logs.)`,slide:11},
 e2016p2q4:{ref:'2016 · Paper 2 · Q4',real:true,q:`${LOG(3,'x<sup>2</sup>')} = 2 has x equal to`,o:['1','2','3','4'],a:2,why:`Power form: x<sup>2</sup> = 3<sup>2</sup> = 9, so x = 3.`,slide:13},
 // Part Two (structured) questions turned into choices, with the full working in every choice
 e2009p1s1b:{ref:'2009 · Paper 1 · Part Two · Question 1(b) · 5 marks',real:true,q:`Given log 2 = 0.3010 and log 3 = 0.4771, what is the value of log 12?`,o:[
   `log 12 = log 4 × log 3 = 0.6020 × 0.4771 = 0.2872`,`log 12 = log 2 + log 6 = 0.3010 + 0.4771 = 0.7781`,`log 12 = 2 log 2 + log 3 = 2(0.3010) + 0.4771 = 1.0791`,`log 12 = 2 log 2 + 2 log 3 = 0.6020 + 0.9542 = 1.5562`],a:2,
   why:`12 = 2<sup>2</sup> × 3, so log 12 = 2 log 2 + log 3 = 0.6020 + 0.4771 = 1.0791. Times inside a log becomes plus, not times.`,slide:12},
 e2010p1q32b:{ref:'2010 · Paper 1 · Q32(b)',real:true,q:`If log 2 = 0.301 and log 3 = 0.477, what is the approximate value of log 72?`,o:[
   `72 = 2<sup>2</sup> × 3<sup>3</sup>, so log 72 = 2(0.301) + 3(0.477) = 2.033`,`72 = 2<sup>3</sup> × 3<sup>2</sup>, so log 72 = 3(0.301) + 2(0.477) = 1.857`,`72 = 8 × 9, so log 72 = 0.903 × 0.954 = 0.861`,`72 = 2<sup>3</sup> × 3<sup>2</sup>, so log 72 = 3 + 0.301 + 2 + 0.477 = 5.778`],a:1,
   why:`72 = 8 × 9 = 2<sup>3</sup> × 3<sup>2</sup>. log 72 = 3 log 2 + 2 log 3 = 0.903 + 0.954 = 1.857.`,slide:12},
 e2010p2q3a:{ref:'2010 · Paper 2 · Question 3(a) · 3 marks',real:true,q:`Solve for x: ${LOG(8,'(x + 1)')} = ${F(2,3)}`,o:[
   `x + 1 = 8 × ${F(2,3)} = ${F(16,3)}, so x = ${F(13,3)}`,`x + 1 = 8<sup>2/3</sup> = (∛8)<sup>2</sup> = 4, so x = 5`,`x + 1 = 8<sup>3/2</sup> ≈ 22.6, so x ≈ 21.6`,`x + 1 = 8<sup>2/3</sup> = (∛8)<sup>2</sup> = 4, so x = 3`],a:3,
   why:`Power form: x + 1 = 8<sup>2/3</sup> = 2<sup>2</sup> = 4. Then subtract 1: x = 3.`,slide:13},
 e2009p1s2bi:{ref:'2009 · Paper 1 · Part Two · Question 2(b)(i) · 2 marks',real:true,q:`Write 457 170 000 in standard form.`,o:[`45.717 × 10<sup>7</sup>`,`4.5717 × 10<sup>8</sup>`,`4.5717 × 10<sup>−8</sup>`,`4.5717 × 10<sup>9</sup>`],a:1,
   why:`Put the point after the first digit: 4.5717. The point moved 8 places to the left, so the answer is 4.5717 × 10<sup>8</sup>. (45.717 is not between 1 and 10.)`,slide:7},
 e2009p1s2bii:{ref:'2009 · Paper 1 · Part Two · Question 2(b)(ii) · 2 marks',real:true,q:`Write 0.00 000 000 656 in standard form.`,o:[`6.56 × 10<sup>−8</sup>`,`6.56 × 10<sup>9</sup>`,`6.56 × 10<sup>−9</sup>`,`6.56 × 10<sup>−10</sup>`],a:2,
   why:`Move the point 9 places to the right to get 6.56. A small number gives a negative power: 6.56 × 10<sup>−9</sup>.`,slide:8},
 // Practice (test your understanding)
 p1:{ref:'Test your understanding',q:`What is 2<sup>4</sup>?`,o:['8','16','6','24'],a:1,why:`2<sup>4</sup> = 2 × 2 × 2 × 2 = 16. It is not 2 × 4 = 8.`,slide:0},
 p2:{ref:'Test your understanding',q:`Which one is equal to 64?`,o:['2<sup>5</sup>','4<sup>3</sup>','8<sup>3</sup>','6<sup>4</sup>'],a:1,why:`4<sup>3</sup> = 4 × 4 × 4 = 64. (64 is also 2<sup>6</sup> and 8<sup>2</sup>.)`,slide:1},
 p3:{ref:'Test your understanding',q:`Simplify x<sup>4</sup> × x<sup>3</sup>.`,o:['x<sup>12</sup>','2x<sup>7</sup>','x<sup>7</sup>','x<sup>1</sup>'],a:2,why:`Multiply means add the indices: 4 + 3 = 7, so the answer is x<sup>7</sup>.`,slide:2},
 p4:{ref:'Test your understanding',q:`Simplify y<sup>9</sup> ÷ y<sup>3</sup>.`,o:['y<sup>3</sup>','y<sup>6</sup>','y<sup>12</sup>','y<sup>27</sup>'],a:1,why:`Divide means subtract the indices: 9 − 3 = 6, so the answer is y<sup>6</sup>.`,slide:3},
 p5:{ref:'Test your understanding',q:`Simplify (2x<sup>3</sup>)<sup>2</sup>.`,o:['2x<sup>6</sup>','4x<sup>5</sup>','4x<sup>6</sup>','2x<sup>5</sup>'],a:2,why:`Square everything inside the bracket: 2<sup>2</sup> = 4 and (x<sup>3</sup>)<sup>2</sup> = x<sup>6</sup>, so the answer is 4x<sup>6</sup>.`,slide:4},
 p6:{ref:'Test your understanding',q:`Evaluate 27<sup>⅓</sup>.`,o:['9','3','81','13.5'],a:1,why:`The power ⅓ means cube root. 3 × 3 × 3 = 27, so the answer is 3.`,slide:6},
 p7:{ref:'Test your understanding',q:`Find ${LOG(5,125)}.`,o:['25','3','5','2'],a:1,why:`5<sup>3</sup> = 125, so the answer is 3.`,slide:9},
 p8:{ref:'Test your understanding',q:`Evaluate log 1000 (base 10).`,o:['100','3','10','2'],a:1,why:`10<sup>3</sup> = 1000, so log 1000 = 3.`,slide:10}
};

/* ---------- Prediction tests (real exam questions with the numbers changed) ---------- */
const PRED={
 m1:{title:'Prediction test: Indices, standard form and logarithms',minutes:25,versions:[
  [ // Version A
   {from:'2009 · Paper 1 · Q16',q:`Given 81<sup>½</sup> = x, then x is`,o:['40.5','9','3','27'],a:1,why:`81<sup>½</sup> = √81 = 9.`,slide:6},
   {from:'2009 · Paper 1 · Q22',q:`If ${LOG(2,32)} = x, find the value of x.`,o:['16','2<sup>5</sup>','5','6'],a:2,why:`2<sup>5</sup> = 32, so x = 5.`,slide:9},
   {from:'2016 · Paper 1 · Q27',q:`Find the value of ${LOG(3,81)}.`,o:['3','27','9','4'],a:3,why:`3<sup>4</sup> = 81, so the answer is 4.`,slide:9},
   {from:'2022 · Paper 1 · Q19',q:`Evaluate ${LOG(2,F(1,16))}`,o:['4','−4','−2',F(1,4)],a:1,why:`${F(1,16)} = 2<sup>−4</sup>, so the answer is −4.`,slide:10},
   {from:'2018 · Paper 2 · Q13',q:`The value of ${F('log 27','log 3')} is equal to:`,o:['9','24','3',F(1,3)],a:2,why:`log 27 = log 3<sup>3</sup> = 3 log 3, so the answer is 3.`,slide:11},
   {from:'2016 · Paper 1 · Q20',q:`If 4P<sup>−2</sup> = 9 × 4<sup>−1</sup>, then P is:`,o:[F(3,4),F(9,16),F(4,3),F(16,9)],a:2,why:`Divide by 4: P<sup>−2</sup> = 9 × 4<sup>−2</sup> = ${F(9,16)}. Turn it upside down: P<sup>2</sup> = ${F(16,9)}. Square root: P = ${F(4,3)}.`,slide:5},
   {from:'2009 · Paper 1 · Part Two Q2(b)(i)',q:`Write 36 400 000 in standard form.`,o:['36.4 × 10<sup>6</sup>','3.64 × 10<sup>6</sup>','3.64 × 10<sup>7</sup>','3.64 × 10<sup>−7</sup>'],a:2,why:`3.64, with the point moved 7 places, gives 3.64 × 10<sup>7</sup>.`,slide:7},
   {from:'2009 · Paper 1 · Part Two Q2(b)(ii)',q:`Write 0.0000072 in standard form.`,o:['7.2 × 10<sup>−5</sup>','7.2 × 10<sup>−6</sup>','72 × 10<sup>−7</sup>','7.2 × 10<sup>6</sup>'],a:1,why:`Move the point 6 places to the right to get 7.2, so the answer is 7.2 × 10<sup>−6</sup>.`,slide:8},
   {from:'2009 · Paper 1 · Part Two Q1(b)',q:`Given log 2 = 0.3010 and log 3 = 0.4771, find log 18.`,o:[`log 18 = 2 log 2 + log 3 = 0.6020 + 0.4771 = 1.0791`,`log 18 = log 2 + 2 log 3 = 0.3010 + 0.9542 = 1.2552`,`log 18 = log 2 × 2 log 3 = 0.3010 × 0.9542 = 0.2872`,`log 18 = log 2 + log 3 = 0.3010 + 0.4771 = 0.7781`],a:1,why:`18 = 2 × 3<sup>2</sup>, so log 18 = log 2 + 2 log 3 = 1.2552.`,slide:12},
   {from:'2010 · Paper 2 · Q3(a)',q:`Solve ${LOG(4,'(x − 1)')} = ${F(3,2)}`,o:[`x − 1 = 4<sup>3/2</sup> = (√4)<sup>3</sup> = 8, so x = 7`,`x − 1 = 4 × ${F(3,2)} = 6, so x = 7`,`x − 1 = 4<sup>3/2</sup> = (√4)<sup>3</sup> = 8, so x = 9`,`x − 1 = 4<sup>2/3</sup> ≈ 2.5, so x ≈ 3.5`],a:2,why:`Power form: x − 1 = 4<sup>3/2</sup> = 2<sup>3</sup> = 8, so x = 8 + 1 = 9.`,slide:13}
  ],
  [ // Version B (the student gets this one after leaving the app too many times)
   {from:'2009 · Paper 1 · Q16',q:`Given 49<sup>½</sup> = x, then x is`,o:['24.5','7','2401','14'],a:1,why:`49<sup>½</sup> = √49 = 7.`,slide:6},
   {from:'2009 · Paper 1 · Q22',q:`If ${LOG(5,25)} = x, find the value of x.`,o:['5','20','2','125'],a:2,why:`5<sup>2</sup> = 25, so x = 2.`,slide:9},
   {from:'2016 · Paper 1 · Q27',q:`Find the value of ${LOG(2,64)}.`,o:['32','8','4','6'],a:3,why:`2<sup>6</sup> = 64, so the answer is 6.`,slide:9},
   {from:'2022 · Paper 1 · Q19',q:`Evaluate ${LOG(3,F(1,9))}`,o:['2','−3','−2',F(1,3)],a:2,why:`${F(1,9)} = 3<sup>−2</sup>, so the answer is −2.`,slide:10},
   {from:'2018 · Paper 2 · Q13',q:`The value of ${F('log 16','log 2')} is equal to:`,o:['8','4','14','2'],a:1,why:`log 16 = log 2<sup>4</sup> = 4 log 2, so the answer is 4.`,slide:11},
   {from:'2016 · Paper 1 · Q20',q:`If 3P<sup>−2</sup> = 4 × 3<sup>−1</sup>, then P is:`,o:[F(2,3),F(3,2),F(4,9),F(9,4)],a:1,why:`Divide by 3: P<sup>−2</sup> = 4 × 3<sup>−2</sup> = ${F(4,9)}. Turn it upside down: P<sup>2</sup> = ${F(9,4)}. Square root: P = ${F(3,2)}.`,slide:5},
   {from:'2009 · Paper 1 · Part Two Q2(b)(i)',q:`Write 504 000 000 in standard form.`,o:['50.4 × 10<sup>7</sup>','5.04 × 10<sup>8</sup>','5.04 × 10<sup>6</sup>','5.04 × 10<sup>−8</sup>'],a:1,why:`5.04, with the point moved 8 places, gives 5.04 × 10<sup>8</sup>.`,slide:7},
   {from:'2009 · Paper 1 · Part Two Q2(b)(ii)',q:`Write 0.000309 in standard form.`,o:['3.09 × 10<sup>−3</sup>','309 × 10<sup>−6</sup>','3.09 × 10<sup>4</sup>','3.09 × 10<sup>−4</sup>'],a:3,why:`Move the point 4 places to the right to get 3.09, so the answer is 3.09 × 10<sup>−4</sup>.`,slide:8},
   {from:'2009 · Paper 1 · Part Two Q1(b)',q:`Given log 2 = 0.3010 and log 3 = 0.4771, find log 24.`,o:[`log 24 = 3 log 2 × log 3 = 0.9030 × 0.4771 = 0.4308`,`log 24 = log 2 + 3 log 3 = 0.3010 + 1.4313 = 1.7323`,`log 24 = 3 log 2 + log 3 = 0.9030 + 0.4771 = 1.3801`,`log 24 = 2 log 2 + 2 log 3 = 0.6020 + 0.9542 = 1.5562`],a:2,why:`24 = 2<sup>3</sup> × 3, so log 24 = 3 log 2 + log 3 = 1.3801.`,slide:12},
   {from:'2010 · Paper 2 · Q3(a)',q:`Solve ${LOG(9,'(x + 2)')} = ${F(1,2)}`,o:[`x + 2 = 9 × ${F(1,2)} = 4.5, so x = 2.5`,`x + 2 = 9<sup>½</sup> = 3, so x = 1`,`x + 2 = 9<sup>½</sup> = 3, so x = 5`,`x + 2 = 9<sup>2</sup> = 81, so x = 79`],a:1,why:`Power form: x + 2 = 9<sup>½</sup> = 3, so x = 3 − 2 = 1.`,slide:13}
  ]]}
};

/* ---------- Real past paper: Maths 2016 Paper 1, Part One (30 multiple choice) ---------- */
const PAST=[{id:'m2016p1',subject:'maths',title:'Maths 2016 · Paper 1 · Part One',minutes:60,note:'Part One of the real 2016 paper. Each question carries 2 marks.',qs:[
 {n:1,q:`Which of the following is equivalent to ...?`,o:[F(15,30),F(9,27),F(11,22),F(10,25)],a:null,skip:'The printed paper is missing the fraction in this question, so it is not marked.'},
 {n:2,q:`The value of √(3 + 1) is`,o:['4','2','√2','3'],a:1,why:`√(3 + 1) = √4 = 2.`},
 {n:3,q:`The probability of having a wedding in a month beginning with M is`,o:[F(1,7),F(7,12),F(1,6),F(2,7)],a:2,why:`Two months begin with M (March and May) out of 12: ${F(2,12)} = ${F(1,6)}.`},
 {n:4,q:`$ 480 is divided in the ratio 4 : 6 : 14. The largest amount is`,o:['$ 300','$ 240','$ 250','$ 280'],a:3,why:`4 + 6 + 14 = 24 parts. Largest = ${F(14,24)} × 480 = $ 280.`},
 {n:5,q:`Evaluate [ 5 + 2(6 ÷ 2) − 4 ]`,o:['5','6','7','8'],a:2,why:`Brackets first: 6 ÷ 2 = 3. Then 2 × 3 = 6. Then 5 + 6 − 4 = 7.`},
 {n:6,q:`Given the data 1, 3, 2, 4, 8, 9, 2, the sum of the median and mode is:`,o:['8','3','5','27'],a:2,why:`In order: 1, 2, 2, 3, 4, 8, 9. Median = 3 and mode = 2, so 3 + 2 = 5.`},
 {n:7,q:`The angles of a quadrilateral are x°, 2x°, 2x, x. What is the value of x?`,o:['360°','30°','90°','60°'],a:3,why:`The angles add to 360°: 6x = 360, so x = 60°.`},
 {n:8,q:`The mean height of four people is 1.4 m. If a fifth person, 1.75 m high, joins the group, what is the mean height of the five people?`,o:['1.57 m','1.47 m','1.63 m','1.30 m'],a:1,why:`Total = 4 × 1.4 = 5.6. New total = 5.6 + 1.75 = 7.35. Mean = 7.35 ÷ 5 = 1.47 m.`},
 {n:9,q:`Find the value of ${LOG(4,16)}.`,o:['2','3','4','8'],a:0,why:`4<sup>2</sup> = 16, so the answer is 2.`,topic:'m1',slide:9},
 {n:10,q:`20% of $ 850 is:`,o:['20','170','850','425'],a:1,why:`${F(20,100)} × 850 = 170.`},
 {n:11,q:`The value of ${F(3,5)} ÷ ${F(2,5)} is`,o:[F(9,10),F(10,9),F(6,15),F(2,5)],a:null,skip:`The correct answer, ${F(3,2)}, is not one of the printed choices, so this question is not marked.`},
 {n:12,q:`In the right-angled triangle with sides 3, 4 and 5 (hypotenuse 5), cos φ is equal to (φ is the angle between the sides 5 and 4):`,o:[F(4,5),F(3,4),F(3,5),F(3,8)],a:0,why:`cos = adjacent ÷ hypotenuse = ${F(4,5)}.`},
 {n:13,q:`The value of φ in cos²φ = sin²φ can be:`,o:['0','1','tan²φ','45'],a:3,why:`cos 45° = sin 45°, so φ = 45°.`},
 {n:14,q:`The derivative of sin φ is`,o:['cos φ','tan φ','sin φ','cot φ'],a:0,why:`d/dx (sin x) = cos x.`},
 {n:15,q:`If f(x) = cos 3x, then f′(x) is`,o:['sin x','sin 3x','−3 sin 3x','−sin x'],a:2,why:`d/dx (cos 3x) = −3 sin 3x (chain rule).`},
 {n:16,q:`4(x + 3) = 3(3x − 1). Find x.`,o:['−3','12','3','1'],a:2,why:`4x + 12 = 9x − 3, so 15 = 5x and x = 3.`},
 {n:17,q:`What is the sum of the roots of the equation 2x² − 6x + 4 = 0?`,o:['−4','+1','2','3'],a:3,why:`Sum of roots = −b ÷ a = 6 ÷ 2 = 3. (The roots are 1 and 2.)`},
 {n:18,q:`45 minutes expressed as a fraction of one hour is:`,o:[F(1,60),F(1,45),F(3,4),F(4,5)],a:2,why:`${F(45,60)} = ${F(3,4)}.`},
 {n:19,q:`0.5 × 0.2 equals`,o:['0.001','0.01','10','0.1'],a:3,why:`5 × 2 = 10, and there are 2 decimal places, so the answer is 0.10 = 0.1.`},
 {n:20,q:`If 5P<sup>−3</sup> = 8 × 5<sup>−2</sup>, then the value of P is:`,o:[F(2,5),F(4,5),F(8,5),F(5,2)],a:3,why:`P<sup>−3</sup> = ${F(8,125)}, so P<sup>3</sup> = ${F(125,8)} and P = ${F(5,2)}.`,topic:'m1',slide:5},
 {n:21,q:`If x = 2y − 1 and 2x = 3y + 2, then x equals to:`,o:['−9','−4','4','7'],a:3,why:`2(2y − 1) = 3y + 2, so 4y − 2 = 3y + 2 and y = 4. Then x = 2(4) − 1 = 7.`},
 {n:22,q:`${F(36,'x')} = 12 is true when the value of x is:`,o:['3','12','36','18'],a:0,why:`36 ÷ 3 = 12, so x = 3.`},
 {n:23,q:`If m = 2n − t, find the value of n when m = 11 and t = 3.`,o:['4','7','8','14'],a:1,why:`11 = 2n − 3, so 2n = 14 and n = 7.`},
 {n:24,q:`The number of subsets of {a, b, c} is`,o:['3','4','9','8'],a:3,why:`A set with 3 elements has 2<sup>3</sup> = 8 subsets.`},
 {n:25,q:`The determinant of the matrix (7  −7 / 2  0) is`,o:['−14','14','0','7'],a:1,why:`(7 × 0) − (−7 × 2) = 0 + 14 = 14.`},
 {n:26,q:`Given f(x) = 7x + 12, find f(−3)`,o:['33','12','−9','21'],a:2,why:`7(−3) + 12 = −21 + 12 = −9.`},
 {n:27,q:`Find the value of ${LOG(2,16)}`,o:['2','3','4','16'],a:2,why:`2<sup>4</sup> = 16, so the answer is 4.`,topic:'m1',slide:9},
 {n:28,q:`If a six-sided die is rolled, find the probability of getting a 2`,o:[F(6,6),F(1,6),F(2,12),'0'],a:1,why:`There is one 2 out of 6 sides: ${F(1,6)}.`},
 {n:29,q:`Find ∫₀² 3x² dx`,o:['4','8','12','6'],a:1,why:`[x³] from 0 to 2 = 8 − 0 = 8.`},
 {n:30,q:`The value of (2√2)² is`,o:['2','4','8','4√2'],a:2,why:`(2√2)² = 4 × 2 = 8.`}
]}];
