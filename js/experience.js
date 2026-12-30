/* ===== Page experiences. Each block runs only where its markup exists. ===== */
'use strict';
const find = n => products[byName(n)];
const calmly = () => still.matches;
const miniCard = (n, extra = '') => { const i = byName(n), p = products[i];
  return `<article class="glasscard pick"><button type="button" class="photo bite" data-view="${i}" aria-label="View ${p.n}">${photo(p.img,600,450,p.alt,'(max-width:600px) 92vw, 300px')}</button>
    <div class="info">${extra}<h3>${p.n}</h3><p>${p.s}</p><div class="row"><span class="price">${money(p.p)}</span><button type="button" class="btn primary small" data-add-wish="${i}" aria-label="Add ${p.n} to cart">Add to cart</button></div></div>${toolsFor(i)}</article>`; };
const tabs = (box, names, current, onpick) => {
  box.innerHTML = names.map((n,i) => `<button type="button" class="chip" aria-pressed="${i === current}">${n}</button>`).join('');
  [...box.children].forEach((b,i) => b.onclick = () => { [...box.children].forEach(x => x.setAttribute('aria-pressed', x === b)); onpick(i); });
};

/* ---- experience index on the home page ---- */
if($('#doorNav')) $('#doorNav').innerHTML = [['mood','#mood','Sweet Mood'],['cake','#design','Build a Cake'],['layers','studio.html#layers','Inside the Cake'],['note','studio.html#notes','Sweet Notes'],['gift','studio.html#unwrap','Unwrap'],['ticket','offers.html#scratch','Scratch Card'],['book','journal.html#recipes','Recipe Book'],['truck','contact.html#journey','Order Journey']]
  .map(([i,h,t]) => `<a href="${h}">${icon(i)}<span>${t}</span></a>`).join('');

/* ---- revolving dessert showcase ---- */
if($('#ring')){
  const names = ['Chocolate Truffle Cake','Strawberry Cheesecake','French Macarons Box','Hazelnut Chocolate Cupcake','Tiramisu Cup','Butter Croissant','Pecan Caramel Tart'];
  const ring = $('#ring'), show = $('#showcase'), step = 360 / names.length;
  ring.innerHTML = names.map((n,k) => { const i = byName(n), p = products[i];
    return `<button type="button" class="plate" style="--a:${k*step}deg" data-view="${i}" aria-label="View ${p.n}"><img src="${url(p.img,520,660)}" alt="${p.alt}" width="520" height="660" ${k ? 'loading="lazy"' : ''} draggable="false"></button>`; }).join('');
  const plates = [...ring.children];
  let angle = 0, target = 0, paused = calmly(), visible = true, hovering = false, drag = null, moved = false, then = 0, front = -1, frame = 0;
  const paint = () => {
    ring.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${angle}deg)`;
    const f = ((Math.round(-angle / step) % names.length) + names.length) % names.length;
    plates.forEach((el,k) => { const facing = Math.cos((k*step + angle) * Math.PI/180); el.style.opacity = .22 + .78*Math.max(0,facing); el.style.zIndex = Math.round(facing*10)+10; });
    if(f !== front){ front = f; const p = find(names[f]); $('#ringName').innerHTML = `<b>${p.n}</b> <span>${money(p.p)}</span>`;
      plates.forEach((el,k) => el.tabIndex = k === f ? 0 : -1); }
  };
  const tick = now => {
    frame = 0; const dt = Math.min(50, now - (then || now)); then = now;
    const auto = !paused && !hovering && !drag && !document.querySelector('dialog[open]');
    if(auto) target -= dt * .008;
    angle = calmly() ? target : angle + (target - angle) * Math.min(1, dt/140);
    paint();
    if(visible && (!paused || drag || Math.abs(target-angle) > .05)) frame = requestAnimationFrame(tick); else then = 0;
  };
  const wake = () => { if(!frame) frame = requestAnimationFrame(tick); };
  const turn = by => { target = (Math.round(target/step) - by) * step; wake(); };
  $('#ringPrev').onclick = () => turn(-1); $('#ringNext').onclick = () => turn(1);
  const pauseBtn = $('#ringPause'), setPause = v => { paused = v; pauseBtn.textContent = v ? 'Play' : 'Pause'; pauseBtn.setAttribute('aria-pressed', v); wake(); };
  pauseBtn.onclick = () => setPause(!paused); setPause(paused);
  show.onpointerenter = e => { if(e.pointerType === 'mouse') hovering = true; };
  show.onpointerleave = () => { hovering = false; wake(); };
  show.addEventListener('focusin', e => { if(e.target.matches('.plate')) setPause(true); });
  const view = show.querySelector('.ring-view');
  view.onpointerdown = e => { drag = {x:e.clientX, a:target}; moved = false; };
  addEventListener('pointermove', e => { if(!drag) return; const dx = e.clientX - drag.x; if(Math.abs(dx) > 6) moved = true; target = drag.a + dx * .35; wake(); });
  const drop = () => { if(!drag) return; drag = null; if(moved) turn(0); };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  view.addEventListener('click', e => { if(moved){ e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  new IntersectionObserver(([x]) => { visible = x.isIntersecting; if(visible) wake(); }).observe(show);
  paint(); wake();
}

/* ---- discover your sweet mood ---- */
if($('#moods')){
  const moods = [
    ['Celebrating','Something with candles in its future.','M12 3l2 6 6 .5-4.500 4 1.500 6-5-3.500-5 3.500 1.500-6L4 9.500 10 9z',['Chocolate Truffle Cake','Red Velvet Cake','Vanilla Sprinkle Cupcake','Assorted Donut Box','French Macarons Box']],
    ['Cosy','Warm spice and a soft middle.','M5 10h12v6a5 5 0 01-5 5h-2a5 5 0 01-5-5zM17 12h1a3 3 0 010 6h-1M9 3c-2 2 2 2 0 4M13 3c-2 2 2 2 0 4',['Cinnamon Rolls','Apple Pie','Cappuccino','Caffè Latte','Fudge Brownies']],
    ['Need a lift','Bright, zesty or caffeinated.','M13 2L5 14h6l-1 8 9-13h-6z',['Orange Cream Cupcake','Fresh Lemonade','Flat White','Tiramisu Cup','Cinnamon Iced Coffee']],
    ['Romantic','Berries, cream and one shared fork.','M12 20s-8-4.600-8-10.500A4.500 4.500 0 0112 7a4.500 4.500 0 018 2.500C20 15.400 12 20 12 20z',['Strawberry Cheesecake','Hazelnut Chocolate Cupcake','French Macarons Box','Brownie Sundae','Red Velvet Cake']],
    ['Need comfort','Deep chocolate, no questions asked.','M4 12c0-10 16-10 16 0v7a2 2 0 01-2 2H6a2 2 0 01-2-2zM4 13h16',['Fudge Brownies','Chocolate Chip Cookies','Brownie Sundae','Chocolate Truffle Cake','Caffè Latte']],
    ['Keeping it simple','Honest bakes, nothing extra.','M5 20c0-9 5-15 15-16-1 10-6 15-15 16zM5 20l8-8',['Butter Croissant','Rustic Sourdough','Artisan Country Loaf','Blueberry Pie','Iced Latte']]];
  let now = -1, from = 0;
  const serve = () => { const [name,line,,list] = moods[now];
    $('#moodLine').textContent = `${name}: ${line}`;
    $('#moodCards').innerHTML = [0,1,2].map(k => miniCard(list[(from+k) % list.length])).join(''); $('#moodMore').hidden = false; paintPicks(); };
  $('#moods').innerHTML = moods.map(([n,,d]) => `<button type="button" aria-pressed="false"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span>${n}</span></button>`).join('');
  [...$('#moods').children].forEach((b,i) => b.onclick = () => { now = i; from = 0; [...$('#moods').children].forEach(x => x.setAttribute('aria-pressed', x === b)); serve(); });
  $('#moodMore').onclick = () => { from += 3; serve(); };
}

/* ---- seasonal collections ---- */
if($('#seasonGrid')){
  const seasons = [
    ['Spring','Light, floral and freshly picked.',['French Macarons Box','Strawberry Cheesecake','Orange Cream Cupcake','Rustic Sourdough']],
    ['Summer','Cold glasses and bright fruit.',['Fresh Lemonade','Blueberry Pie','Iced Latte','Brownie Sundae']],
    ['Autumn','Apples, cinnamon and toasted nuts.',['Apple Pie','Cinnamon Rolls','Pecan Caramel Tart','Cinnamon Iced Coffee']],
    ['Winter','Rich chocolate for long evenings.',['Chocolate Truffle Cake','Red Velvet Cake','Fudge Brownies','Cappuccino']]];
  const m = new Date().getMonth(), current = m < 2 || m === 11 ? 3 : Math.floor((m-2)/3);
  const draw = i => { $('#seasonLine').textContent = seasons[i][1];
    $('#seasonGrid').innerHTML = seasons[i][2].map(n => miniCard(n)).join(''); paintPicks(); };
  tabs($('#seasonTabs'), seasons.map(s => s[0]), current, draw); draw(current);
}

/* ---- limited edition drops (featured menu items with a planned window) ---- */
if($('#dropList')) $('#dropList').innerHTML = [['No. 01','December to January','Pecan Caramel Tart','Toasted pecans and slow caramel for the festive table.'],
  ['No. 02','February','Red Velvet Cake','A crimson crumb made for sharing on Valentine’s week.'],
  ['No. 03','April to June','Strawberry Cheesecake','Crowned with berries while they are at their sweetest.']].map(([no,when,n,text]) => { const i = byName(n), p = products[i];
  return `<article class="drop-card"><button type="button" class="arch-pic" data-view="${i}" aria-label="View ${n}">${photo(p.img,600,750,p.alt,'(max-width:700px) 92vw, 360px')}</button>
    <span class="edition">${no}</span><h3>${n}</h3><p>${text}</p><p class="window">Planned window: ${when}</p><div class="row"><span class="price">${money(p.p)}</span><button type="button" class="btn primary small" data-add-wish="${i}" aria-label="Add ${n} to cart">Add to cart</button></div></article>`; }).join('');

/* ---- build your own cake ---- */
if($('#designer')){
  const colours = {Lavender:'#B9A4D6',Cream:'#FBEBD5','Midnight blue':'#26325C','Blush pink':'#EBC4DC',Chocolate:'#5A362B'};
  const sponges = {Vanilla:'#F3D9A0',Chocolate:'#6B4030','Red velvet':'#9E2F42',Lemon:'#F6E27A'};
  const drips = {Cream:'#FFF9F2',Chocolate:'#4A2A20',Lilac:'#D5C4EE',None:''};
  const groups = [['shape','Shape',['Round','Square']],['tiers','Tiers',['One','Two','Three']],['sponge','Sponge',Object.keys(sponges)],['frost','Frosting',Object.keys(colours)],['drip','Drip',Object.keys(drips)],['topping','Topping',['Strawberries','Macarons','Edible flowers','Sprinkles']],['candles','Candles',['None','One','Three','Five']]];
  $('#builderFields').innerHTML = groups.map(([name,label,list]) => `<fieldset class="pills"><legend>${label}</legend>${list.map((v,i) => `<label><input type="radio" name="${name}" value="${v}" ${i===0?'checked':''}><span>${name==='frost'?`<i style="background:${colours[v]}"></i>`:''}${v}</span></label>`).join('')}</fieldset>`).join('');
  const form = $('#designer'), val = n => form.elements[n].value, set = (n,v) => { const r = [...form.querySelectorAll(`[name=${n}]`)].find(x => x.value === v); if(r) r.checked = true; };
  const escText = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const berry = (x,y) => `<g transform="translate(${x} ${y})"><path fill="#C43B5C" d="M0 12C-13 2-10-10 0-7C10-10 13 2 0 12z"/><path fill="#5E8C4A" d="M-7-8L0-5L7-8L2-3H-2z"/></g>`;
  const mac = (x,y,c) => `<g transform="translate(${x} ${y})"><rect x="-13" y="-10" width="26" height="9" rx="4.500" fill="${c}"/><rect x="-11" y="-2" width="22" height="4" fill="#FFF9F2"/><rect x="-13" y="1" width="26" height="9" rx="4.500" fill="${c}"/></g>`;
  const flower = (x,y) => `<g transform="translate(${x} ${y})" fill="#fff" stroke="#8E78C0">${[0,72,144,216,288].map(a => `<ellipse cy="-7" rx="5" ry="7" transform="rotate(${a})"/>`).join('')}<circle r="4" fill="#F5C84C" stroke="none"/></g>`;
  function drawCake(){
    const square = val('shape') === 'Square', n = {One:1,Two:2,Three:3}[val('tiers')], col = colours[val('frost')], sp = sponges[val('sponge')], drip = drips[val('drip')], top = val('topping'), lit = {None:0,One:1,Three:3,Five:5}[val('candles')], msg = $('#cakeMsg').value.trim();
    let y = 334, w = 250, out = '<ellipse cx="180" cy="340" rx="154" ry="15" fill="#8E78C0"/><ellipse cx="180" cy="334" rx="154" ry="13" fill="#FFF9F2" stroke="#B9A4D6"/>';
    for(let t = 0; t < n; t++){
      const h = 66, x = 180 - w/2, r = square ? 3 : 16; y -= h;
      out += `<g class="tier"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${col}" stroke="#26245A" stroke-width="2"/><rect x="${x+2}" y="${y+40}" width="${w-4}" height="10" fill="${sp}"/>`;
      if(!square) out += `<rect x="${x+8}" y="${y+4}" width="12" height="${h-10}" rx="6" fill="#fff" opacity=".22"/>`;
      if(drip){ let d = `M${x} ${y+10}`; for(let i = 0; i < 8; i++) d += ` q${w/16} ${i%2 ? 8 : 30} ${w/8} 0`;
        out += `<path fill="${drip}" d="${d} V${y+r} Q${x+w} ${y} ${x+w-r} ${y} H${x+r} Q${x} ${y} ${x} ${y+r}z"/>`; }
      out += '</g>'; if(t < n-1) w -= 60;
    }
    for(let k = 0; k < lit; k++){ const x = 180 + (k - (lit-1)/2) * Math.min(30, w/(lit+1));
      out += `<rect x="${x-3}" y="${y-48}" width="6" height="42" rx="2" fill="#FFF9F2" stroke="#8E78C0"/><path class="flame" fill="#F5B94C" d="M${x} ${y-66}c6 8 6 15 0 15s-6-7 0-15z"/>`; }
    const spots = [-.36,-.12,.12,.36].map(f => 180 + f*w);
    if(top === 'Strawberries') out += spots.map(x => berry(x,y-9)).join('');
    if(top === 'Macarons') out += spots.map((x,i) => mac(x,y-9,i%2 ? '#EBC4DC' : '#B9A4D6')).join('');
    if(top === 'Edible flowers') out += spots.map(x => flower(x,y-8)).join('');
    if(top === 'Sprinkles') out += Array.from({length:30},(_,i) => { const x = 180 - w*.42 + (i*37 % (w*.84)); return `<rect x="${x}" y="${y-2 + (i*7 % 14)}" width="3" height="9" rx="1.500" fill="${['#C43B5C','#F5C84C','#5B4A8A','#4E9C8F'][i%4]}" transform="rotate(${i*47} ${x} ${y+2})"/>`; }).join('');
    if(msg) out += `<rect x="45" y="350" width="270" height="28" rx="14" fill="#101A35"/><text x="180" y="369" text-anchor="middle" fill="#FFF9F2" font-size="14" font-weight="700">${escText(msg)}</text>`;
    $('#cakeArt').innerHTML = out;
    const text = `${val('shape').toLowerCase()} cake, ${n} tier${n>1?'s':''}, ${val('sponge').toLowerCase()} sponge, ${val('frost').toLowerCase()} frosting, ${drip ? val('drip').toLowerCase()+' drip' : 'no drip'}, ${top.toLowerCase()} on top, ${lit ? lit+' candle'+(lit>1?'s':'') : 'no candles'}`;
    $('#cakeText').textContent = text[0].toUpperCase() + text.slice(1); $('#cakeArt').closest('svg').setAttribute('aria-label','Cake preview: '+text);
    return text + (msg ? `. Message: "${msg}"` : '');
  }
  const saved = store.get('bb-cake', null);
  if(saved){ groups.forEach(([n]) => set(n, saved[n])); $('#cakeMsg').value = saved.msg || ''; }
  const fromNote = new URLSearchParams(location.search).get('cakemsg'); if(fromNote) $('#cakeMsg').value = fromNote.slice(0,26);
  form.addEventListener('input', drawCake); drawCake();
  form.onsubmit = e => { e.preventDefault(); location.href = 'contact.html?design=' + encodeURIComponent(drawCake()); };
  $('#cakeKeep').onclick = () => { store.set('bb-cake', {...Object.fromEntries(groups.map(([n]) => [n, val(n)])), msg:$('#cakeMsg').value}); toast('Cake design saved on this device'); };
  $('#cakeSurprise').onclick = () => { groups.forEach(([n,,list]) => set(n, list[Math.floor(Math.random()*list.length)])); drawCake(); };
}

/* ---- what's inside your cake ---- */
if($('#stack')){
  const sponge = (c, name, text) => ({c, h:34, name, text});
  const cakes = [
    ['Chocolate Truffle Cake', [
      {c:'#3B211B', h:16, deco:'pearls', name:'Ganache drips and sugar pearls', text:'Dark chocolate and fresh cream make a glossy coat, dotted with sugar pearls.'},
      {c:'#8A5A45', h:30, name:'Light chocolate mousse', text:'Whipped with fresh cream so it stays airy against the sponge.'},
      sponge('#5A362B','Soft chocolate sponge','Unbleached flour, butter, eggs and cocoa give a tender crumb.'),
      {c:'#8A5A45', h:30, name:'Second mousse layer', text:'A second layer of mousse, so each forkful has both textures.'},
      sponge('#5A362B','Sponge base','The foundation that carries the whole cake.')]],
    ['Strawberry Cheesecake', [
      {c:'#C43B5C', h:18, deco:'berries', name:'Fresh strawberries', text:'Juicy fruit on top to cut through the richness.'},
      {c:'#F8E7C4', h:62, name:'Baked cream cheese filling', text:'Cream cheese, fresh cream, eggs and sugar, baked until smooth.'},
      {c:'#C49259', h:26, name:'Buttery biscuit base', text:'Wheat biscuit bound with real butter for a crisp bite underneath.'}]],
    ['Red Velvet Cake', [
      {c:'#FBF3E8', h:16, deco:'berry', name:'Cream cheese frosting and strawberry', text:'Smooth and lightly tangy, finished with a strawberry.'},
      sponge('#9E2F42','Red velvet sponge','Cocoa-kissed and made with buttermilk for softness.'),
      {c:'#FBF3E8', h:14, name:'Frosting filling', text:'A thin ribbon of cream cheese frosting between the sponges.'},
      sponge('#9E2F42','Second red velvet sponge','The same tender crumb, baked in its own tin.')]]];
  let cake = 0, on = 0;
  const range = $('#explode');
  const spread = () => { const gap = range.value * .34, layers = $$('.slab'); layers.forEach((s,i) => s.style.translate = `0 ${(i - (layers.length-1)/2) * gap}px`); };
  const pickLayer = i => { on = i; const L = cakes[cake][1][i];
    $$('.slab').forEach((s,k) => s.classList.toggle('on', k === i)); $$('#layerList button').forEach((b,k) => b.setAttribute('aria-pressed', k === i));
    $('#layerNote').innerHTML = `<b>${L.name}.</b> ${L.text}`; };
  const draw = c => { cake = c; const [name, layers] = cakes[c], p = find(name);
    $('#stack').innerHTML = layers.map((L,i) => `<div class="slab" style="--c:${L.c};--h:${L.h}px;z-index:${layers.length-i}" data-layer="${i}" aria-hidden="true">${L.deco ? `<span class="deco-${L.deco}"></span>` : ''}</div>`).join('');
    $('#layerList').innerHTML = layers.map((L,i) => `<li><button type="button" data-layer="${i}"><i style="background:${L.c}"></i>${L.name}</button></li>`).join('');
    $('#layerFacts').innerHTML = `<b>Contains:</b> ${p.a.join(', ')}. <button type="button" class="btn glass small" data-view="${byName(name)}">View details</button>`;
    spread(); pickLayer(0); };
  $('#layers').addEventListener('click', e => { const t = e.target.closest('[data-layer]'); if(t) pickLayer(+t.dataset.layer); });
  range.oninput = spread;
  tabs($('#cakeTabs'), cakes.map(c => c[0]), 0, draw); draw(0);
  if(!calmly()) new IntersectionObserver(([x],o) => { if(!x.isIntersecting) return; o.disconnect();
    let v = 0; range.value = 0; spread(); (function open(){ v += 2; range.value = v; spread(); if(v < 55) requestAnimationFrame(open); })(); }, {threshold:.5}).observe($('#stack'));
}

/* ---- personalized sweet notes ---- */
if($('#noteForm')){
  const form = $('#noteForm'), card = $('#noteCard');
  const read = () => ({style:form.elements.card.value, occasion:form.elements.occasion.value, to:$('#noteTo').value.trim(), from:$('#noteFrom').value.trim(), text:$('#noteText').value.trim() || $('#noteText').placeholder});
  const asText = n => [n.occasion + (n.to ? `, ${n.to}` : ''), n.text, n.from ? `From ${n.from}` : ''].filter(Boolean).join('\n');
  const paint = () => { const n = read(); card.className = 'notecard ' + n.style; card.replaceChildren(...[['small', n.to ? `For ${n.to}` : 'For someone lovely'], ['strong', n.occasion], ['p', n.text], ['em', n.from ? `With love from ${n.from}` : '']].map(([t,v]) => { const e = document.createElement(t); e.textContent = v; return e; }));
    $('#noteCount').textContent = `${$('#noteText').value.length} / 140`; };
  form.addEventListener('input', paint); form.onsubmit = e => e.preventDefault(); paint();
  $('#noteCopy').onclick = async () => { try { await navigator.clipboard.writeText(asText(read())); toast('Note copied'); } catch { toast('Copy is blocked here. Select the text on the card instead'); } };
  $('#noteOrder').onclick = () => { location.href = 'contact.html?note=' + encodeURIComponent(asText(read())); };
  $('#noteCake').onclick = () => { const n = read(); location.href = 'index.html?cakemsg=' + encodeURIComponent((n.occasion + (n.to ? ', '+n.to : '')).slice(0,26)) + '#design'; };
  $('#noteSave').onclick = async () => {
    const n = read(), cv = document.createElement('canvas'), x = cv.getContext('2d'); cv.width = 1200; cv.height = 800;
    await document.fonts?.ready;
    const [bg,fg,line] = {cream:['#FFF9F2','#101A35','#B9A4D6'], lilac:['#E4D9F3','#101A35','#5B4A8A'], midnight:['#101A35','#FFF9F2','#B9A4D6']}[n.style];
    x.fillStyle = bg; x.fillRect(0,0,1200,800); x.strokeStyle = line; x.lineWidth = 4; x.strokeRect(40,40,1120,720);
    x.fillStyle = line; for(let i = 80; i < 1140; i += 34){ x.beginPath(); x.arc(i,72,7,0,7); x.arc(i,728,7,0,7); x.fill(); }
    x.fillStyle = fg; x.textAlign = 'center';
    const write = (t,y,font,max = 940) => { x.font = font; x.fillText(t,600,y,max); };
    write(n.to ? `For ${n.to}` : 'For someone lovely', 170, '32px "Nunito Sans", sans-serif');
    write(n.occasion, 290, '600 92px "Cormorant Garamond", serif');
    x.font = 'italic 46px "Cormorant Garamond", serif';
    const lines = ['']; n.text.split(/\s+/).forEach(w => { const t = (lines.at(-1) + ' ' + w).trim(); if(x.measureText(t).width > 880 && lines.at(-1)) lines.push(w); else lines[lines.length-1] = t; });
    lines.forEach((l,i) => write(l, 390 + i*62, 'italic 46px "Cormorant Garamond", serif'));
    if(n.from) write(`With love from ${n.from}`, 640, '32px "Nunito Sans", sans-serif');
    write('Bakerz Bite', 692, '700 36px "Cormorant Garamond", serif');
    const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'bakerz-bite-sweet-note.png'; a.click(); toast('Note saved as an image');
  };
}

/* ---- unwrap happiness ---- */
if($('#gift3d') && window.BB){
  const gift = $('#gift3d'), inside = $('#giftInside'); let at = 0;
  const open = v => {
    gift.classList.toggle('open', v); gift.setAttribute('aria-pressed', v); gift.setAttribute('aria-label', v ? 'Wrap the gift box again' : 'Open the gift box');
    const [name,,,items] = BB.boxes[at];
    inside.innerHTML = v ? `<h3>${name}</h3><ul class="contents">${items.map(([n,q]) => `<li>${q} × ${n}</li>`).join('')}</ul><div class="row"><span class="price">${money(BB.sum(items))}</span><button type="button" class="btn primary small" data-box="${at}">Add box to cart</button></div><p><a href="contact.html?gift=${at}">Ask about gift wrapping</a></p>`
      : `<h3>${name}</h3><p>Still wrapped. Tap the box to untie the ribbon.</p><button type="button" class="btn primary small" data-open>Unwrap it</button>`;
  };
  gift.onclick = () => open(!gift.classList.contains('open'));
  inside.addEventListener('click', e => { if(e.target.closest('[data-open]')) open(true); });
  tabs($('#giftTabs'), BB.boxes.map(b => b[0]), 0, i => { at = i; open(false); }); open(false);
}

/* ---- sweet surprise scratch card ---- */
if($('#foil')){
  const live = offers.filter(o => new Date(o[4]+'T23:59:59') >= new Date());
  const today = new Date().toDateString(); let got = store.get('bb-scratch', null);
  if(!got || got.day !== today || !live.some(o => o[0] === got.title)) got = {day:today, title:live.length ? live[Math.floor(Math.random()*live.length)][0] : '', done:false};
  const offer = live.find(o => o[0] === got.title), prize = $('#prize'), cv = $('#foil');
  prize.innerHTML = offer ? `<span class="deal">${offer[1]}</span><h3>${offer[0]}</h3><p>${offer[2]}</p><small>${offer[3]}</small>` : '<h3>No surprise today</h3><p>There are no current offers. Please check back soon.</p>';
  prize.inert = true; prize.setAttribute('aria-hidden','true');
  const finish = () => { got.done = true; store.set('bb-scratch', got); cv.classList.add('gone'); prize.inert = false; prize.removeAttribute('aria-hidden'); $('#reveal').hidden = true; };
  const x = cv.getContext('2d'); let down = false, strokes = 0;
  const cover = () => { cv.width = cv.clientWidth; cv.height = cv.clientHeight; if(!cv.width) return;
    x.globalCompositeOperation = 'source-over'; x.fillStyle = '#B9A4D6'; x.fillRect(0,0,cv.width,cv.height);
    x.fillStyle = '#E4D9F3'; for(let i = 0; i < 90; i++){ const a = (i*97) % cv.width, b = (i*61) % cv.height, r = 2 + i%4; x.beginPath(); x.moveTo(a,b-r*2); x.lineTo(a+r/2,b-r/2); x.lineTo(a+r*2,b); x.lineTo(a+r/2,b+r/2); x.lineTo(a,b+r*2); x.lineTo(a-r/2,b+r/2); x.lineTo(a-r*2,b); x.lineTo(a-r/2,b-r/2); x.fill(); }
    x.fillStyle = '#101A35'; x.textAlign = 'center'; x.font = 'italic 600 34px "Cormorant Garamond", serif'; x.fillText('Scratch for a sweet surprise', cv.width/2, cv.height/2+10, cv.width-24); };
  const scrub = e => { const r = cv.getBoundingClientRect(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(e.clientX-r.left, e.clientY-r.top, 28, 0, 7); x.fill();
    if(++strokes % 8 === 0){ const px = x.getImageData(0,0,cv.width,cv.height).data; let clear = 0, all = 0; for(let i = 3; i < px.length; i += 160){ all++; if(!px[i]) clear++; } if(clear/all > .45) finish(); } };
  cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); scrub(e); };
  cv.onpointermove = e => { if(down) scrub(e); };
  cv.onpointerup = cv.onpointercancel = () => down = false;
  $('#reveal').onclick = finish;
  store.set('bb-scratch', got);
  if(got.done || !offer) finish(); else { cover(); document.fonts?.ready.then(() => { if(!strokes) cover(); }); }
}

/* ---- secret recipe book ---- */
if($('#book')){
  const recipes = [
    ['Butter Croissant','Patience, folded','Our croissant starts the day before anyone eats it. Cold butter is folded into dough, rested, turned and folded again, until there are layers you can hear.',['Mix a soft dough and chill it','Wrap the butter inside and roll it long','Fold, rest, and repeat','Shape, let rise, brush with egg and bake']],
    ['Cinnamon Rolls','The swirl that smells like morning','The secret is restraint: enough cinnamon butter to run into the folds, not so much that the roll forgets it is bread.',['Knead a sweet, pillowy dough','Spread with cinnamon butter and brown sugar','Roll tightly, slice and prove','Bake until tender, glaze while warm']],
    ['Chocolate Chip Cookies','Crisp edge, chewy heart','A good cookie is a matter of timing. Take it out while the middle still looks a little shy and let the tray finish the job.',['Cream butter with brown sugar','Add eggs and vanilla','Fold in flour and chocolate','Bake, then rest on the warm tray']],
    ['Rustic Sourdough','Four ingredients and a long wait','There is no hurrying a natural starter. It works slowly, and the loaf repays the patience with flavour and a crackling crust.',['Feed the starter until lively','Mix with flour, water and salt','Fold, then leave to ferment slowly','Shape, score and bake very hot']],
    ['Tiramisu Cup','A pick-me-up in layers','Its name means “pick me up”. Ladyfingers get the quickest dip in espresso, so they soften without slumping.',['Whisk mascarpone with eggs, sugar and cream','Dip ladyfingers briefly in espresso','Layer biscuit and cream','Chill, then dust with cocoa']]];
  let at = 0; const L = $('#pageL'), R = $('#pageR'), book = $('#book'), last = recipes.length;
  const draw = () => {
    if(at === 0){ L.innerHTML = `<div class="cover"><svg viewBox="0 0 48 48" class="mark" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="M24 24c3 0 3.500 4 .5 5-4 1.500-8-2-7-6.500 1.500-6 9.500-8 14-3.500 5 5 2.500 15-6 16.500-9 1.500-16-6-14-15"/></svg><h3>The Secret<br>Recipe Book</h3><p>Stories from the Bakerz Bite kitchen</p></div>`;
      R.innerHTML = `<h3>Contents</h3><ol class="toc">${recipes.map((r,i) => `<li><button type="button" data-page="${i+1}">${r[0]}<span>${i+1}</span></button></li>`).join('')}</ol>`; }
    else { const [name,title,story,steps] = recipes[at-1], p = find(name), i = byName(name);
      L.innerHTML = `<span class="kicker">${name}</span><h3>${title}</h3><div class="pic bite">${photo(p.img,600,400,p.alt,'(max-width:800px) 80vw, 420px')}</div><p class="drop">${story}</p>`;
      R.innerHTML = `<h4>In the bowl</h4><p>${p.i}.</p><p class="allergy"><b>Contains:</b> ${p.a.join(', ')}</p><h4>In brief</h4><ol class="steps">${steps.map(s => `<li>${s}</li>`).join('')}</ol><button type="button" class="btn glass small" data-view="${i}">Taste ours: ${money(p.p)}</button>`; }
    $('#bookAt').textContent = at ? `Recipe ${at} of ${last}` : 'Cover';
    $('#bookPrev').disabled = at === 0; $('#bookNext').disabled = at === last;
  };
  const go = to => { to = Math.max(0, Math.min(last, to)); if(to === at) return; const back = to < at; at = to; draw();
    if(!calmly()) (back ? L : R).animate([{transform:`perspective(1400px) rotateY(${back ? 50 : -50}deg)`, opacity:.2},{transform:'none', opacity:1}], {duration:550, easing:'cubic-bezier(.2,.7,.2,1)'}); };
  $('#bookPrev').onclick = () => go(at-1); $('#bookNext').onclick = () => go(at+1);
  book.addEventListener('click', e => { const b = e.target.closest('[data-page]'); if(b){ go(+b.dataset.page); book.focus({preventScroll:true}); } });
  book.onkeydown = e => { if(e.key === 'ArrowLeft') go(at-1); if(e.key === 'ArrowRight') go(at+1); };
  let sx = null; book.onpointerdown = e => sx = e.clientX;
  book.onpointerup = e => { if(sx !== null && Math.abs(e.clientX-sx) > 60) go(at + (e.clientX < sx ? 1 : -1)); sx = null; };
  draw();
}

/* ---- the art of baking ---- */
if($('#pantry')){
  const art = {
    Butter:['butter', /butter(?!milk|cream)/i, 'Carries flavour and, folded cold into dough, creates flaky layers. In cookies it gives golden edges.'],
    'Fresh cream':['flower', /fresh cream/i, 'Brings softness to ganache, mousse and fillings, and a silky finish to desserts.'],
    Flour:['wheat', /flour/i, 'Its proteins form the structure that holds a loaf or cake together. We use unbleached flour.'],
    Eggs:['flower', /\beggs?\b/i, 'They bind, lift and enrich. A brush of egg wash gives pastry its shine.'],
    Cocoa:['bean', /cocoa|chocolate/i, 'Deep flavour and colour, from sponge and ganache to the dusting on tiramisu.'],
    Fruit:['berry', /strawberr|blueberr|apple|lemon|orange/i, 'Freshness and acidity to balance sweetness.'],
    Coffee:['bean', /espresso|coffee/i, 'The bitter note that makes cream and sugar taste brighter.']};
  const names = Object.keys(art);
  $('#pantry').innerHTML = names.map((n,i) => `<button type="button" aria-pressed="${!i}"><svg viewBox="0 0 60 60" aria-hidden="true">${ART[art[n][0]]}</svg><span>${n}</span></button>`).join('');
  const pick = k => { const n = names[k], [pic,re,text] = art[n];
    [...$('#pantry').children].forEach((b,i) => b.setAttribute('aria-pressed', i === k));
    $('#artPic').innerHTML = `<svg viewBox="0 0 60 60" aria-hidden="true">${ART[pic]}</svg>`; $('#artName').textContent = n; $('#artText').textContent = text;
    $('#artUses').innerHTML = products.map((p,i) => re.test(p.i) ? `<li><button type="button" class="chip" data-view="${i}">${p.n}</button></li>` : '').filter(Boolean).slice(0,6).join(''); };
  [...$('#pantry').children].forEach((b,i) => b.onclick = () => pick(i)); pick(0);
}

/* ---- meet the baker: add names here when you're ready to introduce people ---- */
if($('#team')){
  const TEAM = [
    {name:'', role:'Head Baker', text:'Keeps the starter fed, the ovens honest and the morning bread on time.', tool:'M14 40c0-22 32-22 32 0zM20 30l4 8M30 27v10M40 30l-4 8'},
    {name:'', role:'Pastry Maker', text:'Folds butter into dough and knows when layers need another rest.', tool:'M10 36c6-18 34-18 40 0-6-4-10-4-12 2-4-5-12-5-16 0-2-6-6-6-12-2z'},
    {name:'', role:'Cake Decorator', text:'Pipes names, drips ganache and places the last strawberry just so.', tool:'M16 18h28L32 40h-4zM27 40l3 9 3-9M16 18c4-8 24-8 28 0'},
    {name:'', role:'Barista', text:'Pulls the espresso and pairs your cup with something from the case.', tool:'M16 26h24v10a10 10 0 01-10 10h-4a10 10 0 01-10-10zM40 30h3a5 5 0 010 10h-4M24 12c-3 3 3 4 0 8M32 12c-3 3 3 4 0 8'}];
  $('#team').innerHTML = TEAM.map(m => `<article class="glasscard baker"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="${m.tool}"/></svg><div class="info"><h3>${m.name || m.role}</h3>${m.name ? `<span class="kicker">${m.role}</span>` : ''}<p>${m.text}</p></div></article>`).join('');
}

/* ---- order journey (demo only) ---- */
if($('#steps')){
  const stages = [['Request prepared','You review your summary and give it to the bakery.','note'],['Confirmed with you','The team checks date, price and details.','heart'],['Baking','Sponges and pastry go into the oven.','layers'],['Decorating','Frosting, toppings and your message.','cake'],['Ready to collect','Boxed, ribboned and waiting for you.','gift']];
  let at = 0, timer = 0;
  $('#steps').innerHTML = stages.map(([t,d,i]) => `<li>${icon(i)}<h3>${t}</h3><p>${d}</p></li>`).join('');
  const paint = () => { $$('#steps li').forEach((li,i) => { li.classList.toggle('done', i < at); li.toggleAttribute('data-now', i === at); if(i === at) li.setAttribute('aria-current','step'); else li.removeAttribute('aria-current'); });
    $('#steps').style.setProperty('--p', at / (stages.length-1)); };
  const stop = () => { clearInterval(timer); timer = 0; $('#jPlay').textContent = 'Play the demo'; };
  const show = i => { at = i; paint(); $('#journeyState').textContent = `Demo step ${at+1} of ${stages.length}: ${stages[at][0]}`; };
  $('#jPlay').onclick = () => { if(timer) return stop(); if(at === stages.length-1) show(0); $('#jPlay').textContent = 'Pause the demo';
    timer = setInterval(() => { show(at+1); if(at === stages.length-1) stop(); }, 1600); };
  $('#jNext').onclick = () => { stop(); show((at+1) % stages.length); };
  $('#jReset').onclick = () => { stop(); show(0); };
  new MutationObserver(() => { if($('#review').open){ stop(); at = 0; paint(); $('#journeyState').textContent = 'Your request summary is prepared on this device. It has not been sent yet.'; } }).observe($('#review'), {attributes:true, attributeFilter:['open']});
  paint();
}

/* a note sent over from the studio */
if($('#order')){
  const note = new URLSearchParams(location.search).get('note');
  if(note){ $('#type').value = 'General question'; $('#msg').value = `Please include this note:\n${note.slice(0,260)}`; }
}

/* birthday section in the studio */
if($('#partyStart')){
  try { $('#partyName').value = sessionStorage.getItem('bb-party-name') || ''; } catch {}
  $('#partyStart').textContent = partyOn() ? 'End the celebration' : 'Start the celebration';
  $('#partyStart').onclick = () => { try { sessionStorage.setItem('bb-party-name', $('#partyName').value.trim()); } catch {} party(!partyOn(), true); };
  $('#candleCake').innerHTML = `<svg viewBox="0 0 220 200" aria-hidden="true"><ellipse cx="110" cy="180" rx="96" ry="10" fill="#8E78C0"/><rect x="38" y="112" width="144" height="66" rx="14" fill="#B9A4D6"/><path fill="#FFF9F2" d="M38 126c0-20 144-20 144 0v6c-9 0-9 14-18 14s-9-14-18-14-9 20-18 20-9-20-18-20-9 12-18 12-9-12-18-12-9 17-18 17-9-17-18-17z"/>${[72,96,120,144].map((x,i) => `<rect x="${x-3}" y="68" width="7" height="46" rx="3" fill="${i%2?'#E4D9F3':'#FFF9F2'}" stroke="#8E78C0"/><path class="flame" style="animation-delay:-${i*.3}s" fill="#F5B94C" d="M${x} 44c8 10 8 20 0 20s-8-10 0-20z"/>`).join('')}</svg>`;
}

/* ---- image reveals and pointer sheen on glass ---- */
if(!calmly() && 'IntersectionObserver' in window){
  const io = new IntersectionObserver(es => es.filter(x => x.isIntersecting).forEach(x => { x.target.querySelector(':scope > .veil')?.classList.add('shown'); io.unobserve(x.target); }), {threshold:.15});
  $$('.feature .pic, .drop-card .arch-pic, .story .pic').forEach(el => { el.classList.add('veil'); io.observe(el.parentElement); });
}
addEventListener('pointermove', e => { const g = e.target.closest?.('.glasscard, .panel'); if(!g || e.pointerType !== 'mouse') return; const r = g.getBoundingClientRect(); g.style.setProperty('--mx', (e.clientX-r.left)+'px'); g.style.setProperty('--my', (e.clientY-r.top)+'px'); }, {passive:true});
paintPicks();
if(location.hash) addEventListener('load', () => $(location.hash)?.scrollIntoView());
