(()=>{'use strict';
const pg=document.body.dataset.page,$=s=>document.querySelector(s),D=window.DEPSA;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load=()=>{try{const d=JSON.parse(localStorage.getItem('depsa-desktop-v1'));if(d&&d.pedidos)return d}catch{}return structuredClone(window.DEPSA_SEED)};
const money=n=>'S/ '+Number(n).toFixed(2);
if(pg==='pedido'){const id=new URLSearchParams(location.search).get('id');if(id)$('#pid').value=id;}
if(pg==='pedido')$('#pf').addEventListener('submit',e=>{e.preventDefault();
 const id=$('#pid').value.trim().toUpperCase(),dni=$('#pdni').value.trim(),db=load(),p=db.pedidos.find(x=>x.id===id),c=p&&db.clientes.find(x=>x.id===p.cliente),r=$('#res');
 if(!p||!c||c.documento!==dni){r.innerHTML='<div class="err" role="alert">No encontramos un pedido con ese número y DNI en este navegador. Revisa los datos o escríbenos por WhatsApp.</div>';return}
 const ent=p.entrega||D.ymd(D.entrega(new Date(p.fecha+'T12:00')));
 r.innerHTML=`<div class="box"><h2>Pedido ${esc(p.id)}</h2><p>Cliente: <b>${esc(c.nombres)} ${esc(c.apellidos)}</b><br>Fecha del pedido: <b>${D.fmt(p.fecha)}</b><br>Entrega estimada: <b>${D.fmt(ent)}</b></p><table><tr><th>Producto</th><th>Cant.</th><th>Subtotal</th></tr>${p.items.map(i=>`<tr><td>${esc((db.productos.find(x=>x.id===i.id)||{}).nombre||i.id)}</td><td>${i.cantidad}</td><td>${money(i.cantidad*i.precio)}</td></tr>`).join('')}</table><p><b>Total: ${money(p.total)}</b></p></div>`});
if(pg==='fechas'){const t=new Date(),f=D.ymd(D.entrega(t));
 $('#next').textContent='Si pides hoy, tu pedido llegaría el '+D.fmt(f)+'.';
 const names=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'],first=new Date(t);first.setDate(t.getDate()-((t.getDay()+6)%7));
 let h=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(n=>`<b>${n}</b>`).join('');
 for(let i=0;i<28;i++){const d=new Date(first);d.setDate(first.getDate()+i);const k=D.ymd(d),past=d<new Date(t.getFullYear(),t.getMonth(),t.getDate()),ok=!past&&D.cfg.dias.includes(d.getDay());
  h+=`<div class="day${ok?' ok':''}${k===f?' first':''}" ${past?'style="opacity:.4"':''}>${d.getDate()}<small>${k===f?'Llegada':ok?'Entrega':names[d.getDay()]}</small></div>`}
 $('#cal').innerHTML=h}
})();
