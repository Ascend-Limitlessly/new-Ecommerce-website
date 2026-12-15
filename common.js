/* Walk Man shared helpers: cart, wishlist, user, header, toast.
   Cart & wishlist live in this browser's localStorage (front-end demo). */
window.WM = (() => {
 const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
 const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } };
 const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
 const ic = {
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/></svg>',
  cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.4 12h11l2-8.5H7"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8Z"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 9h4l3 3.5V16h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>'
 };
 const cart = () => get('wmCart', []), wish = () => get('wmWish', []), user = () => get('wmUser', null);
 const count = () => cart().reduce((s, x) => s + (x.qty || 1), 0);
 const key = x => x.id + '|' + (x.size || '') + '|' + (x.col || '');
 const badges = () => {
  for (const id of ['cb']) { const b = document.getElementById(id); if (b) b.textContent = count(); }
  for (const id of ['wbd', 'wb']) { const b = document.getElementById(id); if (b) b.textContent = wish().length; }
 };
 const pop = id => { const b = document.getElementById(id); if (!b) return; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); };
 let tt;
 const toast = m => { let t = document.getElementById('toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role','status'); document.body.append(t); }
  t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2400); };
 const addToCart = item => {
  const c = cart(), k = key(item), f = c.find(x => key(x) === k);
  if (f) f.qty = Math.min(10, (f.qty || 1) + (item.qty || 1)); else c.push({ ...item, qty: item.qty || 1 });
  set('wmCart', c); badges(); pop('cb');
 };
 const setCart = c => { set('wmCart', c); badges(); };
 const inWish = id => wish().some(x => x.id === id);
 const toggleWish = item => {
  let w = wish(); const on = !w.some(x => x.id === item.id);
  w = on ? [...w, item] : w.filter(x => x.id !== item.id); set('wmWish', w); badges(); pop('wbd'); pop('wb'); return on;
 };
 const setWish = w => { set('wmWish', w); badges(); };

 /* header for inner pages */
 const NAV = [
  ['men','Men','men.html',[['All Sports Shoes','men.html'],['Running Shoes','men.html#running'],['Training Shoes','men.html#training'],['Casual Shoes','men.html#casual'],['Walking Shoes','men.html#walking'],['Sneakers','men.html#sneakers']]],
  ['women','Women','women.html',[['All Footwear','women.html'],['Sneakers','women.html#sneakers'],['Sandals','women.html#sandals'],['Heels','women.html#heels'],['Flats','women.html#flats']]],
  ['kids','Kids','kids.html',[['All Kids’ Footwear','kids.html'],['School Shoes','kids.html#school'],['Sports Shoes','kids.html#sports'],['Sandals','kids.html#sandals'],['Slippers','kids.html#slippers']]],
  ['brands','Brands','index.html#brands',[['Bata','index.html#brands'],['Red Tape','index.html#brands'],['Campus','index.html#brands'],['Woodland','index.html#brands'],['All brands','index.html#brands']]]
 ];
 const header = () => {
  const h = document.getElementById('hdr'); if (!h) return;
  const page = document.body.dataset.page || '', u = user();
  const LOGO = `<img class="wmlogo" src="walkman-logo.png" alt="Walk Man" width="214" height="38">`;
  const uName = u ? 'Hi, ' + esc(u.name.split(' ')[0]) : 'Login / Sign Up';
  h.innerHTML = `
<div class="top"><div class="wrap">
 <a class="logo" href="index.html" aria-label="Walk Man home">${LOGO}</a>
 <div class="search" role="search"><i class="bi bi-search" aria-hidden="true"></i><input id="q" type="search" placeholder="Search shoes, slippers..." aria-label="Search shoes, brands and styles" autocomplete="off" enterkeyhint="search"><div class="sugg" id="sugg" role="listbox"></div></div>
 <div class="acts">
  <button class="act only-m" type="button" id="sbtn" aria-label="Search"><i class="bi bi-search"></i></button>
  <a class="act hide-s" href="#" id="trackOrder"><i class="bi bi-box-seam"></i><span>Track Order</span></a>
  <a class="act${page==='wishlist'?' cur':''}" href="wishlist.html" aria-label="Wishlist"><i class="bi bi-heart"></i><span>Wishlist</span><i class="cnt" id="wbd">0</i></a>
  <a class="act${page==='cart'?' cur':''}" href="cart.html" aria-label="Cart"><i class="bi bi-bag"></i><span>Cart</span><i class="cnt" id="cb">0</i></a>
  <a class="act hide-s${page==='login'?' cur':''}" href="login.html"><i class="bi bi-person"></i><span>${uName}</span></a>
  <button class="act only-m" type="button" id="mbtn" aria-label="Open menu" aria-expanded="false" aria-controls="mmenu"><i class="bi bi-list"></i></button>
 </div>
</div></div>
<nav class="nav" aria-label="Main"><div class="wrap">
 <div class="it"><a href="index.html" class="${page==='home'?'on':''}">Home</a></div>
 ${NAV.map(([k,l,href,sub]) => `<div class="it"><a href="${href}" class="${k===page?'on':''}">${l} ${ic.chev}</a><div class="dd">${sub.map(([t,u]) => `<a href="${u}">${t}</a>`).join('')}</div></div>`).join('')}
 <div class="it"><a href="${['men','women','kids'].includes(page) ? '#' : 'women.html'}" id="sale">Sale</a></div>
</div></nav>
<div class="mscrim" id="mscrim"></div>
<aside class="mmenu" id="mmenu" aria-label="Menu" aria-hidden="true">
 <div class="mmh">${LOGO}<button class="act" type="button" id="mclose" aria-label="Close menu"><i class="bi bi-x-lg"></i></button></div>
 <nav class="mml"><a href="index.html"><i class="bi bi-house"></i>Home</a>${NAV.map(([k,l,href]) => `<a href="${href}" class="${k===page?'on':''}"><i class="bi bi-${{men:'person-standing',women:'person-standing-dress',kids:'emoji-smile',brands:'award'}[k]}"></i>${l}</a>`).join('')}<a href="women.html" id="msale"><i class="bi bi-tag"></i>Sale</a></nav>
 <nav class="mml sec"><a href="wishlist.html"><i class="bi bi-heart"></i>Wishlist</a><a href="cart.html"><i class="bi bi-bag"></i>Cart</a><a href="login.html"><i class="bi bi-person"></i>${uName}</a><a href="#" id="mtrack"><i class="bi bi-box-seam"></i>Track Order</a></nav>
</aside>`;
  badges();
  const tr = e => { e.preventDefault(); toast('Order tracking will appear here once online ordering is live.'); };
  document.getElementById('trackOrder').onclick = tr; document.getElementById('mtrack').onclick = e => { menu(false); tr(e); };
  /* mobile menu */
  const mm = document.getElementById('mmenu'), ms = document.getElementById('mscrim'), mb = document.getElementById('mbtn');
  const menu = o => { mm.classList.toggle('open', o); ms.classList.toggle('open', o); mm.setAttribute('aria-hidden', !o); mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; if (o) document.getElementById('mclose').focus(); };
  mb.onclick = () => menu(true); ms.onclick = () => menu(false); document.getElementById('mclose').onclick = () => menu(false);
  mm.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && mm.classList.contains('open')) { menu(false); mb.focus(); } });
  /* search: products + brands */
  const q = document.getElementById('q'), sg = document.getElementById('sugg');
  const sb = document.getElementById('sbtn'), topEl = sb.closest('.top');
  const sOpen = o => { topEl.classList.toggle('sopen', o); sb.setAttribute('aria-expanded', o); sb.innerHTML = o ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-search"></i>'; sb.setAttribute('aria-label', o ? 'Close search' : 'Search'); if (o) q.focus(); else { q.blur(); sg.classList.remove('open'); if (q.value) { q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); sg.classList.remove('open'); } } };
  sb.setAttribute('aria-expanded', 'false');
  sb.onclick = () => sOpen(!topEl.classList.contains('sopen'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && topEl.classList.contains('sopen')) sOpen(false); });
  const BR = ['Bata','Red Tape','Campus','Sparx','Relaxo','Paragon','Walkaroo','Liberty','Woodland','VKC Pride','Mochi','Metro Shoes','WalkMan'];
  const all = window.CAT ? Object.entries(window.CAT).flatMap(([k, c]) => c.products.map((p, i) => ({ ...p, page: k, img: p.img || `img/shop/${k}-${i + 1}.jpg` }))) : [];
  const show = () => {
   const v = q.value.trim().toLowerCase();
   if (!v) { sg.classList.remove('open'); return; }
   const m = all.filter(p => (p.n + ' ' + p.ty + ' ' + p.cat + ' walkman').toLowerCase().includes(v)).slice(0, 6);
   const b = BR.filter(x => x.toLowerCase().includes(v)).slice(0, 3);
   sg.innerHTML = (b.length ? b.map(x => `<a href="index.html#brands" role="option" class="br"><span class="bri"><i class="bi bi-award"></i></span><span><b>${esc(x)}</b><small>Brand</small></span></a>`).join('') : '')
    + (m.map(p => `<a href="${p.url || p.page + '.html'}" role="option"><img src="${p.img}" alt=""><span><b>${esc(p.n)}</b><small>${esc(p.ty)} · ${inr(p.pr)}</small></span></a>`).join(''))
    || `<p>No results for “${esc(q.value)}”</p>`;
   sg.classList.add('open');
  };
  q.addEventListener('input', show); q.addEventListener('focus', show);
  document.addEventListener('click', e => { if (!e.target.closest('.search')) sg.classList.remove('open'); });
  q.addEventListener('keydown', e => { if (e.key === 'Escape') { sg.classList.remove('open'); q.blur(); } if (e.key === 'Enter') { const a = sg.querySelector('a'); if (a && !document.getElementById('grid')) location.href = a.getAttribute('href'); } });
 };
 if (document.getElementById('hdr')) header(); else document.addEventListener('DOMContentLoaded', () => { header(); badges(); });
 badges();
 return { esc, inr, ic, cart, wish, user, count, addToCart, setCart, toggleWish, inWish, setWish, badges, toast, setUser: u => { set('wmUser', u); }, key };
})();
