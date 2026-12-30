/* ===== Premium features. Loaded after script.js and reuses its cart. ===== */
(function(){
/* REAL CUSTOMER REVIEWS: add ones you have permission to publish, e.g.
   {name:'First name', rating:5, text:'Their words', date:'December 2026'} */
const REVIEWS = [];

const find = name => products.findIndex(p => p.n === name);
const sum = items => items.reduce((s,[n,q]) => s + products[find(n)].p * q, 0);
const addAll = items => items.forEach(([n,q]) => change(find(n), q));
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* ---- cake of the day: rotates through the three cakes on the menu ---- */
const cotd = $('#cotd');
if(cotd){
  const cakes = products.map((p,i) => ({p,i})).filter(x => x.p.c === 'Cakes');
  const d = new Date(), {p,i} = cakes[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5) % cakes.length];
  cotd.innerHTML = `<div class="pic bite">${photo(p.img,900,900,p.alt,'(max-width:900px) 92vw, 600px')}</div>
    <div class="cotd-info"><span class="kicker">${d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</span>
    <h3>${p.n}</h3><div class="rating"><span class="stars" style="--v:${p.r}" aria-hidden="true">★★★★★</span><span>${p.r} out of 5 (sample rating)</span></div>
    <p>${p.f}</p><span class="price">${money(p.p)}</span>
    <div class="actions"><button class="btn primary" data-add="${i}">Add to Cart</button><button class="btn glass" data-view="${i}">View Details</button></div></div>`;
}

/* ---- gift corner: prices are the sum of menu prices ---- */
const boxes = [
 ['Macaron Jewel Box','1572928899385-6dc3b05531ce','Open box of French macarons',[['French Macarons Box',1]]],
 ['Cookie Comfort Box','1513201099705-a9746e1e201f','Brown gift box tied with a pink ribbon',[['Cookie Four-Pack',1],['Fudge Brownies',2]]],
 ['Afternoon Tea Hamper','1707944145479-12755f0434d8','Mint green gift box tied with twine beside roses',[['French Macarons Box',1],['Vanilla Sprinkle Cupcake',2],['Cinnamon Rolls',2]]],
 ['Grand Celebration Hamper','1608755728617-aefab37d2edd','Gold and silver gift box',[['French Macarons Box',1],['Cookie Four-Pack',1],['Hazelnut Chocolate Cupcake',2],['Fudge Brownies',4]]]];
window.BB = {boxes, sum};
const gifts = $('#gifts');
if(gifts) gifts.innerHTML = boxes.map(([name,img,alt,items],i) => `<article class="glasscard"><div class="pic bite">${photo(img,700,525,alt,'(max-width:600px) 92vw, 290px')}</div>
  <div class="info"><h3>${name}</h3><ul class="contents">${items.map(([n,q]) => `<li>${q} × ${n}</li>`).join('')}</ul><span class="price">${money(sum(items))}</span>
  <div class="btns"><a class="btn glass small" href="contact.html?gift=${i}">Gift request</a><button class="btn primary small" data-box="${i}" aria-label="Add ${name} to cart">Add box</button></div></div></article>`).join('');

/* ---- perfect pairings ---- */
const pairs = [
 ['The Morning Classic','1763647872237-c76e660cf38b','Cup of coffee with latte art beside croissants','Frothy cappuccino meets flaky, buttery layers.',[['Cappuccino',1],['Butter Croissant',1]]],
 ['The Slow Afternoon','1699559510594-12624b72312c','Cup of coffee with pastries on a table','A mellow latte to soften warm cinnamon swirls.',[['Caffè Latte',1],['Cinnamon Rolls',1]]],
 ['The Little Pick-Me-Up','1731958786878-a5843673a0d7','Hand holding a cup of coffee beside a plate of cookies','A bold flat white against chewy chocolate chips.',[['Flat White',1],['Chocolate Chip Cookies',2]]]];
const pg = $('#pairs');
if(pg) pg.innerHTML = pairs.map(([name,img,alt,text,items],i) => `<article class="glasscard"><div class="pic bite">${photo(img,700,525,alt,'(max-width:600px) 92vw, 380px')}</div>
  <div class="info"><h3>${name}</h3><p>${text}</p><ul class="contents">${items.map(([n,q]) => `<li>${q} × ${n}</li>`).join('')}</ul>
  <div class="row"><span class="price">${money(sum(items))}</span><button class="btn primary small" data-pair="${i}" aria-label="Add ${name} to cart">Add pairing</button></div></div></article>`).join('');

document.addEventListener('click', e => {
  const b = e.target.closest('[data-box],[data-pair]'); if(!b) return;
  const box = b.dataset.box !== undefined;
  const item = box ? boxes[b.dataset.box] : pairs[b.dataset.pair];
  addAll(item[box ? 3 : 4]); toast(`${item[0]} added to your cart`);
});

/* ---- reviews: your published ones, then feedback saved in this browser ---- */
const rv = $('#homeReviews');
if(rv){
  let saved = []; try { saved = JSON.parse(localStorage.getItem('bb-feedback')) || []; } catch {}
  const list = [...REVIEWS, ...saved].filter(r => r && r.name && r.text && r.rating >= 1 && r.rating <= 5).slice(0,3);
  rv.innerHTML = list.length ? list.map(r => { const n = Math.round(r.rating); return `<article class="glasscard rcard">
      <span class="s" role="img" aria-label="${n} out of 5 stars">${'★'.repeat(n)}${'☆'.repeat(5-n)}</span><p>${esc(r.text)}</p><strong>${esc(r.name)}</strong><small>${esc(r.date||'')}</small></article>`; }).join('')
    : `<article class="glasscard rcard"><span class="s" aria-hidden="true">☆☆☆☆☆</span><h3>Your words could be first</h3><p>Tried something from our ovens? Rate it and tell us how it was.</p><a class="btn primary small" href="feedback.html">Write a review</a></article>`;
}

/* prefill the order form from the designer or a gift box */
if($('#order')){
  const q = new URLSearchParams(location.search), design = q.get('design'), gift = boxes[q.get('gift')];
  if(design){ $('#type').value = 'Celebration cake'; $('#msg').value = `My cake design: ${design.slice(0,300)}`; }
  if(gift){ $('#type').value = 'General question'; $('#msg').value = `I'd like the ${gift[0]} as a gift (${gift[3].map(([n,c]) => c+' × '+n).join(', ')}).`; }
}

/* ---- gallery previews on the home page use the existing lightbox ---- */

/* ---- message ribbon pause ---- */
const rb = $('#ribbonPause');
if(rb) rb.onclick = () => { const on = $('.ribbon').classList.toggle('paused'); rb.textContent = on ? 'Play' : 'Pause'; rb.setAttribute('aria-pressed',on); };

/* ---- social icons: shown as "coming soon" until links are filled into BUSINESS ---- */
const icons = {Instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>',
  Facebook:'<path d="M14 21v-8h3l.5-3H14V8c0-1 .5-2 2-2h2V3h-3c-3 0-4 2-4 4v3H8v3h3v8"/>',
  YouTube:'<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10 9l5 3-5 3z"/>', WhatsApp:'<path d="M4 20l1.500-4.500A8 8 0 1112 20a8 8 0 01-3.500-.8z"/>'};
const soc = $('#social');
if(soc){
  soc.innerHTML = Object.entries(icons).map(([k,d]) => {
    const href = BUSINESS[k.toLowerCase()], svg = `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    return /^https:\/\//.test(href) ? `<li><a href="${esc(href)}" target="_blank" rel="noopener" aria-label="${k}">${svg}</a></li>`
      : `<li><span class="soon" role="img" aria-label="${k}: coming soon" title="${k}: coming soon">${svg}</span></li>`;
  }).join(''); soc.hidden = false;
}

/* ---- back to top ---- */
const top = document.createElement('button');
top.className = 'totop'; top.type = 'button'; top.textContent = '↑'; top.setAttribute('aria-label','Back to top');
document.body.append(top);
const calmNow = matchMedia('(prefers-reduced-motion: reduce)').matches;
top.onclick = () => { scrollTo({top:0, behavior: calmNow ? 'auto' : 'smooth'}); $('.skip').focus({preventScroll:true}); };
const onTop = () => top.classList.toggle('show', scrollY > 500);
addEventListener('scroll', onTop, {passive:true}); onTop();

if(calmNow) return;

/* ---- scroll reveal for the new sections ---- */
if('IntersectionObserver' in window){
  const io = new IntersectionObserver(es => es.filter(x => x.isIntersecting).forEach((x,i) => {
    x.target.style.transitionDelay = i*90+'ms'; x.target.classList.add('in'); io.unobserve(x.target);
    setTimeout(() => { x.target.classList.remove('pv','in'); x.target.style.transitionDelay = ''; }, 1400);
  }), {threshold:.1});
  $$('.cotd, #gifts>*, #pairs>*, .story li, #homeReviews>*').forEach(el => { el.classList.add('pv'); io.observe(el); });
}

if(!matchMedia('(hover:hover) and (pointer:fine)').matches) return;

/* ---- 3D tilt and magnetic buttons ---- */
$$('.glasscard:not(.cotd)').forEach(c => {
  c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect();
    c.style.setProperty('--ry', ((e.clientX-r.left)/r.width-.5)*7+'deg'); c.style.setProperty('--rx', (.5-(e.clientY-r.top)/r.height)*7+'deg'); });
  c.addEventListener('pointerleave', () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
});
document.addEventListener('pointermove', e => {
  const b = e.target.closest?.('.actions .btn, .totop, .fab, .magnet');
  if(magnet && magnet !== b) magnet.style.translate = '';
  magnet = b; if(!b) return;
  const r = b.getBoundingClientRect();
  b.style.translate = `${(e.clientX-r.left-r.width/2)*.16}px ${(e.clientY-r.top-r.height/2)*.25}px`;
});
var magnet = null;
})();
