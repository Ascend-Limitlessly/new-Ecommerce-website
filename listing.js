{
const C = window.PAGE;
const $ = s => document.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr = n => '₹' + n.toLocaleString('en-IN');
const COL = {black:'#111',white:'#fff',navy:'#1f3a7a',blue:'#2f6fd6',red:'#d0021b',grey:'#b5b5b5',green:'#2e9b3a',pink:'#f28aa8',yellow:'#f5c518',purple:'#8d5bd6',teal:'#22c3b5',beige:'#d8c3a5',maroon:'#7d1a30',lightblue:'#8cc6ef'};
const ic = {
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="m6 15 6-6 6 6"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/></svg>',
  cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.4 12h11l2-8.5H7"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8Z"/></svg>'
};

const toast = WM.toast;
/* ---- filters ---- */
const P = C.products.map((p,i)=>({...p,id:p.id||C.key+'-'+(i+1),img:p.img||`img/shop/${C.key}-${i+1}.jpg`,off:Math.round((1-p.pr/p.mrp)*100),idx:i}));
const prices = P.map(p=>p.pr), PMIN = Math.floor(Math.min(...prices)/100)*100, PMAX = Math.ceil(Math.max(...prices)/100)*100;
const F = {cat:new Set(), gen:new Set(), size:new Set(), col:new Set(), min:PMIN, max:PMAX, disc:0, q:'', sort:'pop', page:1};
const cnt = fn => P.filter(fn).length;
const colors = [...new Set(P.map(p=>p.col))];
const grp = (id,title,body,shut) => `<div class="fg${shut?' shut':''}" id="${id}"><button type="button" aria-expanded="${!shut}">${title}${ic.up}</button><div class="fb">${body}</div></div>`;
const cks = (name,items) => items.map(([v,l])=>`<label class="ck"><input type="checkbox" name="${name}" value="${esc(v)}"> ${esc(l)} <small>(${cnt(p=>name==='cat'?p.cat===v:p.gen===v)})</small></label>`).join('');
$('#side').innerHTML = `
<div class="sh"><h2>Filters</h2><button class="clr" id="clr" type="button">Clear All</button></div>
${grp('f-cat','Category',`<label class="ck"><input type="checkbox" name="all" checked> ${esc(C.allLabel)} <small>(${P.length})</small></label>`+cks('cat',C.cats.map(c=>[c,c])))}
${C.genders?grp('f-gen','Gender',cks('gen',C.genders.map(g=>[g,g]))):''}
${grp('f-brand','Brand',`<label class="ck"><input type="checkbox" checked disabled> WalkMan <small>(${P.length})</small></label><a class="more" href="index.html#brands">+ More Brands</a>`)}
${grp('f-size','Size (UK)',`<div class="sizes">${C.sizes.map(s=>`<button type="button" data-s="${s}" aria-pressed="false">${s}</button>`).join('')}</div>`)}
${grp('f-col','Color',`<div class="cols">${colors.map(c=>`<button type="button" data-c="${c}" title="${c}" aria-label="${c}" aria-pressed="false" style="background:${COL[c]||c}"></button>`).join('')}</div>`)}
${grp('f-price','Price',`<div class="range"><div class="tr"></div><div class="fill" id="rf"></div><input type="range" id="rmin" min="${PMIN}" max="${PMAX}" step="100" value="${PMIN}" aria-label="Minimum price"><input type="range" id="rmax" min="${PMIN}" max="${PMAX}" step="100" value="${PMAX}" aria-label="Maximum price"></div><div class="pv" id="pv"></div>`)}
${grp('f-disc','Discount',[10,20,30].map(d=>`<label class="ck"><input type="radio" name="disc" value="${d}" style="border-radius:50%"> ${d}% and above <small>(${cnt(p=>p.off>=d)})</small></label>`).join(''))}`;

/* ---- results ---- */
const PER = 12;
const sorters = {pop:(a,b)=>b.rv-a.rv, low:(a,b)=>a.pr-b.pr, high:(a,b)=>b.pr-a.pr, disc:(a,b)=>b.off-a.off, rate:(a,b)=>b.rt-a.rt, new:(a,b)=>(b.tag==='New Arrival')-(a.tag==='New Arrival')||a.idx-b.idx};
const card = p => {
 const t = p.tag ? `<span class="tag ${p.tag==='LED Lights'?'led':p.tag==='New Arrival'?'new':''}">${esc(p.tag)}</span>` : '';
 const inCart = WM.cart().some(x=>x.id===p.id), w = WM.inWish(p.id);
 return `<article class="pd"><div class="im">${t}<button class="wl${w?' on':''}" data-id="${p.id}" aria-label="Wishlist ${esc(p.n)}" aria-pressed="${w}">${ic.heart}</button>${p.url?`<a class="lk" href="${p.url}">`:''}<img src="${p.img}" alt="${esc(p.n)}, ${esc(p.ty)}" loading="lazy" width="1080" height="800">${p.url?'</a>':''}</div>
 <div class="body">${p.url?`<a href="${p.url}"><b>${esc(p.n)}</b></a>`:`<b>${esc(p.n)}</b>`}<span class="ty">${esc(p.ty)}</span>
 <div class="rt">${ic.star}<strong>${p.rt}</strong><em>(${p.rv.toLocaleString('en-IN')})</em></div>
 <div class="pr"><strong>${inr(p.pr)}</strong><s>${inr(p.mrp)}</s><span>${p.off}% OFF</span></div>
 <button class="add${inCart?' done':''}" data-id="${p.id}">${ic.cart}${inCart?'In Cart':'Add to Cart'}</button></div></article>`;
};
const render = () => {
 const q = F.q.trim().toLowerCase();
 let list = P.filter(p =>
  (!F.cat.size || F.cat.has(p.cat)) && (!F.gen.size || F.gen.has(p.gen)) &&
  (!F.size.size || p.sz.some(s=>F.size.has(String(s)))) && (!F.col.size || F.col.has(p.col)) &&
  p.pr>=F.min && p.pr<=F.max && p.off>=F.disc &&
  (!q || (p.n+' '+p.ty+' '+p.cat).toLowerCase().includes(q)));
 list.sort(sorters[F.sort]||sorters.pop);
 const pages = Math.max(1, Math.ceil(list.length/PER)); F.page = Math.min(F.page,pages);
 const show = list.slice((F.page-1)*PER, F.page*PER);
 $('#count').textContent = `(${list.length} product${list.length===1?'':'s'})`;
 $('#grid').innerHTML = show.length ? show.map(card).join('') : `<div class="empty"><b>No products match these filters</b>Try removing a filter or <button class="clr" type="button" data-clear>clear all filters</button>.</div>`;
 $('#pg').innerHTML = `<button class="pn" ${F.page<=1?'disabled':''} data-p="${F.page-1}">‹ Previous</button>${Array.from({length:pages},(_,i)=>`<button class="${i+1===F.page?'on':''}" data-p="${i+1}" aria-label="Page ${i+1}">${i+1}</button>`).join('')}<button class="pn nx" ${F.page>=pages?'disabled':''} data-p="${F.page+1}">Next ›</button>`;
 const n = F.cat.size+F.gen.size+F.size.size+F.col.size+(F.disc?1:0)+(F.min>PMIN||F.max<PMAX?1:0);
 $('#fn').textContent = n; $('#fn').hidden = !n;
 const all = document.querySelector('input[name=all]'); if (all) all.checked = !F.cat.size;
};
const priceUI = () => {const a=+$('#rmin').value,b=+$('#rmax').value; F.min=Math.min(a,b); F.max=Math.max(a,b);
 const L=(F.min-PMIN)/(PMAX-PMIN)*100, R=(F.max-PMIN)/(PMAX-PMIN)*100; $('#rf').style.left=L+'%'; $('#rf').style.width=(R-L)+'%';
 $('#pv').textContent = inr(F.min)+' – '+inr(F.max);};
priceUI();

/* ---- events ---- */
const side = $('#side');
side.addEventListener('change', e => {
 const t = e.target; F.page = 1;
 if (t.name==='all'){ F.cat.clear(); side.querySelectorAll('input[name=cat]').forEach(i=>i.checked=false); }
 if (t.name==='cat') t.checked ? F.cat.add(t.value) : F.cat.delete(t.value);
 if (t.name==='gen') t.checked ? F.gen.add(t.value) : F.gen.delete(t.value);
 if (t.name==='disc') F.disc = +t.value;
 render();
});
side.addEventListener('input', e => { if (e.target.type==='range'){ priceUI(); F.page=1; render(); } });
side.addEventListener('click', e => {
 const g = e.target.closest('.fg>button'); if (g){ const f=g.parentNode; f.classList.toggle('shut'); g.setAttribute('aria-expanded',!f.classList.contains('shut')); return; }
 const s = e.target.closest('[data-s]'); if (s){ const v=s.dataset.s; F.size.has(v)?F.size.delete(v):F.size.add(v); s.classList.toggle('on'); s.setAttribute('aria-pressed',s.classList.contains('on')); F.page=1; render(); return; }
 const c = e.target.closest('[data-c]'); if (c){ const v=c.dataset.c; F.col.has(v)?F.col.delete(v):F.col.add(v); c.classList.toggle('on'); c.setAttribute('aria-pressed',c.classList.contains('on')); F.page=1; render(); }
});
const clearAll = () => {
 F.cat.clear();F.gen.clear();F.size.clear();F.col.clear();F.disc=0;F.page=1;F.q='';$('#q').value='';
 side.querySelectorAll('input[type=checkbox]:not([disabled]),input[type=radio]').forEach(i=>i.checked=false);
 side.querySelectorAll('.on').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-pressed','false')});
 $('#rmin').value=PMIN;$('#rmax').value=PMAX;priceUI();render();
};
$('#clr').onclick = clearAll;
$('#sort').onchange = e => { F.sort = e.target.value; F.page=1; render(); };
$('#q').addEventListener('input', e => { F.q = e.target.value; F.page=1; render(); });
$('#sale').onclick = e => { e.preventDefault(); F.sort='disc'; $('#sort').value='disc'; render(); $('#grid').scrollIntoView({behavior:'smooth',block:'start'}); toast('Showing the biggest discounts first'); };
$('#pg').addEventListener('click', e => { const b=e.target.closest('[data-p]'); if(!b||b.disabled)return; F.page=+b.dataset.p; render(); $('#res').scrollIntoView({behavior:'smooth'}); });
$('#grid').addEventListener('click', e => {
 if (e.target.closest('[data-clear]')) return clearAll();
 const w = e.target.closest('.wl');
 if (w){ const p=P.find(x=>x.id===w.dataset.id); const on=WM.toggleWish({id:p.id,n:p.n,ty:p.ty,pr:p.pr,mrp:p.mrp,img:p.img,url:p.url||(C.key+'.html')}); w.classList.toggle('on',on); w.setAttribute('aria-pressed',on); toast(on?'Saved to wishlist':'Removed from wishlist'); return; }
 const a = e.target.closest('.add');
 if (a){ const p=P.find(x=>x.id===a.dataset.id);
  WM.addToCart({id:p.id,n:p.n,ty:p.ty,pr:p.pr,mrp:p.mrp,img:p.img,url:p.url||(C.key+'.html')}); a.classList.add('done'); a.innerHTML=ic.cart+'In Cart'; toast(p.n+' added to cart'); }
});
/* mobile filter drawer */
const scrim = $('#scrim');
const drawer = o => { side.classList.toggle('open',o); scrim.classList.toggle('open',o); document.body.style.overflow = o?'hidden':''; };
$('#fbtn').onclick = () => drawer(true); scrim.onclick = () => drawer(false); $('#apply').onclick = () => drawer(false);
addEventListener('keydown', e => { if (e.key==='Escape') drawer(false); });

/* deep link: page.html#running etc. */
const fromHash = () => {
 const h = location.hash.slice(1); if (!h) return;
 const m = C.cats.find(c => c.toLowerCase().startsWith(h));
 if (m){ F.cat = new Set([m]); side.querySelectorAll('input[name=cat]').forEach(i=>i.checked = i.value===m); F.page=1; render(); }
};
render(); fromHash(); addEventListener('hashchange', fromHash);
}
