{
const $=i=>document.getElementById(i),KEY='semanas-na-data',DIA=864e5;
// datas como número inteiro de dias, para não sofrer com fuso ou horário de verão
const n=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?Date.UTC(+m[1],m[2]-1,+m[3])/DIA:null};
const iso=x=>new Date(x*DIA).toISOString().slice(0,10);
const hoje=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DIA};
const fmt=(x,o)=>new Intl.DateTimeFormat('pt-BR',{timeZone:'UTC',...o}).format(new Date(x*DIA));
const longa=x=>fmt(x,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const pl=(q,s)=>q+' '+s+(q===1?'':'s');
const idade=t=>{const s=Math.floor(t/7),d=t%7;return pl(s,'semana')+(d?' e '+pl(d,'dia'):'')};
// tabela do Ministério da Saúde: 1 mês = 4 semanas e meia (31,5 dias); o limite pertence ao mês que termina
const MES=31.5,mes=t=>Math.max(1,Math.min(9,Math.ceil(t/MES)));
const meia=m=>Math.floor(m*4.5)+' semanas'+(m%2?' e meia':'');
const campos=['dum','alvo'];
let st,texto='';

const exemplo=()=>{const h=hoje();return{modo:'dum',dum:'',sem:'',dias:'',ref:iso(h),refManual:false,alvo:iso(h+28),ex:false}};
const inteiro=(v,max)=>/^\d+$/.test(v)&&+v<=max?+v:null;
function base(){
  const h=hoje();
  if(st.modo==='dum'){
    const d=n(st.dum);
    if(d===null)return{e:'Coloque a data da última menstruação para ver o resultado.'};
    if(d>h)return{e:'A data da última menstruação está no futuro. Confira o campo.'};
    return{d};
  }
  if(st.sem==='')return{e:'Coloque as semanas de gestação para ver o resultado.'};
  const s=inteiro(st.sem,42),di=st.dias===''?0:inteiro(st.dias,6),r=n(st.ref);
  if(s===null)return{e:'As semanas vão de 0 a 42.'};
  if(di===null)return{e:'Os dias vão de 0 a 6. Com 7, já conta mais uma semana.'};
  if(r===null)return{e:'Coloque o dia em que essa contagem foi feita.'};
  if(r>h)return{e:'O dia da contagem está no futuro. Confira o campo.'};
  return{d:r-s*7-di};
}
function erro(m){$('msg').textContent=m||'';$('msg').hidden=!m;$('ok').hidden=$('copiar').hidden=!!m}
function poe(el,t,txt){const p=Math.max(0,Math.min(100,t/280*100));el.style.left=p+'%';el.style.transform='translateX(-'+p+'%)';el.textContent=txt}

function calc(){
  const h=hoje(),b=base(),a=n(st.alvo);
  $('detalhes').hidden=b.d===undefined;$('res').hidden=!st.dum;$('semvazio').hidden=!!st.dum;document.querySelector('.top').hidden=!st.dum;window.dppMudou?.();window.hojeMudou?.();
  if(b.e)return erro(b.e);
  const D=b.d,th=h-D;
  $('marcos').innerHTML=[['Começo do 2º trimestre','14 semanas',98],['Começo do 3º trimestre','28 semanas',196],['A termo','37 semanas',259],['Data provável do parto','40 semanas',280]]
    .map(([t,s,q])=>`<div${q===280?' class="p"':''}><dt>${t}</dt><dd><b>${fmt(D+q,{day:'numeric',month:'short',year:'numeric'}).replace(/ de /g,' ')}</b>${s}</dd></div>`).join('');
  const t=a===null?null:a-D,bom=t!==null&&t>=0&&t<=300;
  poe($('mk-hoje'),th,'Hoje: '+(th>300?'mais de 42 semanas':idade(th)+', '+mes(th)+'º mês'));
  $('mk-alvo').textContent='';
  if(bom&&a!==h)poe($('mk-alvo'),t,fmt(a,{day:'numeric',month:'short'}).replace(' de ',' ')+': '+idade(t));
  const sh=Math.floor(th/7),sa=bom?Math.floor(t/7):-1;
  $('barra').innerHTML=Array.from({length:40},(_,i)=>`<i class="${i<sh?'a':i<sa?'b':''}"></i>`).join('');
  const mh=th<=300?mes(th):0,ma=bom?mes(t):0,curta=x=>fmt(x,{day:'numeric',month:'short'}).replace(' de ',' ');
  $('lista').innerHTML=Array.from({length:9},(_,i)=>{
    const m=i+1,ini=D+(i?Math.floor(i*MES)+1:0),fim=D+Math.floor(m*MES);
    const tag=[m===mh?'Hoje':'',m===ma&&a!==h?curta(a):''].filter(Boolean).join(' e ');
    return `<li class="${m===ma?'v':m===mh?'h':''}"><b>${m}º mês</b><div>${tag?`<em>${tag}</em>`:''}${curta(ini)} a ${curta(fim)}<small>${i?'de '+meia(i)+' a':'até'} ${meia(m)}</small></div></li>`}).join('');
  if(a===null)return erro('Escolha a data que você quer consultar.');
  if(t<0)return erro('Essa data é anterior à última menstruação. Escolha uma data mais à frente.');
  if(t>300)return erro('Nessa data a conta já passa de 42 semanas. Escolha uma data mais próxima.');
  erro();
  const s=Math.floor(t/7),d=t%7,v=a>h?'você vai estar com':a<h?'você estava com':'você está com';
  $('quando').textContent=(a===h?'Hoje, ':'')+longa(a)+', '+v;
  $('quando').textContent=$('quando').textContent.replace(/^./,c=>c.toUpperCase());
  $('num').innerHTML=`<span>${s}<small>${s===1?'semana':'semanas'}</small></span> <span>${d}<small>${d===1?'dia':'dias'}</small></span>`;
  $('mes').textContent=mes(t)+'º mês de gestação';
  const tri=t<98?'1º':t<196?'2º':'3º',f=a-h,fp=280-t;
  $('extra').textContent=[`${tri} trimestre`,f>0?(f===1?'falta 1 dia até lá':`faltam ${f} dias até lá`):'',fp>0?`${idade(fp)} antes da data provável do parto`:fp===0?'é a data provável do parto':`${pl(-fp,'dia')} depois da data provável do parto`].filter(Boolean).join(', ')+'.';
  texto=`${$('quando').textContent} ${idade(t)} de gestação (${mes(t)}º mês).`;
}
window.dpp=()=>{const b=base();return b.d===undefined?{}:{data:iso(b.d+280),ex:st.ex}};
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
function mostra(){st.modo='dum';campos.forEach(c=>$(c).value=st[c]);calc()}
window.dumErro=()=>st&&st.dum?base().e:'';

campos.forEach(c=>$(c).addEventListener('input',()=>{
  st[c]=$(c).value;
  if(c!=='alvo')st.ex=false;
  calc();guarda();
}));
document.querySelectorAll('[data-mais]').forEach(b=>b.addEventListener('click',()=>{
  const m=+b.dataset.mais,a=n(st.alvo);
  st.alvo=iso(m?(a===null?hoje():a)+m:hoje());mostra();guarda();
}));
$('form').addEventListener('submit',e=>e.preventDefault());
$('copiar').addEventListener('click',async()=>{
  let m='Copiado';try{await navigator.clipboard.writeText(texto)}catch{m='Não deu para copiar'}
  $('copiar').textContent=m;setTimeout(()=>$('copiar').textContent='Copiar resultado',1800);
});
$('limpar').addEventListener('click',()=>{
  st={modo:st.modo,dum:'',sem:'',dias:'',ref:iso(hoje()),refManual:false,alvo:'',ex:false};
  window.limpaEnxoval?.();window.limpaFrutas?.();window.poeSexo?.('');mostra();try{localStorage.removeItem(KEY)}catch{}scrollTo(0,0);
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&st)calc()});

const inicia=d=>{
  let s=null;if(d&&d.modo){const{enx,...o}=d;s=o;window.enxSalvo=enx;window.iniciaEnxoval?.(enx)}
  if(!s)try{s=JSON.parse(localStorage.getItem(KEY))}catch{}
  if(s&&s.modo==='sem'){const se=parseInt(s.sem,10),di=parseInt(s.dias||0,10),rf=n(s.ref);s={...s,modo:'dum',dum:se>=0&&rf!==null?iso(rf-se*7-(di||0)):''}}
  st={...exemplo(),...(s&&s.modo&&!s.ex?s:{})};mostra();
};
inicia();
}
