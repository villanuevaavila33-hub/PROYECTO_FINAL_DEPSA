(()=>{'use strict';
const CFG={plazo:2,dias:[1,2,3,4,5,6],wa:'51927885207'}; /* plazo = días de entrega hábiles; dias = 0 domingo … 6 sábado */
const ST='depsa-a11y',get=()=>{try{return JSON.parse(localStorage.getItem(ST))||{}}catch{return{}}},S=get();
const put=()=>{try{localStorage.setItem(ST,JSON.stringify(S))}catch{}};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
window.DEPSA={cfg:CFG,ymd,
 entrega(d){const x=new Date(d);let n=0;while(n<CFG.plazo){x.setDate(x.getDate()+1);if(CFG.dias.includes(x.getDay()))n++}return x},
 fmt(i){const[a,b,c]=i.split('-');return new Date(a,b-1,c).toLocaleDateString(S.lang==='en'?'en-US':'es-PE',{weekday:'long',day:'numeric',month:'long'})}};
const l=document.createElement('link');l.rel='stylesheet';l.href='portal/a11y.css';document.head.appendChild(l);
const nav=[['index.html','Inicio','Home'],['servicios.html','Servicios','Services'],['tienda.html','Catálogo','Catalog'],['cuenta.html','Mi cuenta','My account'],['pedido.html','Mis pedidos','My orders'],['fechas.html','Fechas','Dates'],['nosotros.html','Nosotros','About us']];
const here=location.pathname.split('/').pop()||'index.html',shop=here==='tienda.html';
const M=[['protan','.567 .433 0 0 0 .558 .442 0 0 0 0 .242 .758 0 0 0 0 0 1 0'],['deutan','.625 .375 0 0 0 .7 .3 0 0 0 0 .3 .7 0 0 0 0 0 1 0'],['tritan','.95 .05 0 0 0 0 .433 .567 0 0 0 .475 .525 0 0 0 0 0 1 0']];
const top=`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${M.map(([k,v])=>`<filter id="f-${k}"><feColorMatrix type="matrix" values="${v}"/></filter>`).join('')}</svg>
<a class="skip" href="#main">Saltar al contenido</a>
<div class="a11y" role="region" aria-label="Accesibilidad"><i class="bi bi-universal-access-circle" aria-hidden="true"></i>
<button data-fs="-1" aria-label="Reducir texto">A-</button><button data-fs="0" aria-label="Tamaño normal">A</button><button data-fs="1" aria-label="Aumentar texto">A+</button>
<button id="hc" aria-pressed="false"><i class="bi bi-circle-half" aria-hidden="true"></i> <span data-en="Contrast">Contraste</span></button>
<select id="cb" aria-label="Daltonismo"><option value="">Daltonismo: ninguno</option><option value="protan">Protanopía</option><option value="deutan">Deuteranopía</option><option value="tritan">Tritanopía</option></select>
<button id="lang" aria-label="Cambiar idioma (navegación)">EN</button></div>
<header class="top"><div class="wrap bar"><a class="brand" href="index.html" aria-label="DEPSA, inicio"><img src="portal/logo.png" alt="Despensa Peruana S.A."></a>
<button class="menu" id="mb" aria-expanded="false" aria-controls="nv" aria-label="Menú"><i class="bi bi-list" aria-hidden="true"></i></button>
<nav id="nv" aria-label="Principal">${nav.map(([h,e,n])=>`<a href="${h}" data-en="${n}"${h===here?' aria-current="page"':''}>${e}</a>`).join('')}<a class="staff" href="DEPSA_ESCRITORIO_validado/index.html"><i class="bi bi-person-circle" aria-hidden="true"></i> <span data-en="Staff access">Acceso personal</span></a></nav>
<a class="cartlink" href="tienda.html#pedido"><i class="bi bi-bag" aria-hidden="true"></i> <span data-en="My cart">Mi carrito</span>${shop?' <b id="cnt">0</b>':''}</a></div></header>`;
const foot=`<footer id="contacto"><div class="wrap footer-columns"><div><img class="footer-brand" src="portal/logo.png" alt="Despensa Peruana S.A."><p>Productos de despensa para hogares y negocios.</p></div><div><h3>Atención al cliente</h3><a href="tienda.html">Catálogo</a><a href="pedido.html">Consultar mi pedido</a><a href="fechas.html">Fechas de entrega</a><a href="ayuda.html">Ayuda y privacidad</a></div><div><h3>Contacto</h3><a href="https://wa.me/${CFG.wa}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> 927 885 207</a><a href="DEPSA_ESCRITORIO_validado/index.html"><i class="bi bi-person-lock"></i> Acceso del personal</a></div></div><div class="wrap footer-legal">© 2026 Despensa Peruana S.A. · Prototipo académico — Universidad Privada del Norte. Imágenes referenciales.</div></footer><a class="wa" href="https://wa.me/${CFG.wa}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp"><i class="bi bi-whatsapp" aria-hidden="true"></i></a>`;
document.body.insertAdjacentHTML('afterbegin',top);document.body.insertAdjacentHTML('beforeend',foot);
const m=document.querySelector('main');if(m)m.id='main';
const R=document.documentElement,sizes=[.875,1,1.125,1.25,1.4];
function apply(){R.style.fontSize=(sizes[S.fs??1]*100)+'%';R.classList.toggle('hc',!!S.hc);$('#hc').setAttribute('aria-pressed',!!S.hc);R.style.filter=S.cb?`url(#f-${S.cb})`:'';$('#cb').value=S.cb||'';
 const en=S.lang==='en';R.lang='es';$('#lang').textContent=en?'ES':'EN';
 document.querySelectorAll('[data-en]').forEach(e=>{if(e.dataset.es===undefined)e.dataset.es=e.innerHTML;e.innerHTML=en?e.dataset.en:e.dataset.es})}
function $(s){return document.querySelector(s)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.fs!==undefined){const d=+b.dataset.fs;S.fs=d===0?1:Math.min(4,Math.max(0,(S.fs??1)+d))}
 else if(b.id==='hc')S.hc=!S.hc;else if(b.id==='lang')S.lang=S.lang==='en'?'es':'en';
 else if(b.id==='mb'){const o=$('#nv').classList.toggle('open');b.setAttribute('aria-expanded',o);return}else return;put();apply()});
$('#cb').addEventListener('change',e=>{S.cb=e.target.value;put();apply()});
apply();
window.addEventListener('DOMContentLoaded',()=>{window.DepsaAnalytics?.page('public-'+here.replace('.html',''));});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nv').classList.contains('open')){$('#nv').classList.remove('open');$('#mb').setAttribute('aria-expanded','false');$('#mb').focus()}});
})();
