{
const K='semanas-sexo',root=document.documentElement;
const poe=v=>{if(v)root.dataset.sexo=v;else delete root.dataset.sexo;
  document.querySelectorAll('[data-sx]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sx===v));
  try{v?localStorage.setItem(K,v):localStorage.removeItem(K)}catch{}};
window.poeSexo=poe;
document.addEventListener('click',e=>{const b=e.target.closest('[data-sx]');if(b)poe(b.dataset.sx)});
let v='';try{v=localStorage.getItem(K)||''}catch{}
poe(['menina','menino'].includes(v)?v:'');
}
