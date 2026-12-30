/* ===== Site-wide features: icons, theme, wishlist, compare, birthday mode, sparkle trail, floaters ===== */
'use strict';
const still = matchMedia('(prefers-reduced-motion: reduce)');
const store = {
  get(k, fallback){ try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

/* ---- hand-drawn line icons ---- */
const ICON = {
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19"/>',
  moon:'<path d="M20 14.500A8.500 8.500 0 019.500 4 8.500 8.500 0 1020 14.500z"/><path d="M17 4v3M15.500 5.500h3"/>',
  heart:'<path d="M12 20s-8-4.600-8-10.500A4.500 4.500 0 0112 7a4.500 4.500 0 018 2.500C20 15.400 12 20 12 20z"/>',
  scale:'<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z"/>',
  cake:'<path d="M4 21h16M5 21v-8h14v8M5 16c2 2 3-1 5 0s3 2 5 0 3 1 4 0M12 13V8"/><path d="M12 3c2 2 1.500 4 0 4s-2-2 0-4z"/>',
  mood:'<circle cx="12" cy="12" r="9"/><path d="M8 14c2 3 6 3 8 0M9 9h.01M15 9h.01"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  note:'<path d="M4 5h16v14H4zM4 7l8 6 8-6"/>',
  gift:'<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C9 2 5 4 8 7M12 7c3-5 7-3 4 0"/>',
  ticket:'<path d="M3 7h18v3a2 2 0 000 4v3H3v-3a2 2 0 000-4zM14 8v8"/>',
  book:'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
  truck:'<path d="M5 19a2 2 0 100-4 2 2 0 000 4zM18 19a2 2 0 100-4 2 2 0 000 4zM7 17h9M3 17V6h11v11M14 10h4l3 4v3h-1"/>'
};
const icon = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

/* ---- day and night ---- */
const root = document.documentElement, themeBtn = $('#themeBtn');
function paintTheme(){
  const night = root.dataset.theme === 'night';
  themeBtn.innerHTML = icon(night ? 'sun' : 'moon'); themeBtn.setAttribute('aria-pressed', night);
  $('meta[name=theme-color]')?.setAttribute('content', night ? '#0B1229' : '#101A35');
}
themeBtn.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
  try { localStorage.setItem('bb-theme', root.dataset.theme); } catch {}
  paintTheme();
};
paintTheme();

/* ---- wishlist and compare (products are remembered by name) ---- */
const byName = n => products.findIndex(p => p.n === n);
let wishes = store.get('bb-wish', []).filter(n => byName(n) >= 0);
let compared = store.get('bb-compare', []).filter(n => byName(n) >= 0).slice(0,3);
const toolsFor = i => `<span class="ptools" data-name="${products[i].n}">
  <button type="button" class="heart" data-wish="${i}" aria-label="Save ${products[i].n} to wishlist">${icon('heart')}</button>
  <button type="button" class="vs" data-compare="${i}" aria-label="Compare ${products[i].n}">${icon('scale')}</button></span>`;

document.body.insertAdjacentHTML('beforeend', `
<dialog id="wishDlg" aria-labelledby="wTitle"><div class="dbody"><h3 id="wTitle">My sweet wishlist</h3><div id="wishList"></div>
  <p class="note">Saved on this device only.</p><div class="row"><button class="btn glass small" data-close>Keep browsing</button><button class="btn primary small" id="wishAll">Add all to cart</button></div></div></dialog>
<dialog id="compareDlg" aria-labelledby="cTitle"><div class="dbody"><h3 id="cTitle">Compare your favorites</h3><div class="scroll" id="compareTable" tabindex="0"></div>
  <p class="note">Prices, ratings and product details are sample information. Confirm allergens with staff.</p><div class="row"><button class="btn glass small" id="compareClear">Clear all</button><button class="btn primary small" data-close>Close</button></div></div></dialog>
<div id="tray" role="region" aria-label="Comparison tray" hidden><span id="trayText"></span><button type="button" class="btn primary small" id="trayOpen">Compare</button><button type="button" class="btn glass small" id="trayClear">Clear</button></div>`);

function paintPicks(){
  $$('[data-wish]').forEach(b => b.setAttribute('aria-pressed', wishes.includes(products[b.dataset.wish]?.n)));
  $$('[data-compare]').forEach(b => b.setAttribute('aria-pressed', compared.includes(products[b.dataset.compare]?.n)));
  $('#wishBtn').innerHTML = icon('heart') + `<b>${wishes.length || ''}</b>`;
  $('#wishBtn').setAttribute('aria-label', `My sweet wishlist, ${wishes.length} saved`);
  $('#tray').hidden = !compared.length;
  document.body.classList.toggle('has-tray', compared.length > 0);
  $('#trayText').textContent = `${compared.length} of 3 to compare`;
  $('#trayOpen').disabled = compared.length < 2;
}
function drawWishes(){
  $('#wishList').innerHTML = wishes.length ? wishes.map(n => { const i = byName(n), p = products[i];
    return `<div class="line"><img src="${url(p.img,120,120)}" alt="${p.alt}" width="56" height="56"><span>${p.n}<br><small>${money(p.p)}</small></span><button class="btn primary small" data-add-wish="${i}">Add</button><button class="qty" data-wish="${i}" aria-label="Remove ${p.n}">×</button></div>`;
  }).join('') : '<p>Nothing saved yet. Tap a heart on any treat to keep it here.</p>';
  $('#wishAll').hidden = !wishes.length;
}
function drawCompare(){
  const list = compared.map(n => products[byName(n)]);
  const rows = [['Price', p => money(p.p)], ['Category', p => p.c], ['About', p => p.s], ['Ingredients', p => p.i],
    ['Allergens', p => p.a.join(', ') || 'None in the listed recipe'], ['Dietary', p => p.d.join(', ')], ['Sample rating', p => p.r + ' out of 5']];
  $('#compareTable').innerHTML = `<table><thead><tr><td></td>${list.map(p => `<th scope="col"><img src="${url(p.img,300,220)}" alt="${p.alt}">${p.n}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([h,f]) => `<tr><th scope="row">${h}</th>${list.map(p => `<td>${f(p)}</td>`).join('')}</tr>`).join('')}
    <tr><td></td>${list.map(p => `<td><button class="btn primary small" data-add-wish="${byName(p.n)}">Add to cart</button></td>`).join('')}</tr></tbody></table>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  if(b.dataset.wish !== undefined){
    const n = products[b.dataset.wish].n, had = wishes.includes(n);
    wishes = had ? wishes.filter(x => x !== n) : [...wishes, n];
    store.set('bb-wish', wishes); paintPicks(); if($('#wishDlg').open) drawWishes();
    toast(had ? `${n} removed from your wishlist` : `${n} saved to your wishlist`);
  }
  if(b.dataset.compare !== undefined){
    const n = products[b.dataset.compare].n;
    if(compared.includes(n)) compared = compared.filter(x => x !== n);
    else if(compared.length === 3) return toast('You can compare up to three at a time');
    else { compared = [...compared, n]; toast(compared.length < 2 ? 'Added. Choose one more to compare' : `${n} added to compare`); }
    store.set('bb-compare', compared); paintPicks();
  }
  if(b.dataset.addWish !== undefined){ change(b.dataset.addWish, 1); toast(`${products[b.dataset.addWish].n} added to your cart`); }
});
$('#wishBtn').onclick = () => { drawWishes(); paintPicks(); $('#wishDlg').showModal(); };
$('#wishAll').onclick = () => { wishes.forEach(n => change(byName(n), 1)); toast('Wishlist added to your cart'); };
$('#trayOpen').onclick = () => { drawCompare(); $('#compareDlg').showModal(); };
$('#trayClear').onclick = $('#compareClear').onclick = () => { compared = []; store.set('bb-compare', compared); if($('#compareDlg').open) $('#compareDlg').close(); paintPicks(); };

/* hearts on menu cards, cake of the day and the detail window */
$$('.card[data-i]').forEach(c => c.insertAdjacentHTML('beforeend', toolsFor(c.dataset.i)));
const cotdAdd = $('#cotd [data-add]');
if(cotdAdd) $('#cotd .actions').insertAdjacentHTML('beforeend', toolsFor(cotdAdd.dataset.add));
if($('#detail')) new MutationObserver(() => {
  if(!$('#detail').open) return;
  const i = byName($('#dTitle').textContent); $('#detail .ptools')?.remove();
  $('#detail .tag2').insertAdjacentHTML('afterend', toolsFor(i)); paintPicks();
}).observe($('#detail'), {attributes:true, attributeFilter:['open']});
paintPicks();

/* ---- birthday celebration mode ---- */
const partyBtn = $('#partyBtn'); partyBtn.innerHTML = icon('cake');
const CONFETTI = ['#B9A4D6','#E4D9F3','#FFF9F2','#8E78C0','#5B4A8A'];
function confetti(){
  if(still.matches) return;
  const cv = document.createElement('canvas'), cx = cv.getContext('2d');
  cv.className = 'confetti'; cv.setAttribute('aria-hidden','true'); cv.width = innerWidth; cv.height = innerHeight; document.body.append(cv);
  const n = innerWidth < 700 ? 70 : 150, start = performance.now();
  const bits = Array.from({length:n}, (_,i) => ({x:Math.random()*cv.width, y:-Math.random()*cv.height*.7, v:2+Math.random()*3, w:5+Math.random()*6, s:Math.random()*6, c:CONFETTI[i % 5]}));
  (function fall(t){
    cx.clearRect(0,0,cv.width,cv.height);
    bits.forEach(b => { b.y += b.v; b.x += Math.sin((t||0)/300 + b.s); cx.save(); cx.translate(b.x,b.y); cx.rotate((t||0)/400 + b.s); cx.fillStyle = b.c; cx.fillRect(-b.w/2,-b.w/4,b.w,b.w/2); cx.restore(); });
    if(performance.now() - start < 4200) requestAnimationFrame(fall); else cv.remove();
  })();
}
function party(on, burst){
  let name = ''; try { name = sessionStorage.getItem('bb-party-name') || ''; on ? sessionStorage.setItem('bb-party','1') : sessionStorage.removeItem('bb-party'); } catch {}
  partyBtn.setAttribute('aria-pressed', on);
  if($('#partyStart')) $('#partyStart').textContent = on ? 'End the celebration' : 'Start the celebration';
  $('#party')?.remove(); if(!on){ $$('.confetti').forEach(c => c.remove()); return; }
  const box = document.createElement('div'); box.id = 'party';
  box.innerHTML = `<div class="bunting" aria-hidden="true">${'<i></i>'.repeat(24)}</div>
    <p class="party-sign" role="status"><span></span><button type="button" aria-label="End birthday mode">×</button></p>
    <div aria-hidden="true">${[6,16,82,92].map((x,i) => `<span class="balloon b${i}" style="left:${x}%"></span>`).join('')}</div>`;
  box.querySelector('.party-sign span').textContent = name ? `Happy birthday, ${name}!` : 'Happy birthday to you!';
  box.querySelector('button').onclick = () => party(false);
  document.body.append(box);
  if(burst) confetti();
}
const partyOn = () => partyBtn.getAttribute('aria-pressed') === 'true';
partyBtn.onclick = () => party(!partyOn(), true);
try { if(sessionStorage.getItem('bb-party')) party(true); } catch {}

/* ---- sparkle trail behind a mouse pointer ---- */
if(!still.matches && matchMedia('(hover:hover) and (pointer:fine)').matches){
  const cv = document.createElement('canvas'), cx = cv.getContext('2d'); cv.id = 'sparkles'; cv.setAttribute('aria-hidden','true'); document.body.append(cv);
  const size = () => { cv.width = innerWidth; cv.height = innerHeight; }; size(); addEventListener('resize', size);
  let sparks = [], running = false, last = 0;
  const tick = () => {
    cx.clearRect(0,0,cv.width,cv.height);
    sparks = sparks.filter(s => (s.a -= .03) > 0);
    sparks.forEach(s => { s.y += .6; const r = s.r * s.a; cx.globalAlpha = s.a; cx.fillStyle = s.c; cx.beginPath();
      cx.moveTo(s.x, s.y-r); cx.quadraticCurveTo(s.x,s.y,s.x+r,s.y); cx.quadraticCurveTo(s.x,s.y,s.x,s.y+r); cx.quadraticCurveTo(s.x,s.y,s.x-r,s.y); cx.quadraticCurveTo(s.x,s.y,s.x,s.y-r); cx.fill(); });
    running = sparks.length > 0; if(running) requestAnimationFrame(tick);
  };
  addEventListener('pointermove', e => {
    if(e.pointerType !== 'mouse' || e.timeStamp - last < 45 || document.querySelector('dialog[open]')) return; last = e.timeStamp;
    sparks.push({x:e.clientX + 14 + Math.random()*8, y:e.clientY + 14 + Math.random()*8, r:4 + Math.random()*5, a:1, c:Math.random() < .5 ? '#B9A4D6' : '#8E78C0'});
    if(!running){ running = true; requestAnimationFrame(tick); }
  }, {passive:true});
}

/* ---- floating ingredient illustrations ---- */
const ART = {
  wheat:'<g fill="none" stroke="#B9A4D6" stroke-width="2.500" stroke-linecap="round"><path d="M30 58V14"/><path d="M30 24c-10-2-12-10-11-14 8 1 12 7 11 14zm0 0c10-2 12-10 11-14-8 1-12 7-11 14zm0 14c-10-2-12-10-11-14 8 1 12 7 11 14zm0 0c10-2 12-10 11-14-8 1-12 7-11 14z"/></g>',
  berry:'<path fill="#B9A4D6" d="M30 56C10 44 6 24 17 19c5-2 10 0 13 1 3-1 8-3 13-1 11 5 7 25-13 37z"/><path fill="#5B4A8A" d="M18 19l10-2-3-8 5 6 6-6-3 8 9 2-11 4z"/><g fill="#FFF9F2"><circle cx="21" cy="31" r="1.600"/><circle cx="33" cy="29" r="1.600"/><circle cx="28" cy="40" r="1.600"/><circle cx="39" cy="36" r="1.600"/></g>',
  bean:'<ellipse cx="30" cy="30" rx="16" ry="23" fill="#5B4A8A" transform="rotate(30 30 30)"/><path d="M38 11c-14 10 2 26-16 38" fill="none" stroke="#E4D9F3" stroke-width="3" stroke-linecap="round"/>',
  flower:'<g fill="#E4D9F3" stroke="#8E78C0">'+[0,72,144,216,288].map(a => `<ellipse cx="30" cy="17" rx="9" ry="13" transform="rotate(${a} 30 30)"/>`).join('')+'</g><circle cx="30" cy="30" r="7" fill="#FFF9F2" stroke="#8E78C0" stroke-width="2"/>',
  butter:'<path fill="#FFF9F2" stroke="#8E78C0" stroke-width="2" d="M8 26l26-10 18 8v14L26 50 8 40z"/><path fill="none" stroke="#8E78C0" stroke-width="2" d="M8 26l18 8 26-10M26 34v16"/>'
};
$$('[data-floaters]').forEach(box => box.innerHTML = box.dataset.floaters.split(',').map((k,i) => `<svg class="floater f${i}" viewBox="0 0 60 60">${ART[k]}</svg>`).join(''));
if('IntersectionObserver' in window){
  const seen = new IntersectionObserver(es => es.forEach(x => x.target.classList.toggle('offscreen', !x.isIntersecting)));
  $$('[data-floaters]').forEach(el => seen.observe(el));
}
