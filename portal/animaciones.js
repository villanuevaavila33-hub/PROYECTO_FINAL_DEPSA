/* DEPSA | Animaciones de interfaz mediante Web Animations API.
 * Mejora progresiva: no modifica datos, navegación ni formularios. */
(() => {
  'use strict';
  if (!Element.prototype.animate || !window.matchMedia) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const seen = new WeakSet(), active = new Set();
  const easing = 'cubic-bezier(.2,.75,.25,1)';
  const selector = [
    'main > section', 'main > .box', 'main > h1', 'main > .lead',
    '.cat', '.acc', '.photo-card', '.editorial-photo', '.editorial-copy',
    '.service-card', '.retail-banner', '.retail-benefits', '.category-side',
    '.ticket', '.grid > .card', '.how li', '.account-grid > .box',
    '.page > .box', '.page > form', '.cal', '.footer-columns',
    '.login-photo', '.login-box', '#view .staff-context', '#view .context-metric',
    '#view .home-tile', '#view .dash-welcome', '#view .stat', '#view .panel',
    '#view .dashboard-grid > *', '#view .chart-area', '#view .monthly-bars'
  ].join(',');
  function play(el, frames, options) {
    if (reduced.matches || document.hidden || !el.isConnected) return;
    try {
      const a = el.animate(frames, { easing, fill: 'none', ...options });
      active.add(a);
      const clear = () => active.delete(a);
      a.addEventListener('finish', clear, { once: true });
      a.addEventListener('cancel', clear, { once: true });
      return a;
    } catch { /* La interfaz permanece utilizable sin animación. */ }
  }
  function visible(el) {
    return !el.closest('[hidden], .hidden, .d-none') && el.getClientRects().length > 0;
  }
  function reveal(el, delay = 0) {
    if (seen.has(el) || !visible(el)) return;
    seen.add(el);
    // Evita mover el formulario que el usuario está editando.
    if (el.contains(document.activeElement) && document.activeElement !== document.body) return;
    play(el, [{opacity:.55, transform:'translateY(9px)'}, {opacity:1, transform:'translateY(0)'}], {duration:360, delay:Math.min(delay,100)});
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach((entry,i) => {
      if (!entry.isIntersecting || !visible(entry.target)) return;
      observer.unobserve(entry.target);
      reveal(entry.target,i*22);
    });
  }, {threshold:0.05}) : null;
  function scan(root = document) {
    if (reduced.matches) return;
    const elements = [...(root.querySelectorAll ? root.querySelectorAll(selector) : [])];
    if (root.matches?.(selector)) elements.unshift(root);
    elements.forEach((el,i) => {
      if (seen.has(el)) return;
      // Solo un nivel de entrada: evita sumar desplazamientos padre/hijo.
      if (el.parentElement?.closest(selector) && !el.matches('.grid > .card, #view .home-tile, #view .stat, #view .context-metric')) return;
      if (observer) observer.observe(el); else reveal(el,i*18);
    });
  }
  function start() {
    scan();
    let scheduled = false;
    const dialogs = new WeakMap();
    const mo = new MutationObserver(records => {
      if (reduced.matches) return;
      for (const r of records) {
        if (r.type === 'attributes' && r.target.matches('dialog')) {
          const el = r.target;
          if (el.open && !dialogs.get(el)) play(el,[{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:200});
          dialogs.set(el,el.open);
        }
      }
      if (!scheduled) { scheduled = true; requestAnimationFrame(() => {scheduled=false;scan();}); }
    });
    mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden','class','style']});
    document.addEventListener('click',e=>{
      const b=e.target.closest?.('button, .btn');
      if (!b || b.disabled || b.getAttribute('aria-disabled')==='true') return;
      // La respuesta visual es breve; no demora el evento original.
      play(b,[{scale:1},{scale:.97},{scale:1}],{duration:170});
      if (b.matches('[data-add],[data-dec]')) requestAnimationFrame(()=>{
        const total=document.querySelector('#tot');
        if(total) play(total,[{opacity:.65},{opacity:1}],{duration:230});
      });
    });
    const stop = () => {
      if (!reduced.matches) { scan(); return; }
      observer?.disconnect();
      for (const a of active) a.cancel();
      active.clear();
    };
    if(reduced.addEventListener) reduced.addEventListener('change',stop);
    else reduced.addListener?.(stop);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
