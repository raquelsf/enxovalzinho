{
const $=i=>document.getElementById(i),KEY='semanas-enxoval',DIA=864e5;
const n=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?Date.UTC(+m[1],m[2]-1,+m[3])/DIA:null};
const MS=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],mesDe=x=>new Date(x*DIA).getUTCMonth();
// temperatura média mensal da capital, jan a dez; null = capital quente o ano todo
const UF={AC:['Acre'],AL:['Alagoas'],AP:['Amapá'],AM:['Amazonas',[26.1,25.9,26,26.2,26.2,26.4,26.5,27.3,27.7,27.7,27.2,26.6]],BA:['Bahia',[26.4,26.5,26.6,26.2,25.2,24.3,23.7,23.6,24.3,25.1,25.5,25.9]],CE:['Ceará',[27.1,26.9,26.4,26.2,26.2,25.8,25.6,26,26.4,26.9,27.2,27.3]],DF:['Distrito Federal',[21.2,21.3,21.5,20.9,19.6,18.5,18.3,20.3,21.7,21.6,21.1,21]],ES:['Espírito Santo',[26.9,27.4,27.1,25.9,24,22.8,22.4,22.6,23.2,24.3,24.9,26]],GO:['Goiás',[23.8,23.8,24,23.6,22.2,20.9,20.9,23,24.5,24.6,24.1,23.5]],MA:['Maranhão'],MT:['Mato Grosso',[27,27,27.1,26.8,25,24,23.6,25.8,27.9,28.4,27.9,27.6]],MS:['Mato Grosso do Sul',[25.1,24.8,24.7,23.7,20.9,20.1,20.1,21.9,23.2,24.7,24.9,24.9]],MG:['Minas Gerais',[22.8,23,22.9,21.7,19.6,18.5,18,19.7,21.1,21.7,22.2,22.2]],PA:['Pará',[25.6,25.4,25.5,25.6,25.8,26,25.7,26,26,26.4,26.5,26.2]],PB:['Paraíba'],PR:['Paraná',[20.4,20.6,19.6,17.2,14.5,13.1,12.9,14.1,15,16.5,18.2,19.3]],PE:['Pernambuco',[26.5,26.5,26.4,25.9,25.2,24.5,23.9,23.9,24.6,25.5,26.1,26.4]],PI:['Piauí'],RJ:['Rio de Janeiro',[26.3,26.6,26,24.4,22.8,21.8,21.3,21.8,22.2,22.9,24,25.3]],RN:['Rio Grande do Norte'],RS:['Rio Grande do Sul',[24.6,24.6,23.1,19.9,16.9,14.3,14.4,15.2,16.8,19.1,21.2,23.3]],RO:['Rondônia'],RR:['Roraima'],SC:['Santa Catarina',[24.9,25.1,24.5,22.2,19.2,17.2,16.4,17,18.3,20.3,22.2,24]],SP:['São Paulo',[22.1,22.4,21.8,19.7,17.4,16.3,15.8,17.1,17.9,19,20.2,21.1]],SE:['Sergipe'],TO:['Tocantins']};
const OP={cid:[['-3','Mais fria'],['0','Parecida'],['3','Mais quente']],lav:[['1','1'],['2','2'],['3','3'],['7','Todo dia']],sec:[['varal','Varal'],['maq','Secadora']],porte:[['p','Pequeno'],['m','Médio ou não sei'],['g','Grande']],gem:[['1','Um'],['2','Gêmeos']],ate:[['3','3 meses'],['6','6 meses'],['9','9 meses']],fr:[['d','Descartável'],['p','De pano'],['x','As duas']],al:[['n','Peito ou não sei'],['f','Fórmula ou os dois']],folga:[['0.8','Enxuta'],['1','Equilibrada'],['1.25','Com folga']]};
const PAD=()=>({nasc:'',nm:false,nome:'',fr:'d',al:'n',c:{},uf:'',ue:false,cid:'0',lav:'2',sec:'maq',porte:'m',gem:'1',ate:'9',folga:'1',q:{},t:{}});
let e=PAD(),lista=[],extra=[];
const hoje=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DIA};
$('uf').innerHTML=Object.entries(UF).sort((a,b)=>a[1][0].localeCompare(b[1][0],'pt')).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');$('uf').insertAdjacentHTML('afterbegin','<option value="" disabled>Escolha o estado</option>');
document.querySelectorAll('.op').forEach(d=>{const k=d.dataset.k;d.innerHTML=OP[k].map(([v,t],i)=>`<label><input type="radio" name="${k}" id="${k}-${i}" value="${v}"><span>${t}</span></label>`).join('')});
const faixa=m=>{const t=(UF[e.uf][1]?.[m]??26)+ +e.cid;return t<18?'frio':t<22?'ameno':'quente'};
const NOME={frio:'frio',ameno:'ameno',quente:'calor'};

function tamanhos(nasc){ // dias de vida em que cada tamanho é usado
  const rn={p:42,m:30,g:15}[e.porte];
  return [['RN',0,rn,rn===30?'primeiro mês':rn===42?'primeiras 6 semanas':'primeiros 15 dias'],['P',rn,91,'até 3 meses'],['M',91,183,'3 a 6 meses'],['G',183,274,'6 a 9 meses']]
    .filter(x=>x[1]<{3:91,6:183,9:274}[e.ate]).map(([id,a,b,idade])=>{
      const c={frio:0,ameno:0,quente:0};for(let i=a;i<b;i++)c[faixa(mesDe(nasc+i))]+=1/(b-a);
      return{id,a,b,idade,c,m1:mesDe(nasc+a),m2:mesDe(nasc+b-1)}});
}
function sugere(T){
  const {frio:f,ameno:a,quente:q}=T.c,novo=T.id==='RN'||T.id==='P',g=+e.gem;
  const espera=7/+e.lav+(e.sec==='maq'?0:q>.5?1:1.5);
  const S=Math.max(T.id==='RN'?4:5,Math.min(18,(novo?2.3:2)*espera*+e.folga*(T.id==='RN'?{p:1,m:.75,g:.5}[e.porte]:1)));
  const x=(v,min=0)=>{const r=Math.round(v*S*g);return r<1&&v*S*g<.5?min*g:Math.max(r,min*g)};
  const fixo=v=>Math.round(v*g-.01);
  return [
    ['bc','Body manga curta',x(.65*q+.4*a+.15*f),'base do dia a dia e camada de baixo no frio'],
    ['bl','Body manga longa',x(.1*q+.4*a+.8*f,1),'para dias frescos e como primeira camada'],
    ['mj','Mijão ou calça',x(.2*q+.5*a+.6*f,1),'combina com os bodies'],
    ['sh','Short ou tapa-fralda',x((novo?.1:.3)*q),'para os dias quentes'],
    ['mc','Macacão curto',x(.3*q+.05*a),'leve, para o calor'],
    ['ml','Macacão longo de algodão',x(.15*q+.4*a+.25*f,1),'bom para dormir'],
    ['mq','Macacão quentinho',x(.3*f),'plush ou soft, por cima do body'],
    ['cs','Casaquinho',fixo(1.2*a+2*f),'camada fácil de tirar'],
    ['sd','Saco de dormir',fixo(1*a+2*f),'cabeça e braços livres, no lugar da coberta'],
    ['mi','Meias (pares)',Math.max(2*g,fixo(2*q+4*a+6*f)),'somem fácil na lavagem'],
    ['tc','Touca',fixo(1*a+2*f),'só para sair no frio']
  ].filter(p=>p[2]>0).map(([k,nome,v,pq])=>({k:T.id+k,nome,v,pq}));
}
function restos(T){
  const g=+e.gem,novo=T.some(t=>t.id==='RN'),peq=T.some(t=>t.id==='P'),fd=e.fr==='d'?1:e.fr==='x'?.5:0,d10=v=>Math.round(v*fd*g/10)*10;
  const pano=Math.max(20,Math.min(36,Math.ceil(8*(7/+e.lav+(e.sec==='maq'?0:1.5)))))*(e.fr==='x'?.5:1);
  const G=[
    ['Fraldas e troca','estoque para começar',[
      ['frn','Fralda descartável RN (unidades)',novo?d10({p:220,m:110,g:60}[e.porte]):0,'compre pouco, ele logo passa para a P'],
      ['frp','Fralda descartável P (unidades)',peq?d10(210):0,'cerca de 1 mês de uso'],
      ['frm','Fralda descartável M (unidades)',d10(180),'cerca de 1 mês, boa para pedir no chá'],
      ['fpa','Fralda de pano moderna',e.fr==='d'?0:Math.ceil(pano*g),'com absorvente; lave a cada 2 ou 3 dias'],
      ['len','Lenço umedecido (pacotes)',3*g,'para a rua e a noite'],
      ['alg','Algodão (pacotes)',2*g,'com água morna, para as trocas em casa'],
      ['pom','Pomada para assadura',1,'abra uma antes de estocar'],
      ['tro','Trocador',1,'impermeável']]],
    ['Banho e cuidados','para o dia a dia',[
      ['ban','Banheira',1,'com apoio firme'],
      ['toa','Toalha com capuz',3*g,'de algodão macio'],
      ['sab','Sabonete líquido neutro',1,'próprio para bebê'],
      ['unh','Tesourinha ou cortador de unha',1,'de ponta arredondada'],
      ['esc','Escova de cabelo macia',1,''],
      ['ter','Termômetro digital',1,'']]],
    ['Quarto e sono','berço vazio, só com lençol',[
      ['ber','Berço com selo do Inmetro',g,'grades firmes'],
      ['col','Colchão firme',g,'na medida exata do berço, sem vão'],
      ['lcl','Lençol com elástico',3*g,'um em uso, um lavando, um limpo'],
      ['pro','Protetor impermeável de colchão',2*g,'por baixo do lençol'],
      ['bab','Babá eletrônica',1,'opcional, se o quarto for longe']]],
    ['Passeio','para sair de casa',[
      ['bcf','Bebê conforto',g,'obrigatório no carro, já na saída da maternidade'],
      ['car','Carrinho',1,g>1?'modelo para gêmeos':'veja se combina com o bebê conforto'],
      ['man','Manta leve',2*g,'para o colo, nunca solta no berço'],
      ['bol','Bolsa de passeio',1,''],
      ['sli','Sling ou canguru',1,'opcional']]],
    ['Alimentação','para o bebê e para a mãe',[
      ['pan','Paninho de boca',10*g,'de algodão, suja muito'],
      ['bbd','Babador',5*g,''],
      ['sut','Sutiã de amamentação',3,'compre no fim da gestação'],
      ['abs','Absorvente de seio (caixa)',1,''],
      ['alm','Almofada de amamentação',1,'opcional'],
      ['bom','Bomba de tirar leite',1,'opcional, espere ver se precisa'],
      ['mam','Mamadeira',e.al==='f'?3*g:0,''],
      ['emm','Escova de mamadeira',e.al==='f'?1:0,'']]]];
  return G.map(([id,sub,it])=>({id,sub,it:it.filter(p=>p[2]>0).map(([k,nome,v,pq])=>({k:'x'+k,nome,v,pq}))}));
}
function mala(){
  // só leva o que existe na lista de RN e P
  const g=+e.gem,tem=(ks,max)=>Math.min(max*g,lista.filter(T=>T.id==='RN'||T.id==='P').flatMap(T=>T.it).filter(p=>ks.some(k=>p.k.endsWith(k))).reduce((a,p)=>a+num(e.q,p.k,p.v),0)),q=(v,u,p,k)=>v?[[v+' '+(v===1?u:p),k]]:[];
  // a chave (k) não depende da quantidade, para o item continuar marcado quando o número muda; são as mesmas chaves que o plural já gerava
  return[['Para o bebê',[...q(tem(['bc','bl'],6),'body','bodies','bodie'),...q(tem(['mj'],6),'mijão','mijões','mijõe'),...q(tem(['mc','ml','mq'],6),'macacão','macacões','macac'),...q(tem(['mi'],6),'par de meia','pares de meia','pares'),...q(tem(['cs'],2),'casaquinho','casaquinhos','casaq'),[`${2*g} mantas leves`],['1 pacote de fralda RN'],['Roupa da saída'],['Bebê conforto instalado no carro']]],
  ['Para a mãe',[['Documentos, carteirinha e exames do pré-natal'],['3 camisolas ou pijamas com abertura na frente'],['2 sutiãs de amamentação'],['Calcinhas confortáveis'],['Absorvente noturno'],['Chinelo'],['Produtos de higiene'],['Roupa para a alta'],['Carregador de celular']]]];
}
const num=(o,k,d)=>{const v=o[k];return v===undefined?d:v};
function soma(){
  let tot=0,tem=0,ex=0;
  [...lista,...extra].forEach(T=>T.it.forEach(p=>{const i=num(e.q,p.k,p.v),t=num(e.t,p.k,0),fa=Math.max(0,i-t);if(!T.sub){tot+=i;tem+=Math.min(i,t)}else if(fa)ex++;
    const o=$('o-'+p.k);o.textContent=fa||'ok';o.className=fa?'':'z'}));
  $('tot').textContent=tot;
  $('ts').textContent=(tem?`Você já tem ${tem}, ${tot-tem===1?'falta':'faltam'} ${tot-tem}. `:'')+`Fora as roupas, ${ex===1?'falta 1 item':'faltam '+ex+' itens'} de fralda, banho, quarto, passeio e alimentação.`;
  $('sug').hidden=!Object.keys(e.q).length;
}
function desenha(){
  if(!e.nm){const d=window.dpp?.()||{};e.nasc=d.data||'';$('nh').textContent=d.data&&!d.ex?'É a data provável do parto da tela Por data.':''}
  else $('nh').textContent='';
  if($('nasc').value!==e.nasc)$('nasc').value=e.nasc;
  if($('nome').value!==e.nome)$('nome').value=e.nome;
  $('uf').value=e.uf;
  Object.keys(OP).forEach(k=>OP[k].forEach(([v],i)=>$(k+'-'+i).checked=v===e[k]));
  const N=n(e.nasc);$('em').hidden=N!==null;$('eok').hidden=$('edet').hidden=N===null;
  if(N===null){$('em').textContent='Coloque a data do nascimento para ver a lista.';return}
  if(!e.uf){$('em').hidden=false;$('eok').hidden=$('edet').hidden=true;$('em').textContent='Escolha o estado para ver a lista.';return}
  const idade=hoje()-N;
  lista=tamanhos(N).filter(T=>T.b>idade).map(T=>({...T,it:sugere(T)}));
  if(!lista.length){$('em').hidden=false;$('eok').hidden=$('edet').hidden=true;$('em').textContent='O bebê já passou da idade desta lista. Escolha “9 meses” ou confira a data.';return}
  extra=restos(lista);
  $('tl').textContent=`${e.nome?e.nome+': ':''}${idade>0?'de agora':'do nascimento'} aos ${e.ate} meses (${UF[e.uf][0]})`.replace(/^./,c=>c.toUpperCase());
  const ms=Array.from({length:+e.ate},(_,i)=>(mesDe(N)+i)%12);
  $('clima').innerHTML=ms.map(m=>{const b=faixa(m);return`<div><i class="${b}" style="height:${{frio:34,ameno:58,quente:82}[b]}px;margin-top:${{frio:48,ameno:24,quente:0}[b]}px"></i>${MS[m]}</div>`}).join('');
  $('clima').setAttribute('aria-label','Clima previsto mês a mês: '+ms.map(m=>MS[m]+', '+NOME[faixa(m)]).join('; ')+'.');
  const por=b=>ms.filter(m=>faixa(m)===b).map(m=>MS[m]);
  $('cleg').textContent='Clima previsto: '+['frio','ameno','quente'].filter(b=>por(b).length).map(b=>NOME[b]+(por(b).length===ms.length?' em todos os meses':' em '+por(b).join(', '))).join('; ')+'.';
  const bloco=(h,sub,it,id)=>`<section><h3>${h}</h3><p>${sub}</p><div class="l c"><span>Item</span><span>Ideal</span><span>Já tenho</span><span>Falta</span></div>`+
    it.map(p=>`<div class="l"><div><b>${p.nome}</b><small>${p.pq}</small></div><input type="number" inputmode="numeric" min="0" max="999" id="q-${p.k}" data-q="${p.k}" aria-label="${p.nome} ${id}, quantidade ideal" value="${num(e.q,p.k,p.v)}"><input type="number" inputmode="numeric" min="0" max="999" id="t-${p.k}" data-t="${p.k}" aria-label="${p.nome} ${id}, já tenho" value="${num(e.t,p.k,'')}" placeholder="0"><output id="o-${p.k}"></output></div>`).join('')+'</section>';
  $('tams').innerHTML=lista.map(T=>{
    const cl=Object.entries(T.c).filter(x=>x[1]>.15).sort((a,b)=>b[1]-a[1]).map(x=>NOME[x[0]]).join(' e ');
    return bloco(T.id,`${T.idade}, ${T.m1===T.m2?MS[T.m1]:MS[T.m1]+' a '+MS[T.m2]}, ${cl}`,T.it,T.id)}).join('');
  $('extras').innerHTML=extra.map(T=>bloco(T.id,T.sub,T.it,'')).join('');
  const f3=x=>(Math.round(x*+e.gem/50)*50).toLocaleString('pt-BR');
  $('consumo').textContent=e.fr==='p'?'':`Até os ${e.ate} meses, o bebê deve usar perto de ${f3((e.ate==='3'?91*7.5:e.ate==='6'?91*7.5+92*6.5:91*7.5+92*6.5+91*6)*(e.fr==='x'?.5:1))} fraldas descartáveis no total${e.fr==='x'?', se metade das trocas for com pano':''}. Vá comprando aos poucos, conforme ele cresce.`;
  $('mala').hidden=idade>0;
  $('malas').innerHTML=mala().map(([t,it],a)=>`<section><h3>${t}</h3>${it.map(([x,id],i)=>{const k=a+'-'+(id||x.replace(/^\d+ /,'').slice(0,5));return`<label><input type="checkbox" id="m-${a}-${i}" data-m="${k}"${e.c[k]?' checked':''}><span>${x}</span></label>`}).join('')}</section>`).join('');
  soma();
}
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(e))}catch{}};
$('nasc').addEventListener('input',()=>{e.nasc=$('nasc').value;e.nm=true;desenha();guarda()});
$('uf').addEventListener('change',()=>{e.uf=$('uf').value;desenha();guarda()});
$('nome').addEventListener('input',()=>{e.nome=$('nome').value;desenha();guarda()});
$('malas').addEventListener('change',v=>{const k=v.target.dataset.m;if(v.target.checked)e.c[k]=1;else delete e.c[k];guarda()});
$('fe').addEventListener('change',v=>{const k=v.target.name;if(OP[k]){e[k]=v.target.value;desenha();guarda()}});
$('fe').addEventListener('submit',v=>v.preventDefault());
for(const G of[$('tams'),$('extras')]){
G.addEventListener('input',v=>{
  const d=v.target.dataset,o=d.q?e.q:e.t,k=d.q||d.t;if(!k)return;
  const x=parseInt(v.target.value,10);if(x>=0)o[k]=Math.min(999,x);else delete o[k];
  soma();guarda();
});
G.addEventListener('focusin',v=>v.target.select?.());
G.addEventListener('change',v=>{const d=v.target.dataset,k=d.q||d.t;if(!k)return;const p=[...lista,...extra].flatMap(T=>T.it).find(p=>p.k===k);v.target.value=d.q?num(e.q,k,p.v):num(e.t,k,'')});
}
$('sug').addEventListener('click',()=>{e.q={};desenha();guarda()});
$('cope').addEventListener('click',async()=>{
  const tx='Enxoval'+(e.nome?' de '+e.nome:'')+': o que falta\n'+[...lista,...extra].map(T=>{const l=T.it.map(p=>[Math.max(0,num(e.q,p.k,p.v)-num(e.t,p.k,0)),p.nome]).filter(x=>x[0]);return l.length?`\n${T.sub?T.id:`Roupas ${T.id} (${T.idade})`}\n`+l.map(x=>`- ${x[0]} ${x[1]}`).join('\n')+'\n':''}).join('');
  let m='Lista copiada';try{await navigator.clipboard.writeText(tx)}catch{m='Não deu para copiar'}
  $('cope').textContent=m;setTimeout(()=>$('cope').textContent='Copiar lista',1800);
});
window.estadoEnxoval=()=>e;
window.dppMudou=()=>{if(!e.nm)desenha()};
window.limpaEnxoval=()=>{e=PAD();try{localStorage.removeItem(KEY)}catch{}desenha()};
window.iniciaEnxoval=s=>{
  if(!s)try{s=JSON.parse(localStorage.getItem(KEY))}catch{}
  e={...PAD(),...(s||{})};if(e.ue||!UF[e.uf]){e.uf='';e.ue=false}
  // chaves antigas da mala, geradas quando a quantidade era 1
  for(const[a,b]of[['0-body','0-bodie'],['0-mijão','0-mijõe'],['0-par d','0-pares']])if(e.c[a]){e.c[b]=1;delete e.c[a]}
  desenha();
};
window.iniciaEnxoval(window.enxSalvo);
const tela=()=>{
  const x=['semanas','enxoval'].find(k=>location.hash==='#'+k)||'hoje';
  for(const k of['hoje','semanas','enxoval']){$('t-'+k).hidden=k!==x;if(k===x)$('n-'+k).setAttribute('aria-current','page');else $('n-'+k).removeAttribute('aria-current')}
  $('notadum').hidden=x==='enxoval';
};
addEventListener('hashchange',()=>{tela();scrollTo(0,0)});tela();
}
