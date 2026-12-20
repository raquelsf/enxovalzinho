{
const $=i=>document.getElementById(i),DIA=864e5;
const E=(x,y,a,b=a)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`;
// corpo com luz vindo da esquerda: sombra embaixo, cor clara deslocada e recortada
const C=(id,d,cor,som,dentro='')=>`<clipPath id="k-${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${som}"/><g clip-path="url(#k-${id})"><path d="${d}" fill="${cor}" transform="translate(-14 -9)"/>${dentro}</g>`;
const brilho=(x,y,r=-30)=>`<ellipse cx="${x}" cy="${y}" rx="17" ry="8" fill="#fff" opacity=".4" transform="rotate(${r} ${x} ${y})"/>`;
const folha=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M0 0Q16-32 60-24Q44 12 0 0Z" fill="#4e8b3a"/><path d="M4-2Q28-12 54-22" stroke="#2f6325" stroke-width="3" fill="none"/></g>`;
const cabo=(x,y,d='q2-16 10-24')=>`<path d="M${x} ${y}${d}" stroke="#6b4423" stroke-width="8" fill="none" stroke-linecap="round"/>`;
const pts=(l,f,r=4)=>l.map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.4}" fill="${f}"/>`).join('');
const anel=(n,x,y,r,f,k=4)=>Array.from({length:n},(_,i)=>{const a=i/n*360;return`<ellipse cx="${x}" cy="${y-r}" rx="${k}" ry="${k*1.8}" fill="${f}" transform="rotate(${a} ${x} ${y})"/>`}).join('');
const PERA='M120 40C146 40 146 78 158 104C176 130 186 150 180 172C172 204 146 212 120 212C94 212 68 204 60 172C54 150 64 130 82 104C94 78 94 40 120 40Z';
const A={
papoula:()=>C('papoula','M64 130C60 84 104 62 142 72C186 84 188 140 160 172C130 202 68 184 64 130Z','#5b6b8c','#3a4763',pts([[96,110],[124,96],[150,116],[104,142],[132,134],[156,148],[122,166]],'#3a4763',6)),
gergelim:()=>C('gergelim','M120 44C150 84 172 120 168 156C164 190 142 206 120 206C98 206 76 190 72 156C68 120 90 84 120 44Z','#f3dfb0','#d3b373','<path d="M110 90Q92 130 98 170" stroke="#d3b373" stroke-width="5" fill="none"/>'),
lentilha:()=>C('lentilha',E(120,136,86,52),'#d98a3d','#a85f21',`<path d="M40 136Q120 168 200 136" stroke="#a85f21" stroke-width="5" fill="none"/>`)+brilho(86,112),
mirtilo:()=>C('mirtilo',E(120,134,78),'#4f6fc0','#2f4688')+`<path d="M120 76l9 15 17-4-5 17 14 10-17 6-1 17-17-8-17 8-1-17-17-6 14-10-5-17 17 4Z" fill="#22356b"/>`+brilho(74,122,-60),
framboesa:()=>{const l=[[120,192],[94,174],[146,174],[120,166],[76,146],[106,144],[136,144],[164,146],[66,116],[92,114],[120,116],[148,114],[174,116],[82,90],[108,88],[134,88],[158,90]];return l.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="20" fill="#a81f4c"/><circle cx="${x-3}" cy="${y-3}" r="16" fill="#df4577"/><circle cx="${x-8}" cy="${y-8}" r="4" fill="#fff" opacity=".5"/>`).join('')+folha(120,78,20,.8)+folha(120,78,-130,.8)+cabo(120,76)},
uva:()=>cabo(120,66)+C('uva',E(120,138,62,76),'#8a4fa8','#5b2c75')+brilho(94,102),
morango:()=>C('morango','M120 208C80 186 48 136 58 96C66 70 100 70 120 80C140 70 174 70 182 96C192 136 160 186 120 208Z','#e5382f','#a81d20',pts([[86,110],[116,106],[150,110],[98,136],[130,134],[158,136],[110,162],[138,160],[122,186]],'#ffd98a',3.5))+folha(120,80,10,.9)+folha(120,80,-150,.9)+folha(120,82,-60,.7)+cabo(120,76),
ameixa:()=>cabo(120,70)+C('ameixa',E(120,136,76,72),'#8e3567','#5c1c42','<path d="M120 62Q92 130 118 208" stroke="#5c1c42" stroke-width="5" fill="none"/>')+brilho(78,108)+folha(126,56,10,.8),
limao:()=>C('limao','M120 58C130 58 132 68 144 72C180 82 194 110 190 142C186 180 154 202 120 202C86 202 54 180 50 142C46 110 60 82 96 72C108 68 110 58 120 58Z','#8cc63f','#5b9427',pts([[84,120],[110,150],[140,124],[96,176],[150,164]],'#5b9427',2.5))+brilho(84,104),
kiwi:()=>C('kiwi',E(120,132,82,76),'#8a6238','#60401f')+`<path d="${E(120,132,70,64)}" fill="#8fc440"/><path d="${E(120,132,46,42)}" fill="#b5dc6c"/><path d="${E(120,132,20,17)}" fill="#f6f4d8"/>`+anel(16,120,132,34,'#2b2a1c',3),
maca:()=>cabo(120,84)+C('maca','M120 84C140 64 186 68 190 118C194 168 158 208 138 206C128 205 126 202 120 202C114 202 112 205 102 206C82 208 46 168 50 118C54 68 100 64 120 84Z','#e0392f','#a31d22')+brilho(80,108)+folha(126,66,0,.9),
goiaba:()=>C('goiaba',E(120,132,80,76),'#b9cf55','#86a133')+`<path d="${E(120,132,66,62)}" fill="#f6a39a"/><path d="${E(120,132,40,36)}" fill="#ee7f7c"/>`+anel(12,120,132,26,'#fbe9c0',4)+pts([[112,130],[128,134]],'#fbe9c0',4),
pera:()=>cabo(120,44)+C('pera',PERA,'#c3cf4a','#8f9e2a',pts([[96,150],[120,170],[144,150],[104,186],[138,188]],'#8f9e2a',2.5))+brilho(88,140,-60)+folha(124,30,10,.8),
pitaia:()=>C('pitaia',E(120,134,66,80),'#ea4b8b','#b02462')+[[70,120,-40],[96,84,-20],[144,84,30],[172,120,50],[88,166,-30],[152,166,40],[120,130,5]].map(([x,y,a])=>`<path d="M-12 10Q-8-20 0-34Q10-18 12 10Q0 18-12 10Z" fill="#7dbb4c" transform="translate(${x} ${y}) rotate(${a})"/>`).join(''),
carambola:()=>{const p=(R,q)=>Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,k=i%2?q:R;return`${(120+Math.cos(a)*k).toFixed(1)} ${(132+Math.sin(a)*k).toFixed(1)}`}).join('L');return`<path d="M${p(88,46)}Z" fill="#c9971a" stroke="#c9971a" stroke-width="16" stroke-linejoin="round"/><path d="M${p(80,40)}Z" fill="#ffd83d" stroke="#ffd83d" stroke-width="14" stroke-linejoin="round"/><path d="M${p(46,20)}Z" fill="#fff0a0"/>`+anel(5,120,132,18,'#8a5a1c',4)},
banana:()=>C('banana','M66 50C58 120 92 178 172 186C196 188 206 176 200 166C150 152 110 118 94 50C90 40 68 38 66 50Z','#ffd534','#d29a14','<path d="M78 54C82 116 118 164 196 178" stroke="#d29a14" stroke-width="4" fill="none"/>')+`<path d="M64 54l2-22 20-4 8 24Z" fill="#7a5a1e"/><circle cx="198" cy="176" r="8" fill="#5b3f14"/>`,
manga:()=>cabo(96,70)+C('manga','M92 66C134 44 196 84 198 140C200 190 154 210 112 202C66 194 42 160 46 122C48 94 66 76 92 66Z','#f6a52b','#cf6a1b',`<ellipse cx="80" cy="104" rx="56" ry="46" fill="#e2502d" opacity=".75"/>`)+brilho(88,100)+folha(104,50,6,.9),
roma:()=>C('roma',E(120,140,76,70),'#d2353b','#931a2b')+`<path d="M100 80l-6-32 16 12 10-18 10 18 16-12-6 32Z" fill="#b52832"/>`+brilho(82,118),
cacau:()=>cabo(120,52)+C('cacau','M120 46C160 60 180 100 176 140C172 180 146 204 120 214C94 204 68 180 64 140C60 100 80 60 120 46Z','#e0812b','#a34f15','<path d="M120 46V214M96 60Q72 130 100 206M144 60Q168 130 140 206" stroke="#a34f15" stroke-width="6" fill="none"/>'),
abacate:()=>C('abacate',PERA,'#4f7d35','#2f5420')+`<path d="${PERA}" fill="#dbe58a" transform="translate(16 18) scale(.865)"/><circle cx="120" cy="158" r="32" fill="#6a3f1f"/><circle cx="115" cy="153" r="25" fill="#93602f"/>`,
papaia:()=>C('papaia','M120 38C152 44 182 104 178 152C174 194 148 212 120 212C92 212 66 194 62 152C58 104 88 44 120 38Z','#f4a62c','#c9741c',`<ellipse cx="126" cy="54" rx="52" ry="42" fill="#8eb244" opacity=".8"/>`)+brilho(90,130,-70)+cabo(120,42,'v-12'),
coco:()=>C('coco',E(120,134,78),'#8f6138','#5d3a1c',[-60,-30,0,30,60].map(k=>`<path d="M${120+k} 50Q${120+k*1.5} 134 ${120+k} 214" stroke="#5d3a1c" stroke-width="3" fill="none"/>`).join(''))+pts([[104,104],[136,104],[120,128]],'#2e1a0a',8),
cantalupo:()=>cabo(120,64)+C('cantalupo',E(120,136,80,76),'#d9b673','#a8834a',[-48,-16,16,48].map(k=>`<path d="M120 60Q${120+k*2.2} 136 120 212" stroke="#f4e4bd" stroke-width="4" fill="none"/>`).join('')+[100,136,172].map(y=>`<path d="M36 ${y}Q120 ${y+22} 204 ${y}" stroke="#f4e4bd" stroke-width="4" fill="none"/>`).join('')),
abacaxi:()=>[-58,-34,-12,12,34,58].map(a=>`<path d="M-10 0Q-12-40 0-72Q12-40 10 0Z" fill="${a%4?'#3f7d35':'#58a046'}" transform="translate(120 92) rotate(${a})"/>`).join('')+C('abacaxi',E(120,150,56,66),'#f0ae2e','#bd7717',[-120,-84,-48,-12,24,60,96].map(k=>`<path d="M${60+k} 80l140 140M${180-k} 80l-140 140" stroke="#bd7717" stroke-width="4"/>`).join('')),
melao:()=>cabo(44,120,'q-10-8-16-18')+C('melao',E(122,136,86,64),'#ffd83a','#d7a318',[92,114,136,158,180].map(y=>`<path d="M36 136Q122 ${136+(y-136)*2} 208 136" stroke="#d7a318" stroke-width="4" fill="none"/>`).join(''))+brilho(84,100),
formosa:()=>C('formosa',E(120,132,62,88),'#e9932a','#b9641a')+`<path d="${E(120,132,50,75)}" fill="#f9783c"/><path d="${E(120,134,22,50)}" fill="#ffc08a"/>`+pts([[114,100],[126,108],[112,122],[128,128],[114,142],[126,150],[118,166]],'#26302a',5),
melancia:()=>cabo(120,62)+C('melancia',E(120,136,86,76),'#5fa845','#35702c',[-84,-42,0,42,84].map(k=>`<path d="M120 58Q${120+k*1.5} 136 120 214" stroke="#245420" stroke-width="10" fill="none"/>`).join('')),
jaca:()=>cabo(120,48)+C('jaca','M120 44C166 48 190 96 184 146C178 190 150 214 120 214C90 214 62 190 56 146C50 96 74 48 120 44Z','#b5b945','#7d8428',Array.from({length:56},(_,i)=>{const L=Math.floor(i/7),x=54+(i%7)*23+(L%2?11:0),y=58+L*21;return`<path d="M${x-7} ${y+6}l7-12 7 12Z" fill="#7d8428"/>`}).join(''))};
const desenho=k=>`<svg viewBox="0 0 240 240" role="img" aria-label="${'Desenho de fruta'}"><ellipse cx="124" cy="213" rx="74" ry="9" fill="#2a1710" opacity=".18"/>${A[k]()}</svg>`;
// semana: [desenho, nome com artigo, comprimento em cm, peso em g, p10, p90]
const S={4:['papoula','uma semente de papoula',.1],5:['gergelim','uma semente de gergelim',.2],6:['lentilha','uma lentilha',.4],7:['mirtilo','um mirtilo',1.1],8:['framboesa','uma framboesa',1.6,1],9:['uva','uma uva',2.3,2],10:['morango','um morango',3.1,4],11:['ameixa','uma ameixa',4.1,7],12:['limao','um limão',5.4,14],13:['kiwi','um kiwi',7.4,23],14:['maca','uma maçã',8.7,43],15:['goiaba','uma goiaba',10.1,70],16:['pera','uma pera',11.6,100],17:['pitaia','uma pitaia',13,140],18:['carambola','uma carambola',14.2,190],19:['banana','uma banana-prata',15.3,240],
20:['manga','uma manga',25.6,331,275,387],21:['roma','uma romã',26.7,399,331,467],22:['cacau','um cacau',27.8,478,398,559],23:['abacate','um abacate',28.9,568,471,665],24:['papaia','um mamão papaia',30,670,556,784],25:['coco','um coco seco',34.6,785,652,918],26:['cantalupo','um melão cantalupo',35.6,913,758,1068],27:['cantalupo','um melão cantalupo',36.6,1055,876,1234],28:['abacaxi','um abacaxi',37.6,1210,1004,1416],29:['abacaxi','um abacaxi',38.6,1379,1145,1613],30:['abacaxi','um abacaxi',39.9,1559,1294,1824],31:['melao','um melão amarelo',41.1,1751,1453,2049],32:['melao','um melão amarelo',42.4,1953,1621,2285],33:['melao','um melão amarelo',43.7,2162,1794,2530],34:['formosa','um mamão formosa',45,2377,1973,2781],35:['formosa','um mamão formosa',46.2,2595,2154,3036],36:['formosa','um mamão formosa',47.4,2813,2335,3291],37:['melancia','uma melancia pequena',48.6,3028,2513,3543],38:['melancia','uma melancia pequena',49.8,3236,2686,3786],39:['melancia','uma melancia pequena',50.7,3435,2851,4019],40:['jaca','uma jaca pequena',51.2,3619,3004,4234]};
const FASE=[[10,'Está tudo começando: coração, cérebro, braços e pernas se formam nesta etapa. No fim da 10ª semana, o embrião passa a ser chamado de feto.'],[13,'O rosto ganha forma, as unhas aparecem e o bebê já abre e fecha as mãos e a boca.'],[15,'O bebê começa a se mexer e ganha uma penugem fininha, o lanugo. Ainda é cedo para você sentir.'],[18,'Os movimentos ficam mais fortes e você pode começar a sentir. Na primeira gravidez, costuma demorar um pouco mais. A audição também está começando.'],[21,'Uma camada esbranquiçada, o vérnix, cobre e protege a pele. O bebê já engole e consegue chupar o dedo.'],[24,'Sobrancelhas e cílios aparecem, e a medula óssea começa a produzir células do sangue.'],[27,'O bebê está mais ativo, acumula gordura e começa a formar os saquinhos de ar dos pulmões.'],[29,'Os olhos se abrem e ele já pisca.'],[36,'É a fase de ganhar peso mais rápido. Cérebro e sistema nervoso amadurecem, e ele treina a respiração com o líquido amniótico.'],[99,'O bebê está a termo e o parto pode acontecer a qualquer momento. Passou de 40 semanas? Siga o acompanhamento combinado no pré-natal.']];
const br=(x,d=0)=>x.toLocaleString('pt-BR',{minimumFractionDigits:0,maximumFractionDigits:d});
const comp=s=>{const c=S[s][2];return s===4?'até 2 mm':c<1?br(c*10)+' mm':br(c,1)+' cm'};
const gr=g=>g>=1000?(g/1000).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+' kg':br(g)+' g';
const peso=s=>S[s][3]?gr(S[s][3]):'menos de 1 g';
const pl=(q,s)=>q+' '+s+(q===1?'':'s');
const hoje=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DIA};
const fmt=(x,o)=>new Intl.DateTimeFormat('pt-BR',{timeZone:'UTC',...o}).format(new Date(x*DIA));
let ver=null,real=null;
// frutas já abertas, guardadas por gestação (data do parto) e semana
const CH='semanas-frutas';let abertas=[],marca='',faltaDias=0,abrindo=0;
try{abertas=JSON.parse(localStorage.getItem(CH))||[]}catch{}
const LUZ=Array.from({length:12},(_,i)=>`<path d="M120 130L108 12h24Z" transform="rotate(${i*30} 120 130)"/>`).join('');
const cadeado=`<svg viewBox="0 0 240 240" aria-hidden="true"><ellipse cx="124" cy="219" rx="74" ry="8" fill="#2a1710" opacity=".18"/><g class="luz" fill="#ffd45e">${LUZ}</g><g class="tudo"><g class="arco"><path d="M80 122V86a40 40 0 0 1 80 0v36" fill="none" stroke="#8b94a3" stroke-width="20"/><path d="M76 120V86a44 44 0 0 1 44-43" fill="none" stroke="#c9d0da" stroke-width="7"/></g><path d="M66 108H174a18 18 0 0 1 18 18V192a22 22 0 0 1-22 22H70a22 22 0 0 1-22-22V126a18 18 0 0 1 18-18Z" fill="#9c1f16"/><path d="M66 108H166a18 18 0 0 1 18 18V184a22 22 0 0 1-22 22H70a22 22 0 0 1-22-22V126a18 18 0 0 1 18-18Z" fill="#d63a2c"/><circle cx="116" cy="148" r="15" fill="#2a1710"/><path d="M109 152h14l6 34h-26Z" fill="#2a1710"/><path d="M62 126q2-8 12-8h26" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".45"/></g></svg>`;
const atual=()=>Math.min(40,real);
const trancada=()=>real>=4&&!abertas.includes(marca+':'+atual());
function tranca(titulo,texto,ativo){
  $('arte').className='';$('arte').innerHTML=`<button type="button" id="cofre" aria-label="${ativo?'Abrir o cadeado e descobrir a fruta da semana':'Fruta bloqueada'}"${ativo?'':' disabled'}>${cadeado}</button>`;
  $('fruta').textContent=titulo;$('prx').textContent=texto;$('med').hidden=$('volta').hidden=true;
  if(ativo)$('cofre').addEventListener('click',abre);
}
function semana(festa){
  clearTimeout(abrindo);
  $('fruta').className=$('med').className=$('prx').className='';
  const tem=real!==null,s=tem&&real>=4?(ver??atual()):4;
  $('ant').disabled=!tem||s<=4;$('prox').disabled=!tem||real<4||s>=atual();
  $('ant').style.visibility=$('prox').style.visibility=tem&&real>4?'':'hidden';
  $('fase').hidden=!tem;
  $('ft').textContent=`Como o bebê está com ${s} semanas`;$('fx').textContent=FASE.find(f=>s<=f[0])[1];
  if(!tem){$('vt').textContent='Fruta da semana';return tranca('Qual será a fruta?','Coloque a sua data para descobrir.',false)}
  if(real<4){$('vt').textContent='Primeira fruta';$('fase').hidden=true;return tranca('Ainda é segredo',`Libera em ${pl(faltaDias,'dia')}, com 4 semanas.`,false)}
  $('vt').textContent=ver===null?'Esta semana':s+' semanas';
  if(ver===null&&trancada())return tranca('Fruta nova liberada','Toque no cadeado para descobrir.',true);
  const d=S[s];
  $('arte').className=festa?'pop':'';
  $('arte').innerHTML=desenho(d[0])+(festa?Array.from({length:22},(_,i)=>{const a=i/22*6.283,k=110+i%3*32;return`<i style="--x:${Math.round(Math.cos(a)*k)}px;--y:${Math.round(Math.sin(a)*k)}px;--g:${i*47%360+180}deg;background:${['#d63a2c','#ffb81f','#4e8b3a','#df4577','#4f6fc0'][i%5]}"></i>`}).join(''):'');
  $('arte').firstChild.setAttribute('aria-label','Desenho de '+d[1]);
  $('fruta').textContent='Do tamanho de '+d[1];
  $('cp').textContent=comp(s);$('cpn').textContent=s<20?'da cabeça ao bumbum':'da cabeça aos pés';
  $('ps').textContent=peso(s);$('psn').textContent=d[4]?`a maioria fica entre ${gr(d[4])} e ${gr(d[5])}`:'em média';
  $('med').hidden=false;$('volta').hidden=ver===null;
  $('prx').textContent=ver===null&&real<40?(faltaDias===1?'Próxima fruta amanhã':`Próxima fruta em ${faltaDias} dias`):'';
  if(festa){$('fruta').className=$('med').className=$('prx').className='revela';$('fruta').focus({preventScroll:true})}
}
function abre(){
  const b=$('cofre');if(b.classList.contains('abre'))return;
  b.classList.add('abre');
  const chave=marca+':'+atual();
  abrindo=setTimeout(()=>{
    abertas=[...abertas.filter(x=>x!==chave),chave].slice(-60);
    try{localStorage.setItem(CH,JSON.stringify(abertas))}catch{}
    semana(true);
  },matchMedia('(prefers-reduced-motion:reduce)').matches?0:1200);
}
window.limpaFrutas=()=>{abertas=[];try{localStorage.removeItem(CH)}catch{}};
window.hojeMudou=()=>{
  const p=window.dpp?.()||{},h=hoje();ver=null;real=null;
  $('hdia').textContent=fmt(h,{weekday:'long',day:'numeric',month:'long'}).replace(/^./,c=>'Hoje, '+c);
  const ok=!!p.data;$('hinfo').hidden=!ok;$('palco').hidden=!ok;$('hfonte').hidden=!ok;
  $('hext').textContent=ok?'':(window.dumErro?.()||'É com ela que o site calcula as semanas, a fruta e o enxoval.');
  if(!ok){$('htit').textContent='De quantas semanas você está?';return semana()}
  const [Y,M,D]=p.data.split('-').map(Number),dp=Date.UTC(Y,M-1,D)/DIA,t=280-(dp-h),s=Math.floor(t/7),d=t%7,f=dp-h;
  if(t>300){$('htit').textContent='A conta já passou de 42 semanas';$('hinfo').hidden=true;$('hext').textContent='Se o bebê já nasceu, a tela Enxoval aceita a data do nascimento. Se não, confira a data e fale com o seu pré-natal.';return semana()}
  real=s;marca=p.data+(p.ex?'x':'');faltaDias=s<4?28-t:7-d;
  $('htit').textContent=pl(s,'semana')+(d?' e '+pl(d,'dia'):'');
  const m=Math.max(1,Math.min(9,Math.ceil(t/31.5))),tri=t<98?'1º':t<196?'2º':'3º';
  $('hsub').textContent=`${m}º mês, ${tri} trimestre`;
  $('prog').firstChild.style.width=Math.min(100,t/280*100)+'%';
  $('pf').textContent=f>0?(f===1?'Falta 1 dia':`Faltam ${f} dias`):f===0?'É hoje a data provável':`${pl(-f,'dia')} depois da data provável`;
  $('pr').textContent='Parto provável: '+fmt(dp,{day:'numeric',month:'short',year:'numeric'}).replace(/ de /g,' ');
  semana();
};
const anda=k=>{ver=Math.max(4,Math.min(atual(),(ver??atual())+k));if(ver===atual())ver=null;semana()};
$('ant').addEventListener('click',()=>anda(-1));$('prox').addEventListener('click',()=>anda(1));
$('volta').addEventListener('click',()=>{ver=null;semana()});
window.hojeMudou();
}
