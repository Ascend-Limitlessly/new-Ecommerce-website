/* Walk Man store admin — front-end demo. All data lives in this browser's localStorage (key: wmAdmin). */
{
const KEY = 'wmAdmin', VER = 1;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr = n => '₹' + Math.round(+n || 0).toLocaleString('en-IN');
const pad = n => String(n).padStart(2, '0');
const dkey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const fdate = s => { const d = new Date(s); return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
const fdt = s => { const d = new Date(s); return fdate(s) + ', ' + d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }); };
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast('Could not save: browser storage is full. Use smaller images.'); return false; } };
let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2600); };
const I = {
 dash:'<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>',
 box:'<path d="M12 2.5 3.5 7v10l8.5 4.5 8.5-4.5V7Z"/><path d="M3.5 7 12 11.5 20.5 7M12 11.5v10"/>',
 tag:'<path d="M3 3h8l10 10-8 8L3 11Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
 cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.4 12h11l2-8.5H7"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.9.7 3.1 2.5 3.5 5.2"/>',
 pct:'<path d="M5 19 19 5"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
 warn:'<path d="M12 3 2 20h20Z"/><path d="M12 10v4M12 17v.5"/>',
 truck:'<path d="M2 6h12v10H2zM14 9h4l3 3.5V16h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
 shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6Z"/><circle cx="12" cy="11" r="2.5"/><path d="M8.5 17c.7-1.6 2-2.5 3.5-2.5s2.8.9 3.5 2.5"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16Z"/>', trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', dl:'<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>', copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 home:'<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3Z"/>', bag:'<path d="M5 8h14l-1 13H6Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>', grid:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>', badge:'<path d="M12 2 4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5Z"/><path d="M9 12h6M12 9v6"/>', upbox:'<path d="M3 9 12 4l9 5v10l-9 4-9-4Z"/><path d="M12 15V9M9.5 11.5 12 9l2.5 2.5"/>', gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>', bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>', chev:'<path d="m6 9 6 6 6-6"/>', chevr:'<path d="m9 6 6 6-6 6"/>', cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>', star:'<path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8Z" fill="currentColor"/>', boxplus:'<path d="M3 8 12 3l9 5v9l-9 5-9-5Z"/><path d="M12 9v7M8.5 12.5h7"/>', print:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M6 14h12v7H6z"/>', store:'<path d="M3 9 5 4h14l2 5M4 9v11h16V9M3 9h18M9 20v-6h6v6"/>', out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'
};
const ic = (k, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${extra}>${I[k]}</svg>`;

/* ---------- seed ---------- */
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = a => a[Math.floor(rnd() * a.length)];
const COLORS = {black:'Black',white:'White',navy:'Navy',blue:'Blue',red:'Red',grey:'Grey',green:'Green',pink:'Pink',yellow:'Yellow',purple:'Purple',teal:'Teal',beige:'Beige',maroon:'Maroon'};
const SEC = { men: 'Men', women: 'Women', kids: 'Kids' };
const BRANDS = ['WalkMan','Bata','Red Tape','Campus','Sparx','Relaxo','Paragon','Walkaroo','Liberty','Woodland','VKC Pride','Mochi','Metro Shoes'];
let cq = '', pf = { q: '', sec: '', cat: '', st: '' }, of = { q: '', s: '' }, rr;
const SECTIONS = [['dashboard','Dashboard','dash'],['products','Products','box'],['catalog','Categories & Brands','tag'],['orders','Orders','cart'],['customers','Customers','users'],['marketing','Coupons & Offers','pct'],['inventory','Inventory','warn'],['shipping','Shipping','truck'],['reports','Reports','chart'],['staff','Staff & Roles','shield'],['settings','Settings','gear']];
function seedData() {
 seed = 7;
 const base = window.CAT_BASE || window.CAT || {};
 const products = [];
 for (const k of ['men', 'women', 'kids']) (base[k]?.products || []).forEach((p, i) => {
  const code = k[0].toUpperCase() + (i + 1);
  products.push({ id: `${k}-${i + 1}`, section: k, name: p.n, type: p.ty, cat: p.cat, brand: 'WalkMan', price: p.pr, mrp: p.mrp, tag: p.tag || '', status: 'active',
   rating: p.rt, reviews: p.rv, color: p.col, gender: p.gen || '', url: p.url || '', desc: '',
   images: [p.img || `img/shop/${k}-${i + 1}.jpg`],
   variants: p.sz.map(s => ({ size: String(s), color: COLORS[p.col] || p.col, sku: `WM-${code}-${s}`, stock: rnd() < .1 ? Math.floor(rnd() * 4) : 6 + Math.floor(rnd() * 25) }))
  });
 });
 const cats = []; for (const p of products) if (!cats.some(c => c.section === p.section && c.name === p.cat)) cats.push({ id: uid('c'), section: p.section, name: p.cat });
 const names = ['Priya Raman','Arjun Kumar','Divya Shankar','Karthik Rajan','Meena Subramanian','Rahul Venkat','Anitha Mohan','Suresh Babu','Lakshmi Narayanan','Vignesh Prabhu','Kavya Iyer','Manoj Krishnan','Deepa Srinivasan','Harish Gopal','Nandhini Ravi','Sanjay Murthy'];
 const areas = [['Ambattur','Chennai','Tamil Nadu'],['Avadi','Chennai','Tamil Nadu'],['Anna Nagar','Chennai','Tamil Nadu'],['Mogappair','Chennai','Tamil Nadu'],['Velachery','Chennai','Tamil Nadu'],['Gandhipuram','Coimbatore','Tamil Nadu'],['Koramangala','Bengaluru','Karnataka'],['Kakkanad','Kochi','Kerala'],['Madhapur','Hyderabad','Telangana'],['Andheri','Mumbai','Maharashtra']];
 const customers = names.map((n, i) => { const a = areas[i % areas.length]; return { id: 'CU' + (1001 + i), name: n, email: n.toLowerCase().replace(/[^a-z]+/g, '.') + '@example.com', phone: '9' + String(800000000 + Math.floor(rnd() * 99999999)).slice(0, 9), area: a[0], city: a[1], state: a[2], joined: new Date(Date.now() - (60 + i * 9) * 864e5).toISOString(), blocked: false }; });
 const shipping = { freeLimit: 999, cod: true, codFee: 0, zones: [
  { id: uid('z'), name: 'Chennai (local)', states: 'Tamil Nadu — Chennai', charge: 49, days: '1–2' },
  { id: uid('z'), name: 'Tamil Nadu', states: 'Tamil Nadu', charge: 59, days: '2–3' },
  { id: uid('z'), name: 'South India', states: 'Karnataka, Kerala, Andhra Pradesh, Telangana, Puducherry', charge: 79, days: '3–5' },
  { id: uid('z'), name: 'Rest of India', states: 'All other states', charge: 99, days: '4–7' }] };
 const zoneFor = (st, city) => st === 'Tamil Nadu' ? (city === 'Chennai' ? shipping.zones[0] : shipping.zones[1]) : ['Karnataka','Kerala','Andhra Pradesh','Telangana','Puducherry'].includes(st) ? shipping.zones[2] : shipping.zones[3];
 const orders = [];
 for (let i = 0; i < 120; i++) {
  const age = Math.floor(rnd() * 64), d = new Date(Date.now() - age * 864e5 - Math.floor(rnd() * 10) * 36e5);
  const cu = pick(customers), n = 1 + Math.floor(rnd() * (rnd() < .3 ? 3 : 1.6)), items = [];
  for (let j = 0; j < n; j++) { const p = pick(products), v = pick(p.variants); items.push({ pid: p.id, name: p.name, sku: v.sku, size: v.size, color: v.color, price: p.price, qty: rnd() < .15 ? 2 : 1, img: p.images[0] }); }
  const sub = items.reduce((s, x) => s + x.price * x.qty, 0), z = zoneFor(cu.state, cu.city), ship = sub >= shipping.freeLimit ? 0 : z.charge;
  const disc = rnd() < .22 ? Math.round(sub * .1) : 0;
  let status = age > 9 ? (rnd() < .1 ? 'Cancelled' : 'Delivered') : age > 4 ? pick(['Shipped', 'Delivered', 'Shipped']) : age > 1 ? pick(['Confirmed', 'Shipped', 'Pending']) : pick(['Pending', 'Pending', 'Confirmed']);
  orders.push({ id: 'WM' + (24100 + i), date: d.toISOString(), customer: cu.id, cname: cu.name, phone: cu.phone, email: cu.email, address: `${12 + i}, ${['2nd Main Rd','Gandhi St','Lake View Rd','MG Road','Nehru St'][i % 5]}, ${cu.area}, ${cu.city}, ${cu.state}`, items, subtotal: sub, discount: disc, coupon: disc ? 'WELCOME10' : '', shipping: ship, total: sub - disc + ship, payment: pick(['UPI', 'UPI', 'Card', 'Cash on Delivery']), status, cancelReason: status === 'Cancelled' ? pick(['Customer changed mind', 'Size not available', 'Address not reachable']) : '', history: [{ s: 'Pending', t: d.toISOString() }] });
 }
 orders.sort((a, b) => b.date.localeCompare(a.date));
 const exp = d => dkey(new Date(Date.now() + d * 864e5));
 return { v: VER, lowStock: 5, products, cats, brands: BRANDS.map(n => ({ id: uid('b'), name: n })), customers, orders, shipping,
  coupons: [
   { id: uid('k'), code: 'WELCOME10', type: 'percent', value: 10, min: 999, max: 300, expiry: exp(60), limit: 500, used: 13, active: true, desc: '10% off your first order' },
   { id: uid('k'), code: 'FLAT200', type: 'flat', value: 200, min: 1999, max: 0, expiry: exp(25), limit: 200, used: 41, active: true, desc: '₹200 off on ₹1,999+' },
   { id: uid('k'), code: 'FREESHIP', type: 'ship', value: 0, min: 499, max: 0, expiry: exp(14), limit: 0, used: 77, active: true, desc: 'Free delivery on ₹499+' },
   { id: uid('k'), code: 'DIWALI25', type: 'percent', value: 25, min: 1499, max: 500, expiry: exp(-20), limit: 300, used: 288, active: false, desc: 'Festive sale (ended)' }],
  offers: [
   { id: uid('o'), name: 'Walk Man Weekend — Buy 2 Get 40% off lowest priced pair', scope: 'All products', value: 40, start: exp(-2), end: exp(5), active: true },
   { id: uid('o'), name: 'Kids Back-to-School 15% off', scope: 'Kids', value: 15, start: exp(-10), end: exp(20), active: true }],
  roles: {
   Owner: SECTIONS.map(s => s[0]),
   Manager: SECTIONS.map(s => s[0]).filter(s => s !== 'staff'),
   'Inventory Staff': ['dashboard', 'products', 'catalog', 'inventory'],
   'Support Staff': ['dashboard', 'orders', 'customers'] },
  staff: [
   { id: uid('s'), name: 'Store Owner', email: 'admin@walkman.in', role: 'Owner', active: true, last: new Date().toISOString() },
   { id: uid('s'), name: 'Ramesh K', email: 'ramesh@walkman.in', role: 'Manager', active: true, last: new Date(Date.now() - 864e5).toISOString() },
   { id: uid('s'), name: 'Anu S', email: 'anu@walkman.in', role: 'Inventory Staff', active: true, last: new Date(Date.now() - 3 * 864e5).toISOString() },
   { id: uid('s'), name: 'Joseph M', email: 'joseph@walkman.in', role: 'Support Staff', active: false, last: new Date(Date.now() - 20 * 864e5).toISOString() }] };
}
let D = get(KEY, null);
if (!D || D.v !== VER) { D = seedData(); put(KEY, D); }
const save = () => put(KEY, D);

/* storefront orders placed from cart.html */
(function mergePlaced() {
 const q = get('wmPlaced', []); if (!q.length) return;
 for (const o of q) {
  if (D.orders.some(x => x.id === o.id)) continue;
  D.orders.unshift(o);
  for (const it of o.items) { const p = D.products.find(x => x.id === it.pid); const v = p && (p.variants.find(v => String(v.size) === String(it.size)) || (!it.size && p.variants[0])); if (v) { v.stock = Math.max(0, v.stock - it.qty); it.sku = it.sku || v.sku; it.color = it.color || v.color; } }
  if (o.coupon) { const k = D.coupons.find(k => k.code === o.coupon); if (k) k.used++; }
  let c = D.customers.find(c => c.email && c.email === o.email);
  if (!c) { c = { id: 'CU' + (1001 + D.customers.length), name: o.cname, email: o.email, phone: o.phone || '', area: '', city: '', state: '', joined: o.date, blocked: false }; D.customers.push(c); }
  o.customer = c.id;
 }
 put('wmPlaced', []); save();
})();

/* ---------- auth & roles ---------- */
let me = null; try { me = JSON.parse(sessionStorage.getItem('wmAdminMe')) || null; } catch (e) {}
const setMe = v => { me = v; try { v ? sessionStorage.setItem('wmAdminMe', JSON.stringify(v)) : sessionStorage.removeItem('wmAdminMe'); } catch (e) {} };
const allowed = () => D.roles[me?.role] || [];
const can = s => me?.role === 'Owner' || allowed().includes(s);

/* ---------- helpers ---------- */
const stockOf = p => p.variants.reduce((s, v) => s + (+v.stock || 0), 0);
const lowVariants = () => D.products.flatMap(p => p.variants.filter(v => +v.stock <= D.lowStock).map(v => ({ p, v })));
const validOrders = () => D.orders.filter(o => o.status !== 'Cancelled');
const daysAgo = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - n); return d; };
const inRange = (o, from, to) => { const d = new Date(o.date); return d >= from && d < to; };
const statusPill = s => `<span class="pill s-${s}">${s}</span>`;
const stockPill = n => n <= 0 ? '<span class="pill s-out">Out of stock</span>' : n <= D.lowStock ? `<span class="pill s-low">Low · ${n}</span>` : `<span class="pill s-on">${n} in stock</span>`;
const STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];
const opt = (list, cur) => list.map(x => { const [v, l] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(v)}"${String(v) === String(cur) ? ' selected' : ''}>${esc(l)}</option>`; }).join('');
const modal = (html, size) => { const m = $('#md'); m.className = 'md' + (size ? ' ' + size : ''); m.innerHTML = html; $('#mw').classList.add('open'); document.body.style.overflow = 'hidden'; const f = m.querySelector('input,select,textarea,button:not(.ib)'); f && setTimeout(() => f.focus(), 30); };
const close = () => { $('#mw').classList.remove('open'); document.body.style.overflow = ''; };
$('#mw').addEventListener('click', e => { if (e.target.id === 'mw' || e.target.closest('[data-close]')) close(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#mw').classList.contains('open')) close(); });
const confirmBox = (msg, ok, label = 'Delete') => { modal(`<div class="mh"><h2>Are you sure?</h2><button class="ib" data-close aria-label="Close">✕</button></div><div class="mb"><p style="margin:0">${msg}</p></div><div class="mf"><button class="btn g" data-close>Cancel</button><button class="btn" id="cfOk">${label}</button></div>`, 'sm'); $('#cfOk').onclick = () => { close(); ok(); }; };
const download = (name, text, mime) => { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: mime })); a.download = name; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); toast('Downloading ' + name); } catch (e) { toast('Download blocked here. Use Copy instead.'); } };
const csv = rows => rows.map(r => r.map(c => { const s = String(c ?? ''); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(',')).join('\n');
const copy = async t => { try { await navigator.clipboard.writeText(t); toast('Copied. Paste it into Excel or Google Sheets.'); } catch (e) { toast('Copy was blocked by the browser.'); } };
const loadXLSX = () => new Promise((res, rej) => { if (window.XLSX) return res(window.XLSX); const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = () => res(window.XLSX); s.onerror = rej; document.head.append(s); });
const excel = async (name, sheets) => { try { const X = await loadXLSX(); const wb = X.utils.book_new(); for (const [sn, rows] of sheets) X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet(rows), sn.slice(0, 31)); X.writeFile(wb, name); toast('Downloading ' + name); } catch (e) { toast('Excel export needs an internet connection, or use CSV.'); } };
const resizeImg = file => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const s = Math.min(1, 900 / im.width), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .82)); }; im.onerror = rej; im.src = r.result; }; r.onerror = rej; r.readAsDataURL(file); });

/* ---------- shell ---------- */
const root = $('#root');
const NAV = [
 ['dashboard','Dashboard','home','dashboard'],
 ['products','Products','bag','products',[['products','All products'],['products-add','Add product'],['products-low','Low stock']]],
 ['categories','Categories','grid','catalog'],
 ['brands','Brands','badge','catalog'],
 ['orders','Orders','cart','orders',[['orders','All orders'],['orders-pending','Pending'],['orders-shipped','Shipped'],['orders-cancelled','Cancelled']]],
 ['customers','Customers','users','customers'],
 ['marketing','Coupons & Offers','tag','marketing'],
 ['inventory','Inventory','upbox','inventory'],
 ['shipping','Shipping Settings','truck','shipping'],
 ['reports','Reports','chart','reports'],
 ['staff','Staff & Roles','shield','staff'],
 ['settings','Settings','gear','settings']];
const DESC = { products:'Add, edit and price your products, variants and stock.', categories:'Organise products into sections and categories.', brands:'Brands you can assign to products.', orders:'Track, update, invoice and cancel orders.', customers:'Everyone who has ordered from your store.', marketing:'Coupon codes and sale campaigns.', inventory:'Low-stock alerts and quick restocking.', shipping:'Delivery zones, charges and the free-shipping limit.', reports:'Sales reports with CSV and Excel export.', staff:'Staff accounts and what each role can access.', settings:'Store details for invoices, plus data tools.' };
let mini = get('wmAdminMini', false), sbw = Math.min(380, Math.max(200, +get('wmAdminSbw', 256) || 256));
const notes = () => { const pend = D.orders.filter(o => o.status === 'Pending'), low = lowVariants(), out = low.filter(x => +x.v.stock <= 0).length, n = [];
 if (can('inventory') && out) n.push({ h: '#inventory', i: 'warn', c: 'r', t: `${out} sizes are out of stock`, s: 'Restock them from Inventory' });
 if (can('inventory') && low.length - out) n.push({ h: '#inventory', i: 'upbox', c: 'o', t: `${low.length - out} sizes are low on stock`, s: `At or below ${D.lowStock} units` });
 if (can('orders')) pend.slice(0, 5).forEach(o => n.push({ o: o.id, i: 'cart', c: 'b', t: `New order ${o.id} · ${inr(o.total)}`, s: `${o.cname} · ${fdate(o.date)}` }));
 return n; };
function shell() {
 const h = location.hash.slice(1) || 'dashboard', base = h.split('-')[0], arg = h.slice(base.length + 1);
 let item = NAV.find(n => n[0] === (base === 'catalog' ? 'categories' : base));
 if (!item || !can(item[3])) item = NAV.find(n => can(n[3]));
 const r = item[0], perm = item[3], nts = notes(), first = /^store owner$/i.test(me.name) ? 'Admin' : me.name.split(' ')[0];
 const badge = { orders: D.orders.filter(o => o.status === 'Pending').length, inventory: lowVariants().length };
 root.innerHTML = `<div class="app${mini ? ' mini' : ''}" id="app" style="--sbw:${sbw}px"><aside class="sb" id="sb"><div class="rz" id="rz" role="separator" aria-orientation="vertical" aria-label="Resize sidebar" tabindex="0" title="Drag to resize · double-click to reset"></div>
  <a class="brand" href="#dashboard"><img src="walkman-logo.png" alt="Walk Man admin"></a>
  <nav aria-label="Admin">${NAV.filter(n => can(n[3])).map(([k, l, i, p, sub]) => { const on = k === r; return `<div class="ni${on ? ' open' : ''}"><a href="#${k}" class="${on ? 'on' : ''}" title="${l}">${ic(i)}<span>${l}</span>${badge[k] ? `<i>${badge[k]}</i>` : ''}${sub ? `<b class="cv">${ic('chev')}</b>` : ''}</a>${sub && on ? `<div class="sub">${sub.map(([sh, sl]) => `<a href="#${sh}" class="${h === sh || (sh === k && h === k) ? 'cur' : ''}">${sl}</a>`).join('')}</div>` : ''}</div>`; }).join('')}</nav>
  <div class="foot"><div class="fc"><b>Walk Man Store</b><span>Admin data is saved in this browser only.</span><a class="btn sm" href="index.html" target="_blank" rel="noopener">View store ↗</a></div><p>Designed by Ascend Limitlessly</p></div>
 </aside><div class="scrim" id="scrim"></div>
 <div class="main"><header class="tb"><button class="ham" id="ham" aria-label="Toggle menu"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <div class="gs"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="gq" type="search" placeholder="Search products, orders, customers..." aria-label="Search the admin" autocomplete="off"><div class="dd" id="gres"></div></div>
  <div class="sp"></div>
  <div class="pop"><button class="ib bell" id="bell" aria-label="Notifications">${ic('bell')}${nts.length ? `<i>${nts.length > 9 ? '9+' : nts.length}</i>` : ''}</button>
   <div class="dd right" id="bdd"><div class="ddh">Notifications</div>${nts.map(n => `<a ${n.o ? `href="#" data-oo="${n.o}"` : `href="${n.h}"`} class="nt"><span class="nic ${n.c}">${ic(n.i)}</span><span><b>${esc(n.t)}</b><small>${esc(n.s)}</small></span></a>`).join('') || '<p class="muted" style="padding:14px;margin:0">You\'re all caught up.</p>'}</div></div>
  <div class="pop"><button class="who" id="whoB" aria-label="Account menu"><span class="av">${esc(first[0])}</span><b>${esc(first)}</b>${ic('chev')}</button>
   <div class="dd right" id="wdd"><div class="ddh">${esc(me.name)}<small>${esc(me.role)}${me.preview ? ' (preview)' : ''}</small></div>
   ${me.role === 'Owner' || me.preview ? `<label class="va">View panel as<select class="inp" id="viewas">${opt(Object.keys(D.roles), me.role)}</select></label>` : ''}
   <a href="index.html" target="_blank" rel="noopener">${ic('store')}View store</a>${can('settings') ? `<a href="#settings">${ic('gear')}Settings</a>` : ''}<button id="logout">${ic('out')}Log out</button></div></div>
 </header>
 <main class="content"><div class="phd"><div><h1>${item[1]}</h1><p>${r === 'dashboard' ? `Welcome back, ${esc(first)}! Here's what's happening with your store today.` : DESC[r] || ''}</p></div><div id="phx"></div></div><div id="view" class="vw"></div></main></div></div>`;
 const app = $('#app'), small = () => matchMedia('(max-width:900px)').matches;
 $('#ham').onclick = () => { if (small()) { $('#sb').classList.add('open'); $('#scrim').classList.add('open'); } else { mini = !mini; app.classList.toggle('mini', mini); put('wmAdminMini', mini); } };
 { const rz = $('#rz'); let drag = false;
  const setW = x => { if (x < 150) { if (!mini) { mini = true; app.classList.add('mini'); } } else { if (mini) { mini = false; app.classList.remove('mini'); } sbw = Math.round(Math.min(380, Math.max(200, x))); app.style.setProperty('--sbw', sbw + 'px'); } };
  const done = () => { if (!drag) return; drag = false; app.classList.remove('rsz'); put('wmAdminSbw', sbw); put('wmAdminMini', mini); };
  rz.onpointerdown = e => { if (small()) return; drag = true; app.classList.add('rsz'); rz.setPointerCapture(e.pointerId); e.preventDefault(); };
  rz.onpointermove = e => { if (drag) setW(e.clientX); };
  rz.onpointerup = done; rz.onpointercancel = done;
  rz.ondblclick = () => { mini = false; sbw = 256; app.classList.remove('mini'); app.style.setProperty('--sbw', '256px'); put('wmAdminSbw', 256); put('wmAdminMini', false); };
  rz.onkeydown = e => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); setW((mini ? 84 : sbw) + (e.key === 'ArrowRight' ? 20 : -20) * (mini ? 0 : 1) + (mini && e.key === 'ArrowRight' ? 116 : 0)); put('wmAdminSbw', sbw); put('wmAdminMini', mini); }; }
 $('#scrim').onclick = () => { $('#sb').classList.remove('open'); $('#scrim').classList.remove('open'); };
 $('#sb').onclick = e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); shell(); } };
 const tog = (b, d) => { $(b).onclick = e => { e.stopPropagation(); const o = !$(d).classList.contains('open'); document.querySelectorAll('.dd.open').forEach(x => x.classList.remove('open')); $(d).classList.toggle('open', o); }; };
 tog('#bell', '#bdd'); tog('#whoB', '#wdd');
 $('#bdd').onclick = e => { const o = e.target.closest('[data-oo]'); if (o) { e.preventDefault(); $('#bdd').classList.remove('open'); orderView(o.dataset.oo); } };
 $('#wdd').onclick = e => e.stopPropagation();
 $('#logout').onclick = () => { setMe(null); location.hash = ''; boot(); };
 const va = $('#viewas'); if (va) va.onchange = () => { setMe({ ...me, role: va.value, preview: va.value !== 'Owner' || me.preview }); toast('Previewing the panel as ' + va.value); shell(); };
 /* global search */
 const gq = $('#gq'), gr = $('#gres');
 gq.oninput = () => { const v = gq.value.trim().toLowerCase(); if (v.length < 2) { gr.classList.remove('open'); return; }
  const P = can('products') ? D.products.filter(p => (p.name + ' ' + p.cat + ' ' + p.variants.map(x => x.sku).join(' ')).toLowerCase().includes(v)).slice(0, 5) : [];
  const O = can('orders') ? D.orders.filter(o => (o.id + ' ' + o.cname + ' ' + o.phone).toLowerCase().includes(v)).slice(0, 5) : [];
  const C = can('customers') ? D.customers.filter(c => (c.name + ' ' + c.email + ' ' + c.phone).toLowerCase().includes(v)).slice(0, 4) : [];
  gr.innerHTML = (P.length ? `<div class="ddh">Products</div>${P.map(p => `<a href="#" data-gp="${p.id}"><img src="${esc(p.images[0])}" alt=""><span><b>${esc(p.name)}</b><small>${esc(p.cat)} · ${inr(p.price)} · ${stockOf(p)} in stock</small></span></a>`).join('')}` : '')
   + (O.length ? `<div class="ddh">Orders</div>${O.map(o => `<a href="#" data-oo="${o.id}"><span class="nic b">${ic('cart')}</span><span><b>${o.id} · ${inr(o.total)}</b><small>${esc(o.cname)} · ${o.status}</small></span></a>`).join('')}` : '')
   + (C.length ? `<div class="ddh">Customers</div>${C.map(c => `<a href="#" data-gc="${esc(c.name)}"><span class="av sm">${esc(c.name[0])}</span><span><b>${esc(c.name)}</b><small>${esc(c.email)}</small></span></a>`).join('')}` : '')
   || `<p class="muted" style="padding:14px;margin:0">Nothing matches “${esc(gq.value)}”.</p>`;
  gr.classList.add('open'); };
 gq.onfocus = () => gq.value.trim().length > 1 && gr.classList.add('open');
 gq.onkeydown = e => { if (e.key === 'Escape') { gr.classList.remove('open'); gq.blur(); } if (e.key === 'Enter') { e.preventDefault(); gr.querySelector('a')?.click(); } };
 gr.onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); gr.classList.remove('open');
  if (a.dataset.gp) productForm(D.products.find(p => p.id === a.dataset.gp));
  if (a.dataset.oo) orderView(a.dataset.oo);
  if (a.dataset.gc) { cq = a.dataset.gc; location.hash === '#customers' ? shell() : location.hash = 'customers'; } };
 /* sub-routes */
 if (r === 'products') { if (arg === 'low') pf.st = 'low'; else if (h === 'products') pf.st = pf.st === 'low' ? '' : pf.st; }
 if (r === 'orders') of.s = { pending: 'Pending', shipped: 'Shipped', cancelled: 'Cancelled' }[arg] || (h === 'orders' ? '' : of.s);
 if (r === 'reports' && arg && arg in { sales: 1, products: 1, categories: 1, orders: 1, inventory: 1, customers: 1 }) rr.kind = arg;
 VIEWS[r === 'categories' || r === 'brands' ? 'catalog' : r](r === 'brands' ? 'brands' : r === 'categories' ? 'categories' : arg);
 if (r === 'products' && arg === 'add') productForm(null);
}
document.addEventListener('click', e => { if (!e.target.closest('.pop,.gs')) document.querySelectorAll('.dd.open').forEach(x => x.classList.remove('open')); });
const view = h => { $('#view').innerHTML = h; };
addEventListener('hashchange', () => me && shell());

/* ---------- DASHBOARD ---------- */
const VIEWS = {};
let dr = 30, metric = 'rev';
const compact = n => n >= 1e7 ? +(n / 1e7).toFixed(1) + 'Cr' : n >= 1e5 ? +(n / 1e5).toFixed(1) + 'L' : n >= 1e3 ? +(n / 1e3).toFixed(n >= 1e4 ? 0 : 1) + 'K' : String(Math.round(n));
const spark = (vals, col) => { const w = 120, h = 40, mx = Math.max(1, ...vals), st = w / Math.max(1, vals.length - 1); const pts = vals.map((v, i) => [i * st, h - 3 - v / mx * (h - 8)]);
 const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
 return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d} L${w} ${h} L0 ${h}Z" fill="${col}" opacity=".14"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`; };
VIEWS.dashboard = () => {
 $('#phx').innerHTML = `<label class="rng">${ic('cal')}<select id="drs" aria-label="Date range">${opt([[7, 'Last 7 Days'], [30, 'Last 30 Days'], [90, 'Last 90 Days']], dr)}</select></label>`;
 $('#drs').onchange = e => { dr = +e.target.value; VIEWS.dashboard(); };
 const t0 = daysAgo(dr - 1), p0 = daysAgo(2 * dr - 1), end = daysAgo(-1);
 const all = D.orders.filter(o => inRange(o, t0, end)), prevAll = D.orders.filter(o => inRange(o, p0, t0));
 const cur = all.filter(o => o.status !== 'Cancelled'), prev = prevAll.filter(o => o.status !== 'Cancelled');
 const sales = a => a.reduce((s, o) => s + o.subtotal - o.discount, 0), rev = a => a.reduce((s, o) => s + o.total, 0);
 const chg = (a, b) => b ? Math.round((a - b) / b * 1000) / 10 : 0;
 const days = [...Array(dr)].map((_, i) => { const d = daysAgo(dr - 1 - i), e = daysAgo(dr - 2 - i), os = D.orders.filter(o => inRange(o, d, e)), ok = os.filter(o => o.status !== 'Cancelled'); return { d, sales: sales(ok), rev: rev(ok), n: os.length }; });
 const tp = {}, tc = {}; for (const o of cur) for (const i of o.items) { const p = D.products.find(x => x.id === i.pid); tp[i.pid] = tp[i.pid] || { id: i.pid, name: i.name, img: i.img, cat: p ? p.cat : '', q: 0, r: 0 }; tp[i.pid].q += i.qty; tp[i.pid].r += i.qty * i.price; const c = p ? p.cat : 'Other'; tc[c] = tc[c] || { c, q: 0, best: tp[i.pid] }; tc[c].q += i.qty; if (tp[i.pid].q > tc[c].best.q) tc[c].best = tp[i.pid]; }
 const top = Object.values(tp).sort((a, b) => b.q - a.q || b.r - a.r).slice(0, 5), topCat = Object.values(tc).sort((a, b) => b.q - a.q)[0];
 const low = lowVariants().sort((a, b) => a.v.stock - b.v.stock).slice(0, 3);
 const kc = (cls, icon, label, val, c, sp, col) => `<div class="kc ${cls}"><span class="ki">${icon}</span><div class="kt"><small>${label}</small><b>${val}</b><span class="d ${c >= 0 ? 'up' : 'dn'}">${c >= 0 ? '↑' : '↓'} ${Math.abs(c)}%</span></div>${spark(sp, col)}</div>`;
 const QA = [['products-add', 'Add Product', 'boxplus', 'products'], ['orders', 'Manage Orders', 'cart', 'orders'], ['customers', 'Manage Customers', 'users', 'customers'], ['marketing', 'Manage Coupons', 'pct', 'marketing'], ['shipping', 'Configure Shipping', 'truck', 'shipping'], ['reports', 'View Reports', 'chart', 'reports']].filter(q => can(q[3]));
 view(`<div class="kcs">
  ${kc('k1', ic('bag'), 'Total Sales', inr(sales(cur)), chg(sales(cur), sales(prev)), days.map(x => x.sales), '#d0021b')}
  ${kc('k2', ic('cart'), 'Total Orders', all.length.toLocaleString('en-IN'), chg(all.length, prevAll.length), days.map(x => x.n), '#1f5fbf')}
  ${kc('k3', '<b class="rs">₹</b>', 'Total Revenue', inr(rev(cur)), chg(rev(cur), rev(prev)), days.map(x => x.rev), '#1b8a45')}
  <div class="kc k4"><span class="ki">${ic('star')}</span><div class="kt"><small>Top Category</small><b class="tc">${esc(topCat ? topCat.c : '—')}</b><span class="muted">${topCat ? topCat.q + ' sold' : 'No sales yet'}</span></div>${topCat ? `<img src="${esc(topCat.best.img)}" alt="">` : ''}</div></div>
 <div class="dg">
  <section class="card c-chart"><div class="ch"><h2>Sales Overview</h2><select class="inp sel" id="met" aria-label="Chart metric">${opt([['rev', 'Revenue'], ['n', 'Orders']], metric)}</select></div><div class="lc" id="lc"><div class="tip" id="tip"></div></div></section>
  <section class="card"><div class="ch"><h2>Top Products</h2>${can('reports') ? '<a class="lnk" href="#reports-products">View All →</a>' : ''}</div>
   <div class="tpl">${top.map(t => `<div><img src="${esc(t.img)}" alt=""><span><b>${esc(t.name.replace(/^WalkMan /, ''))}</b><small>${esc(t.cat)}</small></span><em>${t.q} sold</em><strong>${inr(t.r)}</strong></div>`).join('') || '<p class="muted">No sales in this period.</p>'}</div></section>
  <section class="card"><div class="ch"><h2>Inventory Alerts</h2>${can('inventory') ? '<a class="lnk" href="#inventory">View All →</a>' : ''}</div>
   <div class="ial">${low.map(({ p, v }) => `<button type="button" data-ip="${p.id}"><img src="${esc(p.images[0])}" alt=""><span><b>${ic('warn')}${esc(p.name.replace(/^WalkMan /, ''))}</b><small>UK ${esc(v.size)} · ${+v.stock <= 0 ? 'Out of stock' : `Only ${v.stock} left`}</small></span>${ic('chevr')}</button>`).join('') || '<p class="muted">All sizes are well stocked. 🎉</p>'}</div></section>
  <section class="card c-ro"><div class="ch"><h2>Recent Orders</h2>${can('orders') ? '<a class="lnk" href="#orders">View All →</a>' : ''}</div>
   <div class="tw"><table class="stack"><thead><tr><th>Order #</th><th>Customer</th><th class="num">Amount</th><th>Status</th><th>Date</th></tr></thead><tbody>${D.orders.slice(0, 5).map(o => `<tr data-oo="${o.id}" style="cursor:pointer"><td><b>${o.id}</b></td><td data-h="Customer">${esc(o.cname)}</td><td class="num" data-h="Amount">${inr(o.total)}</td><td>${statusPill(o.status)}</td><td data-h="Date" class="muted">${fdate(o.date)}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="qa">${QA.map(([h, l, i]) => `<a href="#${h}">${ic(i)}<span>${l}</span></a>`).join('')}</section></div>`);
 $('#met').onchange = e => { metric = e.target.value; draw(); };
 $('#view').onclick = e => { const o = e.target.closest('[data-oo]'); if (o && can('orders')) orderView(o.dataset.oo); const ip = e.target.closest('[data-ip]'); if (ip) can('products') ? productForm(D.products.find(p => p.id === ip.dataset.ip)) : location.hash = 'inventory'; };
 const lc = $('#lc'), tip = $('#tip');
 const draw = () => { const W = lc.clientWidth, H = lc.clientHeight, L = 46, R = 12, T = 12, B = 26; if (!W) return;
  const vals = days.map(x => metric === 'rev' ? x.rev : x.n), mx0 = Math.max(1, ...vals), step = Math.pow(10, Math.floor(Math.log10(mx0))) / 2, mx = Math.ceil(mx0 / step / 4) * step * 4 || 4;
  const X = i => L + (W - L - R) * (vals.length < 2 ? .5 : i / (vals.length - 1)), Y = v => T + (H - T - B) * (1 - v / mx);
  const pts = vals.map((v, i) => [X(i), Y(v)]), yb = Y(0), cl = y => Math.min(yb, y);
  const line = pts.map((p, i) => { if (!i) return 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1); const a = pts[i - 2] || pts[i - 1], b = pts[i - 1], c = p, d = pts[i + 1] || p, t = .18;
   return `C${(b[0] + (c[0] - a[0]) * t).toFixed(1)} ${cl(b[1] + (c[1] - a[1]) * t).toFixed(1)} ${(c[0] - (d[0] - b[0]) * t).toFixed(1)} ${cl(c[1] - (d[1] - b[1]) * t).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }).join('');
  const ticks = [0, 1, 2, 3, 4].map(k => mx * k / 4), every = Math.ceil(vals.length / Math.max(2, Math.floor((W - L) / 72)));
  const svg = `<svg width="${W}" height="${H}" role="img" aria-label="${metric === 'rev' ? 'Daily revenue' : 'Daily orders'} for the last ${dr} days"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d0021b" stop-opacity=".22"/><stop offset="1" stop-color="#d0021b" stop-opacity="0"/></linearGradient></defs>
   ${ticks.map(t => `<line x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}" stroke="#eceef1"/><text x="${L - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="#7a7f87">${metric === 'rev' ? '₹' : ''}${compact(t)}</text>`).join('')}
   ${vals.map((_, i) => i % every === 0 || i === vals.length - 1 ? `<text x="${X(i)}" y="${H - 6}" text-anchor="${i === vals.length - 1 ? 'end' : i ? 'middle' : 'start'}" font-size="11" fill="#7a7f87">${days[i].d.getDate()} ${days[i].d.toLocaleDateString('en-IN', { month: 'short' })}</text>` : '').join('')}
   <path d="${line}L${X(vals.length - 1)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="url(#ga)"/><path d="${line}" fill="none" stroke="#d0021b" stroke-width="2.5" stroke-linejoin="round"/>
   ${vals.length <= 16 || W / vals.length > 26 ? pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#fff" stroke="#d0021b" stroke-width="2"/>`).join('') : ''}
   <line id="hl" x1="0" x2="0" y1="${T}" y2="${H - B}" stroke="#d0021b" stroke-dasharray="3 3" opacity="0"/></svg>`;
  lc.innerHTML = svg; lc.append(tip);
  lc.onmousemove = e => { const r = lc.getBoundingClientRect(), x = e.clientX - r.left, i = Math.max(0, Math.min(vals.length - 1, Math.round((x - L) / ((W - L - R) / Math.max(1, vals.length - 1))))); const hl = lc.querySelector('#hl');
   hl.setAttribute('x1', X(i)); hl.setAttribute('x2', X(i)); hl.setAttribute('opacity', 1);
   tip.innerHTML = `<b>${metric === 'rev' ? inr(vals[i]) : vals[i] + ' orders'}</b>${fdate(days[i].d)}`; tip.style.left = Math.min(W - 120, Math.max(0, X(i) - 60)) + 'px'; tip.style.top = Math.max(0, pts[i][1] - 58) + 'px'; tip.style.opacity = 1; };
  lc.onmouseleave = () => { tip.style.opacity = 0; const hl = lc.querySelector('#hl'); hl && hl.setAttribute('opacity', 0); }; };
 const ro = new ResizeObserver(draw); ro.observe(lc); draw();
};

/* ---------- PRODUCTS ---------- */
VIEWS.products = () => {
 const list = D.products.filter(p => (!pf.q || (p.name + ' ' + p.variants.map(v => v.sku).join(' ')).toLowerCase().includes(pf.q.toLowerCase())) && (!pf.sec || p.section === pf.sec) && (!pf.cat || p.cat === pf.cat) && (!pf.st || (pf.st === 'low' ? stockOf(p) <= D.lowStock : p.status === pf.st)));
 view(`<section class="card"><div class="ch"><div class="tools"><input class="inp srch" id="pq" type="search" placeholder="Search name or SKU" value="${esc(pf.q)}" aria-label="Search products">
  <select class="inp" id="psec" style="width:auto" aria-label="Section"><option value="">All sections</option>${opt(Object.entries(SEC), pf.sec)}</select>
  <select class="inp" id="pcat" style="width:auto" aria-label="Category"><option value="">All categories</option>${opt([...new Set(D.cats.filter(c => !pf.sec || c.section === pf.sec).map(c => c.name))], pf.cat)}</select>
  <select class="inp" id="pst" style="width:auto" aria-label="Status"><option value="">Any status</option>${opt([['active', 'Active'], ['draft', 'Hidden'], ['low', 'Low stock']], pf.st)}</select></div>
  <button class="btn" id="padd">${ic('plus')}Add product</button></div>
  <div class="tw"><table class="stack"><thead><tr><th>Product</th><th>Category</th><th>SKUs</th><th class="num">Price</th><th>Stock</th><th>Status</th><th></th></tr></thead><tbody>
  ${list.map(p => `<tr><td class="full"><div class="pn"><img class="thumb" src="${esc(p.images[0] || '')}" alt=""><span><b>${esc(p.name)}</b><small>${SEC[p.section]} · ${esc(p.brand)}</small></span></div></td>
   <td data-h="Category">${esc(p.cat)}</td><td data-h="Variants" class="muted">${p.variants.length} variants</td><td class="num" data-h="Price">${inr(p.price)}${p.mrp > p.price ? `<br><s class="note">${inr(p.mrp)}</s>` : ''}</td>
   <td data-h="Stock">${stockPill(stockOf(p))}</td><td data-h="Status"><span class="pill ${p.status === 'active' ? 's-on' : 's-off'}">${p.status === 'active' ? 'Active' : 'Hidden'}</span></td>
   <td class="full"><div class="acts"><button class="ib" data-ed="${p.id}" aria-label="Edit ${esc(p.name)}">${ic('edit')}</button><button class="ib" data-del="${p.id}" aria-label="Delete ${esc(p.name)}">${ic('trash')}</button></div></td></tr>`).join('') || '<tr><td colspan="7" class="empty">No products match.</td></tr>'}
  </tbody></table></div><p class="note">${list.length} of ${D.products.length} products. Active products appear on the Men, Women and Kids pages of the store in this browser.</p></section>`);
 $('#pq').oninput = e => { pf.q = e.target.value; const c = e.target.selectionStart; VIEWS.products(); const q = $('#pq'); q.focus(); q.setSelectionRange(c, c); };
 $('#psec').onchange = e => { pf.sec = e.target.value; pf.cat = ''; VIEWS.products(); };
 $('#pcat').onchange = e => { pf.cat = e.target.value; VIEWS.products(); };
 $('#pst').onchange = e => { pf.st = e.target.value; VIEWS.products(); };
 $('#padd').onclick = () => productForm(null);
 $('#view').onclick = e => { const ed = e.target.closest('[data-ed]'), dl = e.target.closest('[data-del]');
  if (ed) productForm(D.products.find(p => p.id === ed.dataset.ed));
  if (dl) { const p = D.products.find(x => x.id === dl.dataset.del); confirmBox(`Delete <b>${esc(p.name)}</b>? It will be removed from the store. Past orders keep their details.`, () => { D.products = D.products.filter(x => x !== p); save(); toast('Product deleted'); shell(); }); } };
};
function productForm(p) {
 const isNew = !p; p = p ? JSON.parse(JSON.stringify(p)) : { id: '', section: 'men', name: '', type: '', cat: '', brand: 'WalkMan', price: '', mrp: '', tag: '', status: 'active', color: 'black', gender: '', images: [], variants: [{ size: '7', color: 'Black', sku: '', stock: 10 }], desc: '', rating: 4.5, reviews: 0 };
 const catsFor = s => D.cats.filter(c => c.section === s).map(c => c.name);
 const draw = () => {
  modal(`<div class="mh"><h2>${isNew ? 'Add product' : 'Edit product'}</h2><button class="ib" data-close aria-label="Close">✕</button></div>
  <form class="mb" id="pfm" novalidate>
   <label class="f">Product name<input class="inp" name="name" required value="${esc(p.name)}" placeholder="e.g. WalkMan AirStep Runner"></label>
   <div class="fr3"><label class="f">Section<select class="inp" name="section">${opt(Object.entries(SEC), p.section)}</select></label>
    <label class="f">Category<select class="inp" name="cat">${opt(catsFor(p.section), p.cat)}</select></label>
    <label class="f">Brand<select class="inp" name="brand">${opt(D.brands.map(b => b.name), p.brand)}</select></label></div>
   <div class="fr3"><label class="f">Selling price (₹)<input class="inp" name="price" type="number" min="0" step="1" required value="${esc(p.price)}"></label>
    <label class="f">MRP (₹) <small>for the strike-through price</small><input class="inp" name="mrp" type="number" min="0" step="1" value="${esc(p.mrp)}"></label>
    <label class="f">Label<select class="inp" name="tag">${opt([['', 'None'], 'New Arrival', 'Bestseller', 'LED Lights', 'Hot', 'Sale'], p.tag)}</select></label></div>
   <div class="fr3"><label class="f">Type line <small>shown under the name</small><input class="inp" name="type" value="${esc(p.type)}" placeholder="Men's Running Shoes"></label>
    <label class="f">Colour filter<select class="inp" name="color">${opt(Object.entries(COLORS), p.color)}</select></label>
    <label class="f">Gender <small>kids only</small><select class="inp" name="gender">${opt([['', '—'], 'Boys', 'Girls', 'Unisex'], p.gender)}</select></label></div>
   <label class="f">Description<textarea class="inp" name="desc" rows="2" placeholder="Short product description">${esc(p.desc)}</textarea></label>
   <div><b style="font-size:13px">Images</b> <span class="note">First image is the main photo. Uploads are resized and stored in this browser.</span>
    <div class="imgs" style="margin-top:8px">${p.images.map((s, i) => `<figure class="${i ? '' : 'first'}"><img src="${esc(s)}" alt="Image ${i + 1}"><button type="button" data-rmi="${i}" aria-label="Remove image">×</button></figure>`).join('')}
     <label class="drop">+ Upload<input type="file" accept="image/*" multiple hidden id="pimg"></label></div>
    <div class="tools" style="margin-top:8px"><input class="inp" id="purl" placeholder="…or paste an image path, e.g. img/shop/men-3.jpg" style="flex:1"><button type="button" class="btn g sm" id="paddurl">Add</button></div></div>
   <div><div class="ch" style="margin:0 0 6px"><b style="font-size:13px">Variants (size · colour · SKU · stock)</b><span class="tools" style="width:auto"><button type="button" class="btn g sm" id="vgen">Auto-fill SKUs</button><button type="button" class="btn g sm" id="vadd">${ic('plus')}Add variant</button></span></div>
    <div class="tw"><table class="vt"><thead><tr><th>Size (UK)</th><th>Colour</th><th>SKU</th><th>Stock</th><th></th></tr></thead><tbody>${p.variants.map((v, i) => `<tr><td><input class="inp" data-vi="${i}" data-vk="size" value="${esc(v.size)}" aria-label="Size"></td><td><input class="inp" data-vi="${i}" data-vk="color" value="${esc(v.color)}" aria-label="Colour"></td><td><input class="inp" data-vi="${i}" data-vk="sku" value="${esc(v.sku)}" aria-label="SKU"></td><td><input class="inp" type="number" min="0" data-vi="${i}" data-vk="stock" value="${esc(v.stock)}" aria-label="Stock" style="width:90px"></td><td><button type="button" class="ib" data-rmv="${i}" aria-label="Remove variant">${ic('trash')}</button></td></tr>`).join('')}</tbody></table></div></div>
   <label class="sw"><input type="checkbox" name="status" ${p.status === 'active' ? 'checked' : ''}> Show this product in the store</label>
   <p class="note" id="perr" style="color:var(--red);margin:0"></p>
  </form><div class="mf"><button class="btn g" data-close>Cancel</button><button class="btn" id="psave">${isNew ? 'Add product' : 'Save changes'}</button></div>`);
  const f = $('#pfm');
  const sync = () => { const fd = new FormData(f); for (const k of ['name', 'section', 'cat', 'brand', 'type', 'color', 'gender', 'tag', 'desc']) p[k] = (fd.get(k) || '').trim(); p.price = +fd.get('price') || 0; p.mrp = +fd.get('mrp') || 0; p.status = f.status.checked ? 'active' : 'draft';
   f.querySelectorAll('[data-vi]').forEach(i => { const v = p.variants[+i.dataset.vi]; v[i.dataset.vk] = i.dataset.vk === 'stock' ? Math.max(0, +i.value || 0) : i.value.trim(); }); };
  f.section.onchange = () => { sync(); p.cat = catsFor(p.section)[0] || ''; draw(); };
  $('#vadd').onclick = () => { sync(); const l = p.variants[p.variants.length - 1] || {}; p.variants.push({ size: String((+l.size || 6) + 1), color: l.color || COLORS[p.color] || '', sku: '', stock: 0 }); draw(); };
  $('#vgen').onclick = () => { sync(); const code = (p.name.replace(/walkman/i, '').trim().split(/\s+/).map(w => w[0]).join('') || 'P').toUpperCase().slice(0, 4); p.variants.forEach(v => v.sku = `WM-${p.section[0].toUpperCase()}${code}-${(v.color || '').slice(0, 3).toUpperCase()}-${v.size}`); draw(); };
  $('#pimg').onchange = async e => { sync(); for (const fl of e.target.files) { try { p.images.push(await resizeImg(fl)); } catch (er) { toast('Could not read ' + fl.name); } } draw(); };
  $('#paddurl').onclick = () => { const u = $('#purl').value.trim(); if (!u) return; sync(); p.images.push(u); draw(); };
  $('#md').onclick = e => { const ri = e.target.closest('[data-rmi]'), rv = e.target.closest('[data-rmv]');
   if (ri) { sync(); p.images.splice(+ri.dataset.rmi, 1); draw(); }
   if (rv) { sync(); if (p.variants.length < 2) return toast('A product needs at least one variant'); p.variants.splice(+rv.dataset.rmv, 1); draw(); } };
  $('#psave').onclick = () => { sync(); const err = [];
   if (!p.name) err.push('Enter a product name'); if (!p.cat) err.push('Choose a category (add one in Categories & Brands)'); if (!(p.price > 0)) err.push('Enter a selling price');
   if (p.mrp && p.mrp < p.price) err.push('MRP cannot be lower than the selling price'); if (!p.images.length) err.push('Add at least one image');
   const skus = p.variants.map(v => v.sku).filter(Boolean); if (skus.length !== p.variants.length) err.push('Every variant needs a SKU (try Auto-fill SKUs)');
   const clash = skus.find(s => skus.filter(x => x === s).length > 1 || D.products.some(o => o.id !== p.id && o.variants.some(v => v.sku === s))); if (clash) err.push(`SKU ${clash} is already used`);
   if (err.length) { $('#perr').textContent = err.join(' · '); return; }
   if (!p.mrp) p.mrp = p.price; if (!p.type) p.type = `${SEC[p.section]}'s ${p.cat}`;
   if (isNew) { p.id = p.section + '-' + uid(''); D.products.unshift(p); } else D.products[D.products.findIndex(x => x.id === p.id)] = p;
   if (save()) { close(); toast(isNew ? 'Product added' : 'Product saved'); shell(); } };
 };
 if (!p.cat) p.cat = catsFor(p.section)[0] || '';
 draw();
}

/* ---------- CATEGORIES & BRANDS ---------- */
VIEWS.catalog = (only) => {
 const cnt = (k, v, s) => D.products.filter(p => p[k] === v && (!s || p.section === s)).length;
 view(`<div class="${only ? '' : 'g2e'}">${only === 'brands' ? '' : `<section class="card"><div class="ch"><h2>Categories</h2><button class="btn sm" id="cadd">${ic('plus')}Add category</button></div>
  ${Object.entries(SEC).map(([s, l]) => `<h3 style="font-size:13px;color:var(--mute);margin:14px 0 6px">${l}</h3><div class="tw"><table><tbody>${D.cats.filter(c => c.section === s).map(c => `<tr><td><b>${esc(c.name)}</b></td><td class="muted">${cnt('cat', c.name, s)} products</td><td><div class="acts"><button class="ib" data-ce="${c.id}" aria-label="Rename">${ic('edit')}</button><button class="ib" data-cd="${c.id}" aria-label="Delete">${ic('trash')}</button></div></td></tr>`).join('') || '<tr><td class="muted">No categories</td></tr>'}</tbody></table></div>`).join('')}</section>
`}${only === 'categories' ? '' : `<section class="card"><div class="ch"><h2>Brands</h2><button class="btn sm" id="badd">${ic('plus')}Add brand</button></div><div class="tw"><table><tbody>${D.brands.map(b => `<tr><td><b>${esc(b.name)}</b></td><td class="muted">${cnt('brand', b.name)} products</td><td><div class="acts"><button class="ib" data-be="${b.id}" aria-label="Rename">${ic('edit')}</button><button class="ib" data-bd="${b.id}" aria-label="Delete">${ic('trash')}</button></div></td></tr>`).join('')}</tbody></table></div>
 <p class="note">Brands listed here appear in the product form. The brand strip on the homepage is separate.</p></section>`}</div>`);
 const ask = (title, val, extra, cb) => { modal(`<div class="mh"><h2>${title}</h2><button class="ib" data-close aria-label="Close">✕</button></div><form class="mb" id="cf">${extra || ''}<label class="f">Name<input class="inp" name="n" value="${esc(val)}" required></label><p class="note" id="cerr" style="color:var(--red);margin:0"></p></form><div class="mf"><button class="btn g" data-close>Cancel</button><button class="btn" id="cok">Save</button></div>`, 'sm');
  const go = e => { e && e.preventDefault(); const f = $('#cf'), n = f.n.value.trim(), s = f.s?.value; const er = cb(n, s); if (er) { $('#cerr').textContent = er; return; } save(); close(); shell(); }; $('#cok').onclick = go; $('#cf').onsubmit = go; };
 if ($('#cadd')) $('#cadd').onclick = () => ask('Add category', '', `<label class="f">Section<select class="inp" name="s">${opt(Object.entries(SEC))}</select></label>`, (n, s) => { if (!n) return 'Enter a name'; if (D.cats.some(c => c.section === s && c.name.toLowerCase() === n.toLowerCase())) return 'That category already exists'; D.cats.push({ id: uid('c'), section: s, name: n }); toast('Category added'); });
 if ($('#badd')) $('#badd').onclick = () => ask('Add brand', '', '', n => { if (!n) return 'Enter a name'; if (D.brands.some(b => b.name.toLowerCase() === n.toLowerCase())) return 'That brand already exists'; D.brands.push({ id: uid('b'), name: n }); toast('Brand added'); });
 $('#view').onclick = e => { const t = e.target.closest('[data-ce],[data-cd],[data-be],[data-bd]'); if (!t) return;
  if (t.dataset.ce) { const c = D.cats.find(x => x.id === t.dataset.ce); ask('Rename category', c.name, '', n => { if (!n) return 'Enter a name'; D.products.forEach(p => { if (p.section === c.section && p.cat === c.name) p.cat = n; }); c.name = n; toast('Category renamed'); }); }
  if (t.dataset.cd) { const c = D.cats.find(x => x.id === t.dataset.cd), n = cnt('cat', c.name, c.section); if (n) return toast(`Move or delete its ${n} products first`); confirmBox(`Delete the category <b>${esc(c.name)}</b>?`, () => { D.cats = D.cats.filter(x => x !== c); save(); shell(); }); }
  if (t.dataset.be) { const b = D.brands.find(x => x.id === t.dataset.be); ask('Rename brand', b.name, '', n => { if (!n) return 'Enter a name'; D.products.forEach(p => { if (p.brand === b.name) p.brand = n; }); b.name = n; toast('Brand renamed'); }); }
  if (t.dataset.bd) { const b = D.brands.find(x => x.id === t.dataset.bd), n = cnt('brand', b.name); if (n) return toast(`${n} products use this brand`); confirmBox(`Delete the brand <b>${esc(b.name)}</b>?`, () => { D.brands = D.brands.filter(x => x !== b); save(); shell(); }); } };
};

/* ---------- ORDERS ---------- */
VIEWS.orders = () => {
 const list = D.orders.filter(o => (!of.s || o.status === of.s) && (!of.q || (o.id + ' ' + o.cname + ' ' + o.phone).toLowerCase().includes(of.q.toLowerCase())));
 view(`<section class="card"><div class="ch"><div class="chips">${['', ...STATUSES].map(s => `<button class="chip ${of.s === s ? 'on' : ''}" data-fs="${s}">${s || 'All'} <span class="muted">${s ? D.orders.filter(o => o.status === s).length : D.orders.length}</span></button>`).join('')}</div>
  <input class="inp srch" id="oq" type="search" placeholder="Order ID, name or phone" value="${esc(of.q)}" aria-label="Search orders"></div>
  <div class="tw"><table class="stack"><thead><tr><th>Order</th><th>Date</th><th>Customer</th><th>Items</th><th>Payment</th><th class="num">Total</th><th>Status</th><th></th></tr></thead><tbody>
  ${list.map(o => `<tr><td><b>${o.id}</b></td><td data-h="Date" class="muted">${fdate(o.date)}</td><td data-h="Customer">${esc(o.cname)}</td><td data-h="Items">${o.items.reduce((s, i) => s + i.qty, 0)}</td><td data-h="Payment">${esc(o.payment)}</td><td class="num" data-h="Total"><b>${inr(o.total)}</b></td><td>${statusPill(o.status)}</td><td><button class="btn g sm" data-oo="${o.id}">View</button></td></tr>`).join('') || '<tr><td colspan="8" class="empty">No orders found.</td></tr>'}
  </tbody></table></div></section>`);
 $('#oq').oninput = e => { of.q = e.target.value; const c = e.target.selectionStart; VIEWS.orders(); const q = $('#oq'); q.focus(); q.setSelectionRange(c, c); };
 $('#view').onclick = e => { const f = e.target.closest('[data-fs]'); if (f) { of.s = f.dataset.fs; VIEWS.orders(); } const o = e.target.closest('[data-oo]'); if (o) orderView(o.dataset.oo); };
};
function orderView(id) {
 const o = D.orders.find(x => x.id === id); if (!o) return;
 const nxt = { Pending: 'Confirmed', Confirmed: 'Shipped', Shipped: 'Delivered' }[o.status];
 modal(`<div class="mh"><h2>Order ${o.id} ${statusPill(o.status)}</h2><button class="ib" data-close aria-label="Close">✕</button></div>
 <div class="mb"><div class="fr"><div><b>Customer</b><br>${esc(o.cname)}<br><span class="muted">${esc(o.phone)} · ${esc(o.email)}</span></div><div><b>Deliver to</b><br><span class="muted">${esc(o.address) || '—'}</span></div></div>
  <div class="fr"><div><b>Placed</b><br><span class="muted">${fdt(o.date)}</span></div><div><b>Payment</b><br><span class="muted">${esc(o.payment)}${o.coupon ? ' · Coupon ' + esc(o.coupon) : ''}</span></div></div>
  <div class="tw"><table class="stack"><thead><tr><th>Item</th><th>SKU</th><th class="num">Qty</th><th class="num">Amount</th></tr></thead><tbody>${o.items.map(i => `<tr><td class="full"><div class="pn"><img class="thumb" src="${esc(i.img)}" alt=""><span><b>${esc(i.name)}</b><small>Size ${esc(i.size || '—')} · ${esc(i.color || '')}</small></span></div></td><td data-h="SKU" class="muted">${esc(i.sku || '—')}</td><td class="num" data-h="Qty">${i.qty}</td><td class="num" data-h="Amount">${inr(i.price * i.qty)}</td></tr>`).join('')}</tbody></table></div>
  <div style="display:grid;grid-template-columns:1fr auto;gap:4px;max-width:300px;margin-left:auto"><span class="muted">Subtotal</span><b class="num">${inr(o.subtotal)}</b>${o.discount ? `<span class="muted">Discount</span><b class="num up">−${inr(o.discount)}</b>` : ''}<span class="muted">Shipping</span><b class="num">${o.shipping ? inr(o.shipping) : 'Free'}</b><span>Total</span><b class="num" style="font-size:17px">${inr(o.total)}</b></div>
  ${o.status === 'Cancelled' ? `<p class="alert" style="margin:0">Cancelled: ${esc(o.cancelReason || 'No reason given')}</p>` : `<div class="fr"><label class="f">Update status<select class="inp" id="ost">${opt(STATUSES.filter(s => s !== 'Cancelled'), o.status)}</select></label><label class="f">Cancel reason <small>needed to cancel</small><input class="inp" id="ocr" placeholder="e.g. Customer requested"></label></div>`}
  <div class="note">History: ${(o.history || []).map(h => `${h.s} (${fdate(h.t)})`).join(' → ')}</div></div>
 <div class="mf"><button class="btn g" id="oinv">${ic('print')}Invoice</button>${o.status !== 'Cancelled' ? `<button class="btn dg" id="ocan">Cancel order</button><button class="btn" id="osave">${nxt ? 'Save status' : 'Save'}</button>` : ''}</div>`);
 $('#oinv').onclick = () => invoice(o);
 if (o.status === 'Cancelled') return;
 if (nxt) $('#ost').value = nxt;
 $('#osave').onclick = () => { const s = $('#ost').value; if (s !== o.status) { o.status = s; (o.history = o.history || []).push({ s, t: new Date().toISOString() }); save(); toast(`Order ${o.id} marked ${s}`); } close(); shell(); };
 $('#ocan').onclick = () => { const r = $('#ocr').value.trim(); if (!r) { $('#ocr').focus(); return toast('Add a cancel reason first'); }
  confirmBox(`Cancel order <b>${o.id}</b>? Its items go back into stock.`, () => { o.status = 'Cancelled'; o.cancelReason = r; o.history.push({ s: 'Cancelled', t: new Date().toISOString() });
   for (const it of o.items) { const p = D.products.find(x => x.id === it.pid), v = p && p.variants.find(v => v.sku === it.sku || String(v.size) === String(it.size)); if (v) v.stock = +v.stock + it.qty; }
   save(); toast('Order cancelled and stock restored'); shell(); }, 'Cancel order'); };
}
function invoice(o) {
 const html = `<div class="inv" id="invDoc"><div class="ih"><div><img src="walkman-logo.png" alt="Walk Man"><p class="muted" style="margin:6px 0 0">${esc(ST().name)}<br>${esc(ST().address)}<br>${esc(ST().phone)}${ST().gstin ? '<br>GSTIN ' + esc(ST().gstin) : ''}</p></div><div style="text-align:right"><h3>TAX INVOICE</h3><p style="margin:4px 0 0">Invoice <b>INV-${o.id.slice(2)}</b><br>Order ${o.id}<br>${fdate(o.date)}</p></div></div>
 <p><b>Bill to</b><br>${esc(o.cname)}<br>${esc(o.address)}<br>${esc(o.phone)}</p>
 <table><thead><tr><th>#</th><th>Item</th><th>SKU</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">Amount</th></tr></thead><tbody>${o.items.map((i, n) => `<tr><td>${n + 1}</td><td>${esc(i.name)}<br><span class="note">Size ${esc(i.size)} · ${esc(i.color)}</span></td><td>${esc(i.sku)}</td><td class="num">${i.qty}</td><td class="num">${inr(i.price)}</td><td class="num">${inr(i.price * i.qty)}</td></tr>`).join('')}</tbody></table>
 <div class="tot"><span>Subtotal</span><b>${inr(o.subtotal)}</b>${o.discount ? `<span>Discount ${esc(o.coupon)}</span><b>−${inr(o.discount)}</b>` : ''}<span>Shipping</span><b>${o.shipping ? inr(o.shipping) : 'Free'}</b><span style="font-size:16px"><b>Total</b></span><b style="font-size:16px">${inr(o.total)}</b></div>
 <p class="note" style="margin-top:24px">${esc(ST().note)} Payment: ${esc(o.payment)}. ${o.status === 'Cancelled' ? '<b style="color:var(--red)">CANCELLED</b>' : ''}</p></div>`;
 modal(`<div class="mh"><h2>Invoice</h2><button class="ib" data-close aria-label="Close">✕</button></div>${html}<div class="mf"><button class="btn g" id="ihtml">${ic('dl')}Download</button><button class="btn" id="iprint">${ic('print')}Print / Save PDF</button></div>`);
 $('#iprint').onclick = () => { const pa = $('#printArea'); pa.innerHTML = html; pa.hidden = false; try { window.print(); } catch (e) { toast('Printing is blocked here. Open the downloaded site to print.'); } setTimeout(() => { pa.hidden = true; }, 500); };
 $('#ihtml').onclick = () => download(`Invoice-${o.id}.html`, `<!DOCTYPE html><meta charset="utf-8"><title>Invoice ${o.id}</title><style>body{font:14px Arial;margin:30px;color:#16181d}table{width:100%;border-collapse:collapse}th,td{border-bottom:1px solid #ddd;padding:8px;text-align:left}.num{text-align:right}.ih{display:flex;justify-content:space-between;border-bottom:2px solid #D0021B;margin-bottom:16px}.tot{margin-left:auto;width:260px;display:grid;grid-template-columns:1fr auto;gap:6px;margin-top:12px}h3{color:#D0021B}.note{color:#666;font-size:12px}img{height:38px}</style>` + html.replace('src="walkman-logo.png"', 'src="' + location.href.replace(/admin\.html.*$/, '') + 'walkman-logo.png"'), 'text/html');
}

/* ---------- CUSTOMERS ---------- */
VIEWS.customers = () => {
 const stat = c => { const os = D.orders.filter(o => o.customer === c.id), ok = os.filter(o => o.status !== 'Cancelled'); return { n: os.length, spent: ok.reduce((s, o) => s + o.total, 0), last: os[0]?.date }; };
 const list = D.customers.map(c => ({ c, s: stat(c) })).filter(({ c }) => !cq || (c.name + ' ' + c.email + ' ' + c.phone + ' ' + c.city).toLowerCase().includes(cq.toLowerCase())).sort((a, b) => b.s.spent - a.s.spent);
 view(`<section class="card"><div class="ch"><input class="inp srch" id="cq" type="search" placeholder="Search name, email, phone, city" value="${esc(cq)}" aria-label="Search customers"><span class="note">${D.customers.length} customers</span></div>
 <div class="tw"><table class="stack"><thead><tr><th>Customer</th><th>Phone</th><th>City</th><th class="num">Orders</th><th class="num">Total spent</th><th>Last order</th><th>Status</th><th></th></tr></thead><tbody>
 ${list.map(({ c, s }) => `<tr><td class="full"><div class="pn"><span class="av" style="width:34px;height:34px;font-size:13px">${esc(c.name[0])}</span><span><b>${esc(c.name)}</b><small>${esc(c.email)}</small></span></div></td><td data-h="Phone">${esc(c.phone || '—')}</td><td data-h="City">${esc(c.city || '—')}</td><td class="num" data-h="Orders">${s.n}</td><td class="num" data-h="Spent"><b>${inr(s.spent)}</b></td><td data-h="Last order" class="muted">${s.last ? fdate(s.last) : '—'}</td><td><span class="pill ${c.blocked ? 's-out' : 's-on'}">${c.blocked ? 'Blocked' : 'Active'}</span></td><td><button class="btn g sm" data-cv="${c.id}">View</button></td></tr>`).join('') || '<tr><td colspan="8" class="empty">No customers found.</td></tr>'}
 </tbody></table></div><p class="note">Sample customers are fictional. Real customers appear here when they place orders from the cart.</p></section>`);
 $('#cq').oninput = e => { cq = e.target.value; const c = e.target.selectionStart; VIEWS.customers(); const q = $('#cq'); q.focus(); q.setSelectionRange(c, c); };
 $('#view').onclick = e => { const b = e.target.closest('[data-cv]'); if (!b) return; const c = D.customers.find(x => x.id === b.dataset.cv), os = D.orders.filter(o => o.customer === c.id), s = stat(c);
  modal(`<div class="mh"><h2>${esc(c.name)}</h2><button class="ib" data-close aria-label="Close">✕</button></div><div class="mb">
   <div class="fr3"><div class="kpi"><small>Orders</small><b>${s.n}</b></div><div class="kpi"><small>Total spent</small><b>${inr(s.spent)}</b></div><div class="kpi"><small>Customer since</small><b style="font-size:17px">${fdate(c.joined)}</b></div></div>
   <div class="fr"><div><b>Contact</b><br><span class="muted">${esc(c.email)}<br>${esc(c.phone || '—')}</span></div><div><b>Location</b><br><span class="muted">${esc([c.area, c.city, c.state].filter(Boolean).join(', ') || '—')}</span></div></div>
   <label class="f">Private note<textarea class="inp" id="cnote" rows="2" placeholder="e.g. Prefers a call before delivery">${esc(c.note || '')}</textarea></label>
   <div class="tw"><table class="stack"><thead><tr><th>Order</th><th>Date</th><th class="num">Total</th><th>Status</th></tr></thead><tbody>${os.map(o => `<tr><td><button class="lnk" data-oo="${o.id}">${o.id}</button></td><td data-h="Date">${fdate(o.date)}</td><td class="num" data-h="Total">${inr(o.total)}</td><td>${statusPill(o.status)}</td></tr>`).join('') || '<tr><td class="empty" colspan="4">No orders yet</td></tr>'}</tbody></table></div></div>
   <div class="mf"><button class="btn dg" id="cblk">${c.blocked ? 'Unblock customer' : 'Block customer'}</button><button class="btn" id="csave">Save note</button></div>`);
  $('#cblk').onclick = () => { c.blocked = !c.blocked; save(); toast(c.blocked ? 'Customer blocked' : 'Customer unblocked'); close(); shell(); };
  $('#csave').onclick = () => { c.note = $('#cnote').value.trim(); save(); toast('Note saved'); close(); };
  $('#md').onclick = e => { const o = e.target.closest('[data-oo]'); if (o) orderView(o.dataset.oo); }; };
};

/* ---------- COUPONS & OFFERS ---------- */
VIEWS.marketing = () => {
 const today = dkey(new Date());
 const kstat = k => !k.active ? ['Paused', 's-off'] : k.expiry && k.expiry < today ? ['Expired', 's-out'] : k.limit && k.used >= k.limit ? ['Used up', 's-low'] : ['Live', 's-on'];
 const kval = k => k.type === 'percent' ? `${k.value}% off${k.max ? ` (max ${inr(k.max)})` : ''}` : k.type === 'flat' ? `${inr(k.value)} off` : 'Free shipping';
 view(`<section class="card"><div class="ch"><h2>Coupon codes</h2><button class="btn sm" id="kadd">${ic('plus')}New coupon</button></div>
 <div class="tw"><table class="stack"><thead><tr><th>Code</th><th>Discount</th><th class="num">Min order</th><th>Expires</th><th class="num">Used</th><th>Status</th><th></th></tr></thead><tbody>
 ${D.coupons.map(k => { const [s, c] = kstat(k); return `<tr><td><b style="font-family:monospace;font-size:14px">${esc(k.code)}</b><br><span class="note">${esc(k.desc)}</span></td><td data-h="Discount">${kval(k)}</td><td class="num" data-h="Min order">${k.min ? inr(k.min) : '—'}</td><td data-h="Expires">${k.expiry ? fdate(k.expiry) : 'Never'}</td><td class="num" data-h="Used">${k.used}${k.limit ? ' / ' + k.limit : ''}</td><td><span class="pill ${c}">${s}</span></td><td><div class="acts"><button class="ib" data-ke="${k.id}" aria-label="Edit">${ic('edit')}</button><button class="ib" data-kd="${k.id}" aria-label="Delete">${ic('trash')}</button></div></td></tr>`; }).join('')}
 </tbody></table></div><p class="note">Live coupons work in the store's cart in this browser.</p></section>
 <section class="card"><div class="ch"><h2>Offers & sale campaigns</h2><button class="btn sm" id="oadd">${ic('plus')}New offer</button></div>
 <div class="tw"><table class="stack"><thead><tr><th>Offer</th><th>Applies to</th><th class="num">Discount</th><th>Runs</th><th>Status</th><th></th></tr></thead><tbody>
 ${D.offers.map(o => { const live = o.active && o.start <= today && o.end >= today; return `<tr><td class="full"><b>${esc(o.name)}</b></td><td data-h="Applies to">${esc(o.scope)}</td><td class="num" data-h="Discount">${o.value}%</td><td data-h="Runs" class="muted">${fdate(o.start)} – ${fdate(o.end)}</td><td><span class="pill ${live ? 's-on' : 's-off'}">${live ? 'Running' : o.active ? 'Scheduled / ended' : 'Paused'}</span></td><td><div class="acts"><button class="ib" data-oe="${o.id}" aria-label="Edit">${ic('edit')}</button><button class="ib" data-od="${o.id}" aria-label="Delete">${ic('trash')}</button></div></td></tr>`; }).join('') || '<tr><td colspan="6" class="empty">No offers</td></tr>'}
 </tbody></table></div><p class="note">Offers are for planning and announcing campaigns. Use a coupon code to apply a discount at checkout.</p></section>`);
 const kForm = k => { const n = !k; k = k ? { ...k } : { id: uid('k'), code: '', type: 'percent', value: 10, min: 0, max: 0, expiry: dkey(new Date(Date.now() + 30 * 864e5)), limit: 0, used: 0, active: true, desc: '' };
  modal(`<div class="mh"><h2>${n ? 'New coupon' : 'Edit coupon'}</h2><button class="ib" data-close aria-label="Close">✕</button></div><form class="mb" id="kf">
  <div class="fr"><label class="f">Code<input class="inp" name="code" value="${esc(k.code)}" placeholder="SUMMER15" style="text-transform:uppercase"></label><label class="f">Type<select class="inp" name="type">${opt([['percent', 'Percentage off'], ['flat', 'Flat amount off'], ['ship', 'Free shipping']], k.type)}</select></label></div>
  <div class="fr3"><label class="f">Value <small>% or ₹</small><input class="inp" type="number" min="0" name="value" value="${k.value}"></label><label class="f">Max discount (₹) <small>0 = no cap</small><input class="inp" type="number" min="0" name="max" value="${k.max}"></label><label class="f">Minimum order (₹)<input class="inp" type="number" min="0" name="min" value="${k.min}"></label></div>
  <div class="fr"><label class="f">Expiry date<input class="inp" type="date" name="expiry" value="${k.expiry}"></label><label class="f">Usage limit <small>0 = unlimited</small><input class="inp" type="number" min="0" name="limit" value="${k.limit}"></label></div>
  <label class="f">Description<input class="inp" name="desc" value="${esc(k.desc)}" placeholder="Shown to staff"></label><label class="sw"><input type="checkbox" name="active" ${k.active ? 'checked' : ''}> Active</label><p class="note" id="kerr" style="color:var(--red);margin:0"></p></form>
  <div class="mf"><button class="btn g" data-close>Cancel</button><button class="btn" id="ksave">Save coupon</button></div>`);
  $('#ksave').onclick = () => { const f = $('#kf'); k.code = f.code.value.trim().toUpperCase().replace(/\s+/g, ''); k.type = f.type.value; k.value = +f.value.value || 0; k.max = +f.max.value || 0; k.min = +f.min.value || 0; k.expiry = f.expiry.value; k.limit = +f.limit.value || 0; k.desc = f.desc.value.trim(); k.active = f.active.checked;
   const er = !/^[A-Z0-9]{3,20}$/.test(k.code) ? 'Code must be 3–20 letters or numbers' : D.coupons.some(x => x.id !== k.id && x.code === k.code) ? 'That code already exists' : k.type === 'percent' && (k.value <= 0 || k.value > 90) ? 'Percentage must be between 1 and 90' : k.type === 'flat' && k.value <= 0 ? 'Enter the amount off' : '';
   if (er) return $('#kerr').textContent = er; if (n) D.coupons.unshift(k); else D.coupons[D.coupons.findIndex(x => x.id === k.id)] = k; save(); close(); toast('Coupon saved'); shell(); }; };
 const oForm = o => { const n = !o; o = o ? { ...o } : { id: uid('o'), name: '', scope: 'All products', value: 10, start: dkey(new Date()), end: dkey(new Date(Date.now() + 7 * 864e5)), active: true };
  modal(`<div class="mh"><h2>${n ? 'New offer' : 'Edit offer'}</h2><button class="ib" data-close aria-label="Close">✕</button></div><form class="mb" id="of2">
  <label class="f">Offer name<input class="inp" name="name" value="${esc(o.name)}" placeholder="Monsoon Sale 20% off"></label>
  <div class="fr"><label class="f">Applies to<select class="inp" name="scope">${opt(['All products', 'Men', 'Women', 'Kids', ...[...new Set(D.cats.map(c => c.name))]], o.scope)}</select></label><label class="f">Discount (%)<input class="inp" type="number" min="1" max="90" name="value" value="${o.value}"></label></div>
  <div class="fr"><label class="f">Starts<input class="inp" type="date" name="start" value="${o.start}"></label><label class="f">Ends<input class="inp" type="date" name="end" value="${o.end}"></label></div>
  <label class="sw"><input type="checkbox" name="active" ${o.active ? 'checked' : ''}> Active</label><p class="note" id="oerr" style="color:var(--red);margin:0"></p></form>
  <div class="mf"><button class="btn g" data-close>Cancel</button><button class="btn" id="osave2">Save offer</button></div>`);
  $('#osave2').onclick = () => { const f = $('#of2'); o.name = f.name.value.trim(); o.scope = f.scope.value; o.value = +f.value.value || 0; o.start = f.start.value; o.end = f.end.value; o.active = f.active.checked;
   const er = !o.name ? 'Enter an offer name' : !(o.value > 0 && o.value <= 90) ? 'Discount must be 1–90%' : o.end < o.start ? 'End date is before the start date' : ''; if (er) return $('#oerr').textContent = er;
   if (n) D.offers.unshift(o); else D.offers[D.offers.findIndex(x => x.id === o.id)] = o; save(); close(); toast('Offer saved'); shell(); }; };
 $('#kadd').onclick = () => kForm(); $('#oadd').onclick = () => oForm();
 $('#view').onclick = e => { const t = e.target.closest('[data-ke],[data-kd],[data-oe],[data-od]'); if (!t) return;
  if (t.dataset.ke) kForm(D.coupons.find(x => x.id === t.dataset.ke));
  if (t.dataset.oe) oForm(D.offers.find(x => x.id === t.dataset.oe));
  if (t.dataset.kd) confirmBox('Delete this coupon? Customers can no longer use it.', () => { D.coupons = D.coupons.filter(x => x.id !== t.dataset.kd); save(); shell(); });
  if (t.dataset.od) confirmBox('Delete this offer?', () => { D.offers = D.offers.filter(x => x.id !== t.dataset.od); save(); shell(); }); };
};

/* ---------- INVENTORY ---------- */
VIEWS.inventory = () => {
 const low = lowVariants().sort((a, b) => a.v.stock - b.v.stock), out = low.filter(x => +x.v.stock <= 0).length;
 const total = D.products.reduce((s, p) => s + stockOf(p), 0), value = D.products.reduce((s, p) => s + stockOf(p) * p.price, 0);
 view(`<div class="kpis"><div class="kpi"><small>Units in stock</small><b>${total.toLocaleString('en-IN')}</b><span class="note">across ${D.products.reduce((s, p) => s + p.variants.length, 0)} SKUs</span></div><div class="kpi"><small>Stock value (at selling price)</small><b>${inr(value)}</b></div><div class="kpi"><small>Low stock SKUs</small><b style="color:var(--warn)">${low.length - out}</b></div><div class="kpi"><small>Out of stock SKUs</small><b style="color:var(--red)">${out}</b></div></div>
 <section class="card"><div class="ch"><h2>Low-stock alerts</h2><label class="tools" style="width:auto">Alert when stock is at or below <input class="inp" id="lsv" type="number" min="0" value="${D.lowStock}" style="width:80px"> units</label></div>
 <div class="tw"><table class="stack"><thead><tr><th>Product</th><th>SKU</th><th>Size · Colour</th><th>Stock</th><th>Restock</th></tr></thead><tbody>
 ${low.map(({ p, v }) => `<tr><td class="full"><div class="pn"><img class="thumb" src="${esc(p.images[0])}" alt=""><b>${esc(p.name)}</b></div></td><td data-h="SKU" class="muted">${esc(v.sku)}</td><td data-h="Variant">UK ${esc(v.size)} · ${esc(v.color)}</td><td>${stockPill(+v.stock)}</td><td class="full"><div class="tools" style="flex-wrap:nowrap"><input class="inp" type="number" min="1" value="12" style="width:80px" data-rq="${esc(v.sku)}" aria-label="Units to add"><button class="btn g sm" data-rs="${esc(v.sku)}">+ Add stock</button></div></td></tr>`).join('') || '<tr><td colspan="5" class="empty">All variants are above the alert level. 🎉</td></tr>'}
 </tbody></table></div></section>`);
 $('#lsv').onchange = e => { D.lowStock = Math.max(0, +e.target.value || 0); save(); shell(); };
 $('#view').onclick = e => { const b = e.target.closest('[data-rs]'); if (!b) return; const n = +$(`[data-rq="${CSS.escape(b.dataset.rs)}"]`).value || 0; if (n < 1) return;
  for (const p of D.products) for (const v of p.variants) if (v.sku === b.dataset.rs) { v.stock = +v.stock + n; save(); toast(`Added ${n} units to ${v.sku}`); } shell(); };
};

/* ---------- SHIPPING ---------- */
VIEWS.shipping = () => {
 const s = D.shipping;
 view(`<section class="card"><div class="ch"><h2>Delivery rules</h2></div><form id="sf" class="fr3">
  <label class="f">Free shipping on orders above (₹)<input class="inp" type="number" min="0" name="free" value="${s.freeLimit}"><small>Set 0 to make all delivery free</small></label>
  <label class="f">Cash on Delivery<span class="sw" style="height:38px"><input type="checkbox" name="cod" ${s.cod ? 'checked' : ''}> Allow COD</span></label>
  <label class="f">COD handling fee (₹)<input class="inp" type="number" min="0" name="codFee" value="${s.codFee}"></label></form>
  <div class="tools" style="margin-top:14px"><button class="btn" id="ssave">Save rules</button><span class="note">The cart uses the free-shipping limit and the “Rest of India” charge.</span></div></section>
 <section class="card"><div class="ch"><h2>Shipping zones</h2><button class="btn sm" id="zadd">${ic('plus')}Add zone</button></div>
 <div class="tw"><table class="stack"><thead><tr><th>Zone</th><th>Covers</th><th class="num">Charge</th><th>Delivery time</th><th></th></tr></thead><tbody>
 ${s.zones.map(z => `<tr><td><b>${esc(z.name)}</b></td><td data-h="Covers" class="muted">${esc(z.states)}</td><td class="num" data-h="Charge">${inr(z.charge)}</td><td data-h="Delivery">${esc(z.days)} days</td><td><div class="acts"><button class="ib" data-ze="${z.id}" aria-label="Edit">${ic('edit')}</button><button class="ib" data-zd="${z.id}" aria-label="Delete">${ic('trash')}</button></div></td></tr>`).join('')}
 </tbody></table></div></section>`);
 $('#ssave').onclick = () => { const f = $('#sf'); s.freeLimit = Math.max(0, +f.free.value || 0); s.cod = f.cod.checked; s.codFee = Math.max(0, +f.codFee.value || 0); save(); toast('Shipping rules saved'); };
 const zForm = z => { const n = !z; z = z ? { ...z } : { id: uid('z'), name: '', states: '', charge: 79, days: '3–5' };
  modal(`<div class="mh"><h2>${n ? 'Add zone' : 'Edit zone'}</h2><button class="ib" data-close aria-label="Close">✕</button></div><form class="mb" id="zf">
  <label class="f">Zone name<input class="inp" name="name" value="${esc(z.name)}" placeholder="North East"></label><label class="f">States / areas covered<textarea class="inp" name="states" rows="2">${esc(z.states)}</textarea></label>
  <div class="fr"><label class="f">Charge (₹)<input class="inp" type="number" min="0" name="charge" value="${z.charge}"></label><label class="f">Delivery time (days)<input class="inp" name="days" value="${esc(z.days)}" placeholder="3–5"></label></div><p class="note" id="zerr" style="color:var(--red);margin:0"></p></form>
  <div class="mf"><button class="btn g" data-close>Cancel</button><button class="btn" id="zsave">Save zone</button></div>`, 'sm');
  $('#zsave').onclick = () => { const f = $('#zf'); z.name = f.name.value.trim(); z.states = f.states.value.trim(); z.charge = Math.max(0, +f.charge.value || 0); z.days = f.days.value.trim(); if (!z.name) return $('#zerr').textContent = 'Enter a zone name';
   if (n) s.zones.push(z); else s.zones[s.zones.findIndex(x => x.id === z.id)] = z; save(); close(); toast('Zone saved'); shell(); }; };
 $('#zadd').onclick = () => zForm();
 $('#view').onclick = e => { const t = e.target.closest('[data-ze],[data-zd]'); if (!t) return; if (t.dataset.ze) zForm(s.zones.find(x => x.id === t.dataset.ze));
  if (t.dataset.zd) { if (s.zones.length < 2) return toast('Keep at least one zone'); confirmBox('Delete this shipping zone?', () => { s.zones = s.zones.filter(x => x.id !== t.dataset.zd); save(); shell(); }); } };
};

/* ---------- REPORTS ---------- */
rr = { from: dkey(daysAgo(29)), to: dkey(new Date()), kind: 'sales' };
VIEWS.reports = () => {
 const from = new Date(rr.from + 'T00:00'), to = new Date(rr.to + 'T00:00'); to.setDate(to.getDate() + 1);
 const os = D.orders.filter(o => inRange(o, from, to)), ok = os.filter(o => o.status !== 'Cancelled');
 const R = {
  sales: () => { const m = {}; for (const o of ok) { const k = dkey(new Date(o.date)); m[k] = m[k] || [k, 0, 0, 0, 0, 0]; m[k][1]++; m[k][2] += o.items.reduce((s, i) => s + i.qty, 0); m[k][3] += o.subtotal; m[k][4] += o.discount; m[k][5] += o.total; } return [['Date', 'Orders', 'Units', 'Gross sales', 'Discounts', 'Net revenue'], ...Object.values(m).sort((a, b) => a[0] < b[0] ? 1 : -1)]; },
  products: () => { const m = {}; for (const o of ok) for (const i of o.items) { m[i.sku] = m[i.sku] || [i.name, i.sku, i.size, 0, 0]; m[i.sku][3] += i.qty; m[i.sku][4] += i.qty * i.price; } return [['Product', 'SKU', 'Size', 'Units sold', 'Revenue'], ...Object.values(m).sort((a, b) => b[4] - a[4])]; },
  categories: () => { const m = {}; for (const o of ok) for (const i of o.items) { const p = D.products.find(x => x.id === i.pid), k = p ? SEC[p.section] + ' · ' + p.cat : 'Other'; m[k] = m[k] || [k, 0, 0]; m[k][1] += i.qty; m[k][2] += i.qty * i.price; } return [['Category', 'Units sold', 'Revenue'], ...Object.values(m).sort((a, b) => b[2] - a[2])]; },
  orders: () => [['Order ID', 'Date', 'Customer', 'Phone', 'Items', 'Subtotal', 'Discount', 'Coupon', 'Shipping', 'Total', 'Payment', 'Status'], ...os.map(o => [o.id, fdt(o.date), o.cname, o.phone, o.items.map(i => `${i.name} (${i.size}) x${i.qty}`).join('; '), o.subtotal, o.discount, o.coupon, o.shipping, o.total, o.payment, o.status])],
  inventory: () => [['Product', 'Section', 'Category', 'SKU', 'Size', 'Colour', 'Stock', 'Price', 'Status'], ...D.products.flatMap(p => p.variants.map(v => [p.name, SEC[p.section], p.cat, v.sku, v.size, v.color, +v.stock, p.price, p.status]))],
  customers: () => [['Customer', 'Email', 'Phone', 'City', 'Orders', 'Total spent'], ...D.customers.map(c => { const co = D.orders.filter(o => o.customer === c.id); return [c.name, c.email, c.phone, c.city, co.length, co.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0)]; })]
 };
 const names = { sales: 'Sales by day', products: 'Sales by product', categories: 'Sales by category', orders: 'All orders', inventory: 'Inventory (current)', customers: 'Customers' };
 const rows = R[rr.kind](), money = new Set(['Gross sales', 'Discounts', 'Net revenue', 'Revenue', 'Subtotal', 'Discount', 'Shipping', 'Total', 'Price', 'Total spent']);
 const rev = ok.reduce((s, o) => s + o.total, 0);
 view(`<div class="kpis"><div class="kpi"><small>Net revenue</small><b>${inr(rev)}</b></div><div class="kpi"><small>Orders</small><b>${ok.length}</b><span class="note">${os.length - ok.length} cancelled</span></div><div class="kpi"><small>Discounts given</small><b>${inr(ok.reduce((s, o) => s + o.discount, 0))}</b></div><div class="kpi"><small>Shipping collected</small><b>${inr(ok.reduce((s, o) => s + o.shipping, 0))}</b></div></div>
 <section class="card"><div class="ch"><div class="tools"><select class="inp" id="rk" style="width:auto" aria-label="Report">${opt(Object.entries(names), rr.kind)}</select>
  <label class="tools" style="width:auto">From <input class="inp" type="date" id="rf" value="${rr.from}" style="width:auto"></label><label class="tools" style="width:auto">To <input class="inp" type="date" id="rt" value="${rr.to}" style="width:auto"></label></div>
  <div class="tools" style="width:auto"><button class="btn g sm" id="xcopy">${ic('copy')}Copy</button><button class="btn g sm" id="xcsv">${ic('dl')}CSV</button><button class="btn sm" id="xxls">${ic('dl')}Excel</button><button class="btn g sm" id="xall">Full Excel workbook</button></div></div>
  <div class="tw"><table class="stack"><thead><tr>${rows[0].map(h => `<th class="${money.has(h) || /Orders|Units|Stock|Items/.test(h) && h !== 'Items' ? 'num' : ''}">${esc(h)}</th>`).join('')}</tr></thead><tbody>
  ${rows.slice(1, 201).map(r => `<tr>${r.map((c, i) => `<td data-h="${esc(rows[0][i])}" class="${typeof c === 'number' ? 'num' : ''}">${money.has(rows[0][i]) ? inr(c) : esc(c)}</td>`).join('')}</tr>`).join('') || `<tr><td class="empty" colspan="${rows[0].length}">No data in this range.</td></tr>`}</tbody></table></div>
  <p class="note">${rows.length - 1} rows${rows.length > 201 ? ' (first 200 shown, exports include all)' : ''}. ${rr.kind === 'inventory' || rr.kind === 'customers' ? 'This report ignores the date range.' : 'Cancelled orders are excluded from sales totals.'}</p></section>`);
 $('#rk').onchange = e => { rr.kind = e.target.value; VIEWS.reports(); };
 $('#rf').onchange = e => { rr.from = e.target.value || rr.from; VIEWS.reports(); }; $('#rt').onchange = e => { rr.to = e.target.value || rr.to; VIEWS.reports(); };
 const fn = `walkman-${rr.kind}-${rr.from}-to-${rr.to}`;
 $('#xcopy').onclick = () => copy(rows.map(r => r.join('\t')).join('\n'));
 $('#xcsv').onclick = () => download(fn + '.csv', '﻿' + csv(rows), 'text/csv');
 $('#xxls').onclick = () => excel(fn + '.xlsx', [[names[rr.kind], rows]]);
 $('#xall').onclick = () => { const cur = rr.kind; const all = Object.keys(R).map(k => [names[k], R[k]()]); excel(`walkman-report-${rr.from}-to-${rr.to}.xlsx`, all); rr.kind = cur; };
};

/* ---------- STAFF & ROLES ---------- */
VIEWS.staff = () => {
 const roles = Object.keys(D.roles);
 view(`<section class="card"><div class="ch"><h2>Staff accounts</h2><button class="btn sm" id="sadd">${ic('plus')}Add staff</button></div>
 <div class="tw"><table class="stack"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Last active</th><th>Status</th><th></th></tr></thead><tbody>
 ${D.staff.map(s => `<tr><td><b>${esc(s.name)}</b></td><td data-h="Email" class="muted">${esc(s.email)}</td><td data-h="Role">${esc(s.role)}</td><td data-h="Last active" class="muted">${fdate(s.last)}</td><td><span class="pill ${s.active ? 's-on' : 's-off'}">${s.active ? 'Active' : 'Disabled'}</span></td><td><div class="acts"><button class="ib" data-se="${s.id}" aria-label="Edit">${ic('edit')}</button>${s.role === 'Owner' && D.staff.filter(x => x.role === 'Owner').length < 2 ? '' : `<button class="ib" data-sd="${s.id}" aria-label="Remove">${ic('trash')}</button>`}</div></td></tr>`).join('')}
 </tbody></table></div></section>
 <section class="card"><div class="ch"><h2>Role permissions</h2><button class="btn g sm" id="radd">${ic('plus')}New role</button></div>
 <div class="tw"><table><thead><tr><th>Section</th>${roles.map(r => `<th style="text-align:center">${esc(r)}</th>`).join('')}</tr></thead><tbody>
 ${SECTIONS.map(([k, l]) => `<tr><td>${l}</td>${roles.map(r => `<td style="text-align:center"><input type="checkbox" data-perm="${esc(r)}|${k}" ${D.roles[r].includes(k) ? 'checked' : ''} ${r === 'Owner' ? 'disabled' : ''} aria-label="${esc(r)} can use ${l}" style="width:18px;height:18px;accent-color:var(--red)"></td>`).join('')}</tr>`).join('')}
 </tbody></table></div><p class="note">The Owner always has full access. Use “View as” at the top to preview what each role sees.</p></section>`);
 const sForm = s => { const n = !s; s = s ? { ...s } : { id: uid('s'), name: '', email: '', role: roles.find(r => r !== 'Owner') || 'Owner', active: true, last: new Date().toISOString() };
  modal(`<div class="mh"><h2>${n ? 'Add staff' : 'Edit staff'}</h2><button class="ib" data-close aria-label="Close">✕</button></div><form class="mb" id="stf">
  <label class="f">Full name<input class="inp" name="name" value="${esc(s.name)}"></label><label class="f">Work email<input class="inp" type="email" name="email" value="${esc(s.email)}"></label>
  <label class="f">Role<select class="inp" name="role">${opt(roles, s.role)}</select></label><label class="sw"><input type="checkbox" name="active" ${s.active ? 'checked' : ''}> Account active</label>
  ${n ? '<p class="note" style="margin:0">Demo: staff sign in with their email and the password <b>staff123</b>. Connect a real login system before going live.</p>' : ''}<p class="note" id="serr" style="color:var(--red);margin:0"></p></form>
  <div class="mf"><button class="btn g" data-close>Cancel</button><button class="btn" id="stsave">Save</button></div>`, 'sm');
  $('#stsave').onclick = () => { const f = $('#stf'); s.name = f.name.value.trim(); s.email = f.email.value.trim().toLowerCase(); s.role = f.role.value; s.active = f.active.checked;
   const er = !s.name ? 'Enter a name' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email) ? 'Enter a valid email' : D.staff.some(x => x.id !== s.id && x.email === s.email) ? 'That email is already used' : !n && D.staff.find(x => x.id === s.id).role === 'Owner' && s.role !== 'Owner' && D.staff.filter(x => x.role === 'Owner').length < 2 ? 'Keep at least one Owner' : '';
   if (er) return $('#serr').textContent = er; if (n) D.staff.push(s); else D.staff[D.staff.findIndex(x => x.id === s.id)] = s; save(); close(); toast('Staff saved'); shell(); }; };
 $('#sadd').onclick = () => sForm();
 $('#radd').onclick = () => { modal(`<div class="mh"><h2>New role</h2><button class="ib" data-close aria-label="Close">✕</button></div><form class="mb" id="rf2"><label class="f">Role name<input class="inp" name="n" placeholder="Cashier"></label><p class="note" id="rerr" style="color:var(--red);margin:0"></p></form><div class="mf"><button class="btn g" data-close>Cancel</button><button class="btn" id="rsave">Create role</button></div>`, 'sm');
  $('#rsave').onclick = () => { const n = $('#rf2').n.value.trim(); if (!n || D.roles[n]) return $('#rerr').textContent = n ? 'That role exists' : 'Enter a name'; D.roles[n] = ['dashboard']; save(); close(); toast('Role created. Tick the sections it can use.'); shell(); }; };
 $('#view').onchange = e => { const c = e.target.closest('[data-perm]'); if (!c) return; const [r, k] = c.dataset.perm.split('|'); const set = new Set(D.roles[r]); c.checked ? set.add(k) : set.delete(k); if (!set.size) { c.checked = true; return toast('A role needs at least one section'); } D.roles[r] = SECTIONS.map(s => s[0]).filter(x => set.has(x)); save(); toast(`${r} permissions updated`); };
 $('#view').onclick = e => { const t = e.target.closest('[data-se],[data-sd]'); if (!t) return; if (t.dataset.se) sForm(D.staff.find(x => x.id === t.dataset.se));
  if (t.dataset.sd) confirmBox('Remove this staff account?', () => { D.staff = D.staff.filter(x => x.id !== t.dataset.sd); save(); shell(); }, 'Remove'); };
};

/* ---------- SETTINGS ---------- */
function ST() { return D.store = D.store || { name: 'Walk Man Footwear', phone: '', email: '', address: 'Ambattur, Chennai, Tamil Nadu', gstin: '', note: 'Prices include GST. Add your GSTIN and tax breakup before using this as a legal invoice.' }; }
VIEWS.settings = () => {
 const s = ST();
 view(`<section class="card"><div class="ch"><h2>Store details</h2><span class="note">Shown on invoices</span></div><form id="stf2" class="mb" style="padding:0">
  <div class="fr"><label class="f">Store name<input class="inp" name="name" value="${esc(s.name)}"></label><label class="f">Phone<input class="inp" name="phone" value="${esc(s.phone)}" placeholder="+91 98xxx xxxxx"></label></div>
  <div class="fr"><label class="f">Email<input class="inp" name="email" value="${esc(s.email)}" placeholder="hello@walkman.in"></label><label class="f">GSTIN <small>optional</small><input class="inp" name="gstin" value="${esc(s.gstin)}" placeholder="33ABCDE1234F1Z5"></label></div>
  <label class="f">Address<textarea class="inp" name="address" rows="2">${esc(s.address)}</textarea></label>
  <label class="f">Invoice footer note<textarea class="inp" name="note" rows="2">${esc(s.note)}</textarea></label>
  <div><button class="btn" type="submit">Save details</button></div></form></section>
 <section class="card"><div class="ch"><h2>Data</h2></div><p class="note" style="margin-top:0">All admin data is stored in this browser. Download a backup before clearing your browser or switching computers.</p>
  <div class="tools"><button class="btn g" id="bkp">${ic('dl')}Download backup (JSON)</button><button class="btn dg" id="rst">Reset to sample data</button></div></section>`);
 $('#stf2').onsubmit = e => { e.preventDefault(); const f = e.target; for (const k of ['name', 'phone', 'email', 'gstin', 'address', 'note']) s[k] = f[k].value.trim(); if (!s.name) return toast('Enter a store name'); save(); toast('Store details saved'); };
 $('#bkp').onclick = () => download(`walkman-admin-backup-${dkey(new Date())}.json`, JSON.stringify(D, null, 1), 'application/json');
 $('#rst').onclick = () => confirmBox('Replace all products, orders, customers and settings with the sample data? This cannot be undone.', () => { D = seedData(); save(); toast('Sample data restored'); location.hash = 'dashboard'; shell(); }, 'Reset data');
};

/* ---------- login ---------- */
function boot() {
 if (me) return shell();
 root.innerHTML = `<div class="login"><form class="box" id="lf" novalidate><img src="walkman-logo.png" alt="Walk Man"><div><h1 style="font-size:22px">Store admin</h1><p class="muted" style="margin:4px 0 0">Sign in to manage products, orders and more.</p></div>
  <label class="f">Email<input class="inp" name="e" type="email" autocomplete="username" placeholder="you@walkman.in"></label>
  <label class="f">Password<span class="pw"><input class="inp" name="p" type="password" autocomplete="current-password" placeholder="Your password"><button type="button" class="eye" id="eye" aria-label="Show password" aria-pressed="false">Show</button></span></label>
  <p class="err" id="lerr"></p><button class="btn" style="height:44px">Sign in</button>
  <a class="note" href="index.html">← Back to the store</a></form></div>`;
 $('#eye').onclick = () => { const i = $('#lf').p, sh = i.type === 'password'; i.type = sh ? 'text' : 'password'; const e = $('#eye'); e.textContent = sh ? 'Hide' : 'Show'; e.setAttribute('aria-pressed', sh); e.setAttribute('aria-label', sh ? 'Hide password' : 'Show password'); i.focus(); };
 $('#lf').onsubmit = e => { e.preventDefault(); const em = e.target.e.value.trim().toLowerCase(), pw = e.target.p.value, s = D.staff.find(x => x.email === em);
  if (!s || pw !== (s.role === 'Owner' ? 'admin123' : 'staff123')) return $('#lerr').textContent = 'Wrong email or password.';
  if (!s.active) return $('#lerr').textContent = 'This account is disabled. Ask the store owner.';
  s.last = new Date().toISOString(); save(); setMe({ name: s.name, email: s.email, role: s.role }); shell(); };
}
boot();
}
