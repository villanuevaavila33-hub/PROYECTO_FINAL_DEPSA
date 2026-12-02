(()=>{'use strict';
const KEY='depsa-desktop-v1',PHONE='51927885207',ASSETS='DEPSA_ESCRITORIO_validado/assets/';
const IMG={Leche:'leche',Arroz:'arroz','Azúcar':'azucar',Detergente:'detergente','Leche Evaporada':'evaporada'};
const $=s=>document.querySelector(s),money=n=>'S/ '+Number(n).toFixed(2);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load=Core.load;
const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d));return true}catch{return false}};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
let db=load(),cart=JSON.parse(sessionStorage.getItem('depsa-cart')||'{}'),cat=new URLSearchParams(location.search).get('cat')||'Todos',term='';
// Ocultar del escaparate productos sin fotografía, sin alterar pedidos históricos.
const catalogImages=new Set(['leche','arroz','azucar','detergente','evaporada','fideos','atun','galletas','papas','gaseosa','papel','limpiador','lejia','shampoo','cepillo']);
const visible=p=>{const src=Core.image(p);return src.startsWith('data:image/')||catalogImages.has(src.split('/').pop().replace(/^catalogo-/,'').replace(/\.webp$/,''));};
const prod=id=>db.productos.find(p=>p.id===id&&visible(p));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

function drawCatalog(){
  const products=db.productos.filter(visible);
  const cats=['Todos',...new Set(products.map(p=>p.categoria))];
  if(!cats.includes(cat))cat='Todos';
  $('#chips').innerHTML=cats.map(c=>`<button class="chip" data-cat="${esc(c)}" aria-pressed="${c===cat}">${esc(c)}</button>`).join('');
  const list=products.filter(p=>(cat==='Todos'||p.categoria===cat)&&norm(p.nombre+' '+p.marca+' '+p.categoria).includes(norm(term))&&(!$('#available').checked||p.stock>0)&&(!$('#maxPrice').value||p.precio<=Number($('#maxPrice').value)));
  if($('#resultCount'))$('#resultCount').textContent=list.length+' productos';$('#grid').innerHTML=list.map(p=>{
    const inCart=cart[p.id]||0,left=p.stock-inCart,img=IMG[p.nombre]||'caja';
    const note=p.stock<=0?'<span class="low">Agotado</span>':p.stock<=10?`<span class="low">Quedan ${p.stock}</span>`:`<span class="stock-local">Disponible</span>`;
    return `<article class="card"><div class="thumb"><img src="${esc(Core.image(p))}" alt="Imagen referencial de ${esc(p.nombre)}" loading="lazy" width="512" height="512"></div><div class="cb"><h3>${esc(p.nombre)}</h3><small>${esc(p.marca)} · ${esc(p.categoria)}</small>${note}<p>${esc(p.descripcion||"")}</p><button class="chip" data-detail="${esc(p.id)}">Ver detalle</button><div class="row"><span class="price">${money(p.precio)}</span><button class="btn" data-add="${esc(p.id)}" ${left<1?'disabled':''}>${p.stock<=0?'Agotado':'Agregar al carrito'}</button></div></div></article>`}).join('')||'<p class="empty">No encontramos productos con esa búsqueda. Prueba con otra palabra o categoría.</p>';
}
function drawCart(){
  const ids=Object.keys(cart).filter(id=>prod(id)),total=ids.reduce((s,id)=>s+prod(id).precio*cart[id],0),n=ids.reduce((s,id)=>s+cart[id],0);
  $('#lines').innerHTML=ids.length?ids.map(id=>{const p=prod(id);return `<li class="ln"><span class="cart-product"><img src="${esc(Core.image(p))}" alt="" width="44" height="44"><span>${esc(p.nombre)}<br><small>${money(p.precio)} c/u</small></span></span><b>${money(p.precio*cart[id])}</b><div class="qty"><button data-dec="${esc(id)}" aria-label="Quitar uno de ${esc(p.nombre)}">−</button><span>${cart[id]}</span><button data-add="${esc(id)}" aria-label="Agregar uno de ${esc(p.nombre)}" ${cart[id]>=p.stock?'disabled':''}>+</button></div></li>`}).join(''):'<li class="none">Agrega productos del catálogo para empezar.</li>';
  $('#tot').textContent=money(total);if($('#cnt'))$('#cnt').textContent=n;$('#go').disabled=!ids.length;
}
const draw=()=>{for(const id of Object.keys(cart)){const p=prod(id);if(!p||!Number.isFinite(Number(p.stock))||Number(p.stock)<=0)delete cart[id];else cart[id]=Math.min(cart[id],Number(p.stock));}drawCatalog();drawCart();sessionStorage.setItem('depsa-cart',JSON.stringify(cart))};

document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]'),d=e.target.closest('[data-dec]'),c=e.target.closest('[data-cat]');
  const detail=e.target.closest('[data-detail]');if(detail){const p=prod(detail.dataset.detail);if(p){window.DepsaAnalytics?.event('view_item',{items:[{item_id:p.id}]});$('#productDetail').innerHTML=`<h2>${esc(p.nombre)}</h2><img width=240 src="${esc(Core.image(p))}" alt="Imagen referencial"><p>${esc(p.marca)} · ${esc(p.categoria)}</p><p>${esc(p.descripcion||'')}</p><p>Presentación: ${esc(p.presentacion||'Por consultar')}</p><p>${money(p.precio)} · ${p.stock} disponibles</p>`;$('#productDialog').showModal()}return;}if(a){const p=prod(a.dataset.add);if(p&&(cart[p.id]||0)<p.stock){cart[p.id]=(cart[p.id]||0)+1;window.DepsaAnalytics?.event('add_to_cart',{items:[{item_id:p.id,quantity:1}]});draw()}}
  else if(d){const id=d.dataset.dec;if(--cart[id]<=0)delete cart[id];window.DepsaAnalytics?.event('remove_from_cart',{items:[{item_id:id,quantity:1}]});draw()}
  else if(c){cat=c.dataset.cat;drawCatalog()}
});
$('#q').addEventListener('input',e=>{term=e.target.value;drawCatalog()});
$('#available').onchange=$('#maxPrice').oninput=drawCatalog;$('#go').onclick=()=>{db=load();draw();const a=Core.account(db);if(!a){location.href='cuenta.html?volver=tienda';return}const c=db.clientes.find(x=>x.id===a.cliente);if(!c)return;const f=$('#f');for(const [k,v] of Object.entries({doc:c.documento,nom:c.nombres,ape:c.apellidos,tel:c.telefono,dir:c.direccion}))f.elements[k].value=v;for(const k of ['doc','nom','ape'])f.elements[k].readOnly=true;window.DepsaAnalytics?.event('begin_checkout');$('#checkoutSummary').textContent=Object.keys(cart).map(id=>`${prod(id).nombre} × ${cart[id]}`).join(' · ')+' | Total: '+money(Object.keys(cart).reduce((s,id)=>s+prod(id).precio*cart[id],0));if(Object.keys(cart).length){$('#f').hidden=false;$('#done').hidden=true;$('#err').hidden=true;$('#dlg').showModal()}};
$('#cancel').onclick=()=>$('#dlg').close();
$('#close').onclick=()=>$('#dlg').close();

const LET=/^[A-Za-zÁÉÍÓÚÑáéíóúñ ]+$/;
function check(x){
  if(!/^\d{8}$/.test(x.doc))return 'El DNI debe tener exactamente 8 dígitos.';
  if(!LET.test(x.nom)||!LET.test(x.ape))return 'Nombres y apellidos solo pueden contener letras.';
  if(!/^\d{9}$/.test(x.tel))return 'El teléfono debe tener 9 dígitos.';
  if(!x.dir)return 'Ingresa la dirección de entrega.';
  return '';
}
const fail=m=>{const el=$('#err');el.textContent=m;el.hidden=false};

$('#f').addEventListener('submit',e=>{
  e.preventDefault();
  const x=Object.fromEntries(new FormData(e.target));Object.keys(x).forEach(k=>x[k]=String(x[k]).trim());
  const bad=check(x);if(bad)return fail(bad);
  db=load(); /* stock vigente: el personal pudo cambiarlo mientras el cliente elegía */
  if(!Object.keys(cart).length)return fail('Agrega al menos un producto antes de confirmar.');
  const items=[];
  for(const id of Object.keys(cart)){
    const p=prod(id);
    if(!p){delete cart[id];draw();return fail('Un producto ya no está en el catálogo. Revisa tu pedido.')}
    if(p.stock<cart[id]){cart[id]=Math.max(p.stock,0);if(!cart[id])delete cart[id];draw();return fail(`Ya no hay stock suficiente de ${p.nombre}: quedan ${p.stock}. Ajustamos tu pedido, revísalo y confirma de nuevo.`)}
    items.push({id,cantidad:cart[id],precio:p.precio});
  }
  const a=Core.account(db),cl=a&&db.clientes.find(c=>c.id===a.cliente);if(!cl||cl.documento!==x.doc)return fail('Inicia sesión con tu cuenta de cliente.');
  const id='PED-'+String(Math.max(0,...db.pedidos.map(p=>Number(p.id.split('-')[1])||0))+1).padStart(3,'0');
  const total=items.reduce((s,i)=>s+i.cantidad*i.precio,0);
  db.pedidos.push({id,fecha:ymd(new Date()),cliente:cl.id,vendedor:'WEB',origen:'Web',entrega:DEPSA.ymd(DEPSA.entrega(new Date())),items,total,direccion:x.dir,telefono:x.tel,estado:'Pendiente',stockDescontado:false,historial:[{estado:'Pendiente',fecha:new Date().toISOString()}]});
  if(!save(db))return fail('Tu navegador no permitió guardar el pedido. Desactiva el modo privado e inténtalo de nuevo.');
  const lines=items.map(i=>`• ${i.cantidad} x ${prod(i.id).nombre} (${money(i.precio)})`).join('\n');
  const msg=`Hola, soy ${x.nom} ${x.ape}. Mi pedido ${id}:\n${lines}\nTotal: ${money(total)}\nEntrega en: ${x.dir}\nTeléfono: ${x.tel}\nEntrega estimada: ${DEPSA.fmt(DEPSA.ymd(DEPSA.entrega(new Date())))}`;
  $('#dn').textContent=`Pedido ${id} solicitado en este navegador`;
  $('#dm').textContent=`Total ${money(total)}. Entrega estimada: ${DEPSA.fmt(DEPSA.ymd(DEPSA.entrega(new Date())))}. Envíalo por WhatsApp para solicitar confirmación y coordinemos pago y entrega.`;
  $('#wa').href=`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
  $('#lookup').href='pedido.html';
  $('#f').hidden=true;$('#done').hidden=false;
  cart={};e.target.reset();draw();
});
window.addEventListener('storage',e=>{if(e.key===KEY){db=load();draw()}});
draw();
})();
