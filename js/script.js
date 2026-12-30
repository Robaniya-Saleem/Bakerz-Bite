const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* BUSINESS DETAILS: fill these in and they appear across the site. Empty ones stay hidden. */
const BUSINESS = { email:'', phone:'', address:'', hours:'', delivery:'',
  instagram:'', facebook:'', youtube:'', whatsapp:'' };

// short confirmation message
const toast = text => { let t = $('.toast'); if(!t){ t = document.createElement('p'); t.className = 'toast'; t.setAttribute('role','status'); document.body.append(t); }
  t.textContent = text; clearTimeout(toast.timer); toast.timer = setTimeout(() => t.textContent = '', 2200); };

// very old browsers without <dialog>
$$('dialog').forEach(d => { if(typeof d.showModal === 'function') return; d.classList.add('polyfill-dialog'); d.hidden = true;
  d.showModal = () => { d.hidden = false; d.setAttribute('open',''); }; d.close = () => { d.hidden = true; d.removeAttribute('open'); }; });
const products = [{"n":"Chocolate Truffle Cake","c":"Cakes","p":34,"img":"1602351447937-745cb720612f","s":"Chocolate mousse layers with glossy ganache.","f":"A rich celebration cake of light chocolate mousse and soft sponge, finished with ganache drips and sugar pearls.","i":"Unbleached wheat flour, butter, fresh cream, eggs, sugar, dark chocolate, cocoa","a":["Wheat (gluten)","Milk","Eggs","Soy"],"d":["Vegetarian"],"r":4.9,"pop":98,"alt":"Layered chocolate mousse cake with ganache drips"},
{"n":"Strawberry Cheesecake","c":"Cakes","p":32,"img":"1781000966640-91a660aaa8e6","s":"Creamy baked cheesecake with fresh strawberries.","f":"A smooth baked cheesecake on a buttery biscuit base, crowned with fresh strawberries.","i":"Cream cheese, fresh cream, eggs, sugar, strawberries, unbleached wheat flour biscuit, butter","a":["Wheat (gluten)","Milk","Eggs"],"d":["Vegetarian"],"r":4.8,"pop":94,"alt":"Strawberry cheesecake with a slice removed"},
{"n":"Red Velvet Cake","c":"Cakes","p":33,"img":"1779885580469-28385974ca80","s":"Cocoa-kissed layers with smooth frosting.","f":"Tender red velvet sponge layered with cream cheese frosting and finished with strawberry.","i":"Unbleached wheat flour, butter, buttermilk, eggs, sugar, cocoa, cream cheese, food colouring, strawberry","a":["Wheat (gluten)","Milk","Eggs"],"d":["Vegetarian"],"r":4.7,"pop":86,"alt":"Slice of red velvet cake topped with a strawberry"},
{"n":"Butter Croissant","c":"Pastries","p":3.75,"img":"1623334044303-241021148842","s":"Flaky golden layers made with real butter.","f":"Slowly laminated dough with real butter, baked until crisp outside and honeycombed within.","i":"Unbleached wheat flour, butter, milk, sugar, yeast, salt, egg wash","a":["Wheat (gluten)","Milk","Eggs"],"d":["Vegetarian"],"r":4.9,"pop":97,"alt":"Butter croissants on a table"},
{"n":"Cinnamon Rolls","c":"Pastries","p":4.5,"img":"1732565492107-d32577478885","s":"Soft cinnamon swirls, baked until tender.","f":"Pillowy sweet dough rolled with cinnamon butter and brown sugar, then glazed.","i":"Unbleached wheat flour, butter, milk, eggs, brown sugar, cinnamon, yeast","a":["Wheat (gluten)","Milk","Eggs"],"d":["Vegetarian"],"r":4.8,"pop":91,"alt":"Pan of cinnamon rolls"},
{"n":"Croissant and Chocolate Pastry Board","c":"Pastries","p":18,"img":"1597528662465-55ece5734101","s":"Croissants and chocolate pastries to share.","f":"A sharing selection of butter croissants and chocolate-filled pastries, ideal for breakfast meetings.","i":"Unbleached wheat flour, butter, dark chocolate, milk, eggs, sugar, yeast, salt","a":["Wheat (gluten)","Milk","Eggs","Soy"],"d":["Vegetarian"],"r":4.7,"pop":72,"alt":"Croissants and chocolate pastries on a wooden board"},
{"n":"Chocolate Chip Cookies","c":"Cookies","p":2.5,"img":"1499636136210-6f4ee915583e","s":"Crisp edges and chewy chocolate middles.","f":"Our classic cookie, made with real butter and generous chocolate.","i":"Unbleached wheat flour, butter, brown sugar, eggs, chocolate chips, vanilla, baking soda, salt","a":["Wheat (gluten)","Milk","Eggs","Soy"],"d":["Vegetarian"],"r":4.9,"pop":96,"alt":"Chocolate chip cookies"},
{"n":"French Macarons Box","c":"Cookies","p":14,"img":"1558024920-b41e1887dc32","s":"Delicate almond shells with silky fillings.","f":"A box of assorted macarons with crisp shells, chewy centres and buttercream or ganache fillings.","i":"Almond flour, icing sugar, egg whites, sugar, butter, fresh cream, chocolate, natural flavours","a":["Milk","Eggs","Tree nuts","Soy"],"d":["Vegetarian","Gluten-free"],"r":4.8,"pop":83,"alt":"Assorted French macarons"},
{"n":"Cookie Four-Pack","c":"Cookies","p":9,"img":"1634188023615-7e08901193b6","s":"Four chocolate chip cookies, packed to go.","f":"Four of our chocolate chip cookies boxed together for sharing or gifting.","i":"Unbleached wheat flour, butter, brown sugar, eggs, chocolate chips, vanilla, baking soda, salt","a":["Wheat (gluten)","Milk","Eggs","Soy"],"d":["Vegetarian"],"r":4.7,"pop":74,"alt":"Four chocolate chip cookies"},
{"n":"Blueberry Pie","c":"Pies","p":22,"img":"1476887334197-56adbf254e1a","s":"Buttery crust filled with juicy blueberries.","f":"Blueberries gently cooked with lemon and baked in an all-butter crust.","i":"Unbleached wheat flour, butter, blueberries, sugar, lemon, cornstarch, egg wash","a":["Wheat (gluten)","Milk","Eggs"],"d":["Vegetarian"],"r":4.7,"pop":79,"alt":"Slice of blueberry pie on a plate"},
{"n":"Apple Pie","c":"Pies","p":21,"img":"1648471690460-820ae9b83589","s":"Spiced apples under a golden crust.","f":"Sliced apples with cinnamon and brown sugar in a homestyle all-butter crust.","i":"Unbleached wheat flour, butter, apples, brown sugar, cinnamon, nutmeg, lemon, egg wash","a":["Wheat (gluten)","Milk","Eggs"],"d":["Vegetarian"],"r":4.8,"pop":85,"alt":"Apple pie surrounded by apples"},
{"n":"Pecan Caramel Tart","c":"Pies","p":24,"img":"1767065584339-5d58fb4d8a04","s":"Toasted pecans in glossy caramel.","f":"A crisp butter pastry shell filled with toasted pecans and soft caramel.","i":"Unbleached wheat flour, butter, pecans, sugar, fresh cream, eggs, salt","a":["Wheat (gluten)","Milk","Eggs","Tree nuts"],"d":["Vegetarian"],"r":4.6,"pop":68,"alt":"Pecan tart with caramel glaze"},
{"n":"Hazelnut Chocolate Cupcake","c":"Cupcakes","p":4.75,"img":"1603532648955-039310d9ed75","s":"Hazelnut cream, chocolate drizzle and truffle.","f":"Chocolate sponge topped with hazelnut cream, a chocolate drizzle and a hazelnut truffle.","i":"Unbleached wheat flour, butter, eggs, sugar, cocoa, hazelnuts, chocolate, fresh cream","a":["Wheat (gluten)","Milk","Eggs","Tree nuts","Soy"],"d":["Vegetarian"],"r":4.9,"pop":89,"alt":"Chocolate cupcake with hazelnut cream and truffle"},
{"n":"Vanilla Sprinkle Cupcake","c":"Cupcakes","p":3.5,"img":"1771016833967-3602b9e9a7e1","s":"Vanilla sponge, white frosting and sprinkles.","f":"A light vanilla cupcake with buttercream and colourful sprinkles. A party favourite.","i":"Unbleached wheat flour, butter, eggs, sugar, milk, vanilla, sprinkles","a":["Wheat (gluten)","Milk","Eggs","Soy"],"d":["Vegetarian"],"r":4.6,"pop":81,"alt":"Vanilla cupcake with white frosting and sprinkles"},
{"n":"Orange Cream Cupcake","c":"Cupcakes","p":3.75,"img":"1766186930316-6914c74617df","s":"Bright orange frosting and a soft crumb.","f":"A citrus cupcake with orange buttercream and a scatter of sprinkles.","i":"Unbleached wheat flour, butter, eggs, sugar, orange zest and juice, sprinkles","a":["Wheat (gluten)","Milk","Eggs","Soy"],"d":["Vegetarian"],"r":4.5,"pop":58,"alt":"Cupcake with orange frosting and sprinkles"},
{"n":"Assorted Donut Box","c":"Donuts","p":16,"img":"1527515545081-5db817172677","s":"A mix of glazes and toppings.","f":"A box of assorted donuts. Flavours change through the week, so ask about today's selection.","i":"Unbleached wheat flour, butter, milk, eggs, sugar, yeast, assorted glazes and toppings, frying oil","a":["Wheat (gluten)","Milk","Eggs","Tree nuts","Soy","Peanuts"],"d":["Vegetarian"],"r":4.8,"pop":92,"alt":"Assorted flavoured donuts"},
{"n":"Pink Sprinkle Donut","c":"Donuts","p":2.95,"img":"1783171375537-af3cca3ba347","s":"Pink icing and rainbow sprinkles.","f":"A soft raised donut dipped in pink icing and covered with sprinkles.","i":"Unbleached wheat flour, butter, milk, eggs, sugar, yeast, sprinkles, food colouring, frying oil","a":["Wheat (gluten)","Milk","Eggs","Soy"],"d":["Vegetarian"],"r":4.6,"pop":77,"alt":"Pink donut with colourful sprinkles"},
{"n":"Chocolate and Vanilla Donuts","c":"Donuts","p":5.5,"img":"1618411640018-972400a01458","s":"A pair of favourite glazes.","f":"Chocolate-glazed and vanilla-glazed donuts, served as a pair.","i":"Unbleached wheat flour, butter, milk, eggs, sugar, yeast, chocolate, vanilla, frying oil","a":["Wheat (gluten)","Milk","Eggs","Soy"],"d":["Vegetarian"],"r":4.7,"pop":70,"alt":"Brown and white glazed donuts on a plate"},
{"n":"Tiramisu Cup","c":"Desserts","p":7.5,"img":"1762796946606-820de9c90b20","s":"Coffee ladyfingers and mascarpone cream.","f":"Espresso-soaked ladyfingers layered with mascarpone cream and dusted with cocoa.","i":"Mascarpone, fresh cream, eggs, sugar, wheat ladyfingers, espresso, cocoa","a":["Wheat (gluten)","Milk","Eggs"],"d":["Vegetarian"],"r":4.9,"pop":90,"alt":"Tiramisu cups with ladyfingers"},
{"n":"Fudge Brownies","c":"Desserts","p":4.25,"img":"1606313564200-e75d5e30476c","s":"Dense, fudgy and poured with chocolate.","f":"Deeply chocolatey brownies with a soft centre and crackled top.","i":"Butter, dark chocolate, sugar, eggs, unbleached wheat flour, cocoa, salt","a":["Wheat (gluten)","Milk","Eggs","Soy"],"d":["Vegetarian"],"r":4.8,"pop":87,"alt":"Chocolate poured over stacked brownies"},
{"n":"Brownie Sundae","c":"Desserts","p":8.5,"img":"1780148686706-4af0349a6003","s":"Warm brownie, vanilla ice cream, strawberry.","f":"A warm brownie with vanilla ice cream, fresh strawberry and chocolate sauce.","i":"Brownie, fresh cream, milk, eggs, sugar, vanilla, strawberry, chocolate sauce","a":["Wheat (gluten)","Milk","Eggs","Soy"],"d":["Vegetarian"],"r":4.7,"pop":73,"alt":"Brownie with vanilla ice cream and strawberry"},
{"n":"Rustic Sourdough","c":"Bread","p":7.5,"img":"1767065888377-e5ffb4e39645","s":"Crackling crust and an open crumb.","f":"A naturally leavened loaf, fermented slowly for flavour.","i":"Unbleached wheat flour, water, natural starter, salt","a":["Wheat (gluten)"],"d":["Vegetarian","Vegan","Dairy-free"],"r":4.8,"pop":88,"alt":"Sourdough loaf on a wooden board"},
{"n":"Artisan Country Loaf","c":"Bread","p":6.5,"img":"1763297014734-e2ac58a6f3c0","s":"Hearty crust for soups and sandwiches.","f":"A hand-shaped country loaf with a deep golden crust.","i":"Unbleached wheat flour, water, yeast, salt","a":["Wheat (gluten)"],"d":["Vegetarian","Vegan","Dairy-free"],"r":4.6,"pop":65,"alt":"Loaves of artisan bread on a rack"},
{"n":"Sliced Bakery Loaf","c":"Bread","p":5.5,"img":"1559811814-e2c57b5e69df","s":"Soft slices, ready for the toaster.","f":"An everyday loaf, sliced for breakfast and lunchboxes.","i":"Unbleached wheat flour, water, milk, butter, yeast, sugar, salt","a":["Wheat (gluten)","Milk"],"d":["Vegetarian"],"r":4.5,"pop":61,"alt":"Sliced bread beside a bread knife"},
{"n":"Cappuccino","c":"Coffee","p":4.75,"img":"1720214931419-7cb11ee42c59","s":"Espresso, steamed milk and velvet foam.","f":"A balanced cup of espresso with equal parts steamed milk and foam.","i":"Espresso, fresh milk","a":["Milk"],"d":["Vegetarian","Gluten-free"],"r":4.9,"pop":95,"alt":"Cappuccino with latte art"},
{"n":"Caffè Latte","c":"Coffee","p":5,"img":"1760175445000-0e01e193d1cd","s":"Smooth, milky and mellow.","f":"Espresso with plenty of silky steamed milk and a thin layer of foam.","i":"Espresso, fresh milk","a":["Milk"],"d":["Vegetarian","Gluten-free"],"r":4.8,"pop":84,"alt":"Coffee with latte art on a saucer"},
{"n":"Flat White","c":"Coffee","p":4.95,"img":"1512568400610-62da28bc8a13","s":"Strong espresso under fine microfoam.","f":"A double shot with a smaller measure of velvety milk for a bolder flavour.","i":"Double espresso, fresh milk","a":["Milk"],"d":["Vegetarian","Gluten-free"],"r":4.7,"pop":71,"alt":"Coffee with a heart in the foam seen from above"},
{"n":"Iced Latte","c":"Cold Beverages","p":5.25,"img":"1461023058943-07fcbe16d735","s":"Chilled espresso and milk over ice.","f":"Freshly pulled espresso poured over cold milk and ice.","i":"Espresso, fresh milk, ice","a":["Milk"],"d":["Vegetarian","Gluten-free"],"r":4.8,"pop":82,"alt":"Glass of iced latte"},
{"n":"Cinnamon Iced Coffee","c":"Cold Beverages","p":4.95,"img":"1761673930163-8d3d6d73cd7a","s":"Cold coffee with a hint of cinnamon.","f":"Chilled coffee over ice with cinnamon and a touch of syrup. Served without milk.","i":"Coffee, water, ice, sugar syrup, cinnamon","a":[],"d":["Vegetarian","Vegan","Gluten-free","Dairy-free"],"r":4.5,"pop":60,"alt":"Iced coffee with cinnamon and ice cubes"},
{"n":"Fresh Lemonade","c":"Cold Beverages","p":4.25,"img":"1621263764928-df1444c5e859","s":"Zesty, cool and freshly mixed.","f":"Lemon juice, sugar and chilled water over ice.","i":"Lemon juice, water, sugar, ice","a":[],"d":["Vegetarian","Vegan","Gluten-free","Dairy-free"],"r":4.6,"pop":76,"alt":"Glass of lemonade"}];
const offers = [["Weekend Cake Special","20% off","Any whole cake from our cake menu at a weekend price.","Saturdays and Sundays only. One cake per order. Not combined with other offers.","2027-01-31"],["Buy 2 Get 1 Free Pastries","3 for 2","Pick any three pastries and the third is on us.","The lowest-priced pastry is free. Sharing boards are excluded. In store only.","2027-02-28"],["Coffee and Croissant Combo","Save $1.50","A cappuccino and a butter croissant for $7.00 instead of $8.50.","Daily until 11 am. One cappuccino and one croissant per combo.","2027-03-31"],["Birthday Cake Discount","15% off","Celebrate with a birthday cake for less.","Order at least 48 hours ahead. Valid during your birthday week with ID. One per guest per year.","2027-06-30"],["Family Dessert Box","$26, save $6","Two tiramisu cups and four fudge brownies in one box.","While stocks last. No substitutions. Contains wheat, milk, eggs and soy.","2027-02-14"]];
const url = (id,w,h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
const money = n => '$' + n.toFixed(2);
const setImg = (el,src,alt) => { el.removeAttribute('data-fallback'); el.alt = alt; el.src = src; };
// reusable image markup: two sizes, lazy loaded
const photo = (id,w,h,alt,sizes) => `<img loading="lazy" decoding="async" width="${w}" height="${h}" src="${url(id,w,h)}" srcset="${url(id,Math.round(w*.6),Math.round(h*.6))} ${Math.round(w*.6)}w, ${url(id,w,h)} ${w}w" sizes="${sizes}" alt="${alt}">`;

if($('#grid')){
$('#grid').innerHTML = products.map((p,i) => `
  <article class="card" data-i="${i}">
    <button class="photo bite" data-view="${i}" aria-label="View ${p.n}">${photo(p.img,700,525,p.alt,'(max-width:600px) 92vw, 300px')}<span class="tag">${p.c}</span></button>
    <div class="info"><h3>${p.n}</h3>
      <div class="rating"><span class="stars" style="--v:${p.r}" aria-hidden="true">★★★★★</span><span>${p.r} out of 5</span></div>
      <p>${p.s}</p><span class="price">${money(p.p)}</span>
      <div class="btns"><button class="btn glass small" data-view="${i}">View Details</button><button class="btn primary small" data-add="${i}" aria-label="Add ${p.n} to cart">Add to Cart</button></div></div>
  </article>`).join('');
const cards = $$('.card');

// category, search, price, diet and sorting
let cat = 'All';
function filter(){
  const q = $('#search').value.trim().toLowerCase(), diet = $('#diet').value, how = $('#sort').value;
  const [min,max] = $('#range').value.split('-').map(Number); let shown = 0;
  const rank = {low:(a,b)=>a.p-b.p, high:(a,b)=>b.p-a.p, pop:(a,b)=>b.pop-a.pop}[how];
  [...cards].sort((x,y) => rank ? rank(products[x.dataset.i],products[y.dataset.i]) : x.dataset.i-y.dataset.i).forEach(card => {
    const p = products[card.dataset.i];
    card.hidden = !((cat==='All'||p.c===cat) && p.n.toLowerCase().includes(q) && p.p>=min && p.p<=max && (!diet||p.d.includes(diet)));
    if(!card.hidden) shown++;
    $('#grid').append(card);
  });
  $('#empty').hidden = shown > 0;
  $('#found').textContent = `${shown} product${shown===1?'':'s'}`;
}
const pick = c => { cat = c; $$('.chip[data-cat]').forEach(x => x.setAttribute('aria-pressed', x.dataset.cat===c)); filter(); };
$$('.chip[data-cat]').forEach(b => b.onclick = () => pick(b.dataset.cat));
$('#search').oninput = filter;
['#range','#diet','#sort'].forEach(id => $(id).onchange = filter);
$('#reset').onclick = () => { $('#search').value = $('#diet').value = $('#sort').value = ''; $('#range').value = '0-999'; pick('All'); };
filter();
const wanted = new URLSearchParams(location.search).get('cat');
if($$('.chip[data-cat]').some(b => b.dataset.cat === wanted)) pick(wanted);

// 3D tilt
if(!calm && matchMedia('(hover:hover)').matches) $$('.card').forEach(c => {
  c.onpointermove = e => { const r = c.getBoundingClientRect();
    c.style.setProperty('--ry', ((e.clientX-r.left)/r.width-.5)*7+'deg');
    c.style.setProperty('--rx', (.5-(e.clientY-r.top)/r.height)*7+'deg'); };
  c.onpointerleave = () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); };
});
}

// merchandise
if($('#mgrid')){
const merch = [{"n":"Bakerz Bite Coffee Mug","p":14,"img":"1643946404043-178456b0e3f8","alt":"White coffee mug on a table","s":"A classic ceramic mug for your morning cup.","f":"A sturdy ceramic mug with a comfortable handle, made for slow mornings with coffee, tea or cocoa."},
{"n":"Branded Shopping Bag","p":9,"img":"1544816155-12df9643f363","alt":"Beige cloth shopping bag","s":"A reusable bag for your bakery run.","f":"A roomy reusable cloth bag for bread, boxes and everyday errands."},
{"n":"Premium Drinking Glass","p":12,"img":"1614887065001-06c958a7cddd","alt":"Clear drinking glass on a white table","s":"Clear and simple, for cold drinks.","f":"A clear glass with a clean shape that suits iced coffee, lemonade or water."},
{"n":"Bakery Serving Tray","p":28,"img":"1524084848619-1161d3c8501a","alt":"Wooden serving tray holding a white mug","s":"Warm wood for breakfast and tea time.","f":"A wooden tray for serving pastries and drinks at home. The mug shown is sold separately."},
{"n":"Reusable Coffee Cup","p":16,"img":"1576788903709-5c3eda911324","alt":"Coffee cup with a lid on a table","s":"Your coffee to go, cup after cup.","f":"A lidded cup to bring back for your daily takeaway coffee."},
{"n":"Bakerz Bite Gift Box","p":35,"img":"1549465220-1a8b9238cd48","alt":"Wrapped gift box","s":"A wrapped box ready for giving.","f":"A wrapped gift box for cookies, macarons or merchandise. Tell us the occasion and we can help choose what goes inside."}];
$('#mgrid').innerHTML = merch.map((m,i) => `<article class="mcard"><div class="spin">${photo(m.img,700,700,m.alt,'(max-width:600px) 84vw, 340px')}<span class="seal">Bakerz Bite</span></div>
  <h3>${m.n}</h3><p>${m.s}</p><div class="row"><span class="price">${money(m.p)}</span><button class="btn lilac small" data-merch="${i}">View Details</button></div></article>`).join('');
let item;
$$('[data-merch]').forEach(b => b.onclick = () => { item = merch[b.dataset.merch];
  setImg($('#mImg'), url(item.img,900,900), item.alt); $('#mTitle').textContent = item.n; $('#mText').textContent = item.f; $('#mPrice').textContent = money(item.p); $('#merch').showModal(); });
$('#mAsk').onclick = () => { $('#merch').close(); location.href = 'contact.html?ask=' + merch.indexOf(item); };
}

// gallery and lightbox
const shotOrder = s => { const i = ['1569864358642','1768260732302','1613747526070','1790123787071','1758797957671','1486427944299','1541167760496','1694632288834'].findIndex(id => s[1].startsWith(id)); return i < 0 ? 99 : i; };
if($('#masonry')){
const shots = [["Chocolate cake","1768260732302-12822bd6427b",700,900,"Slice of chocolate cake with cream and cherry"],["Bakery interior","1790123787071-de1d318a36a7",700,520,"Bakery interior with white brick walls and wooden display cases"],["Strawberry cake","1622622008494-60c9e6b41996",700,780,"Strawberry cake on a white plate"],["Fresh pastries","1767379755386-1b213fb63c07",700,600,"Fresh pastries and croissants on display"],["Freshly baked bread","1590301157172-7ba48dd1c2b2",700,920,"Bread on a wooden table"],["Cookies","1782852230919-3471990d385d",700,620,"Freshly baked chocolate chip cookies"],["Cupcakes","1486427944299-d1955d23e34d",700,880,"Teal frosted cupcakes with sprinkles"],["Coffee","1541167760496-1628856ab772",700,580,"Barista making latte art"],["Beverages","1523677011781-c91d1bbe2f9e",700,840,"Sliced lemon beside two drinking glasses"],["Chocolate cake","1606983340126-99ab4feaa64a",700,640,"Chocolate birthday cake with frosting roses"],["Macarons", "1569864358642-9d1684040f43", 700, 900, "French macarons in different colours"],["Strawberries", "1613747526070-31ccc300ec07", 700, 640, "Person holding a bowl of strawberries"],["Croissants", "1758797957671-20943209f1f5", 700, 860, "Freshly baked croissants in a bakery case"],["Cake slice", "1779103281115-517d7e572855", 700, 760, "Slice of cake with a lit candle and raspberries"],["Cinnamon rolls", "1694632288834-17d86b340745", 700, 600, "Pan of cinnamon rolls covered in icing"],["Gift box", "1764385827352-78c20131fd47", 700, 700, "Gift box with ribbon, card and confetti"]];
shots.sort((a,b) => (shotOrder(a) - shotOrder(b)));
$('#masonry').innerHTML = shots.map(([c,id,w,h,alt],i) => `<button class="shot" data-shot="${i}" aria-label="Enlarge: ${alt}">${photo(id,w,h,alt,'(max-width:600px) 92vw, 380px')}<span>${c}</span></button>`).join('');
let at = 0;
function show(i){ at = (i+shots.length)%shots.length; const [c,id,,,alt] = shots[at];
  setImg($('#lImg'), `https://images.unsplash.com/photo-${id}?auto=format&w=1600&q=85`, alt); $('#lCap').textContent = c; }
$$('[data-shot]').forEach(b => b.onclick = () => { show(+b.dataset.shot); $('#lightbox').showModal(); });
$('#prev').onclick = () => show(at-1); $('#next').onclick = () => show(at+1);
$('#lightbox').onkeydown = e => { if(e.key==='ArrowLeft') show(at-1); if(e.key==='ArrowRight') show(at+1); };
}

// offers
if($('#ogrid')){
const day = iso => new Date(iso+'T23:59:59');
$('#ogrid').innerHTML = offers.map(([t,deal,d,c,x]) => {
  const over = day(x) < new Date();
  const until = (over ? 'Expired ' : 'Valid until ') + day(x).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
  return `<article class="flip"><div class="flip-in">
    <div class="face front"><span class="deal">${deal}</span><h3>${t}</h3><p>${d}</p><span class="until">${until}</span><button class="btn primary small" data-flip>View conditions</button></div>
    <div class="face back" inert><h3>${t}</h3><span class="deal">${deal}</span><p>${c}</p><span class="until">${until}</span><button class="btn lilac small" data-flip>Back to offer</button></div>
  </div></article>`;
}).join('');
$$('[data-flip]').forEach(b => b.onclick = () => {
  const card = b.closest('.flip'), on = card.classList.toggle('on');
  card.querySelector('.front').inert = on; card.querySelector('.back').inert = !on;
  card.querySelector(on ? '.back button' : '.front button').focus({preventScroll:true});
});
}

// about us: reveal on scroll (content stays visible without JS or with reduced motion)
if(!calm && 'IntersectionObserver' in window){
  const io = new IntersectionObserver(es => es.filter(x => x.isIntersecting).forEach((x,i) => {
    x.target.style.transitionDelay = i*110+'ms'; x.target.classList.add('seen'); io.unobserve(x.target); }), {threshold:.12});
  $$('.reveal').forEach(el => { el.classList.add('reveal'); io.observe(el); });
} else $$('.reveal').forEach(el => el.classList.add('seen'));

// customer feedback
if($('#fbForm')){
let reviews = [];
try { const r = JSON.parse(localStorage.getItem('bb-feedback')); if(Array.isArray(r)) reviews = r.filter(x => x && x.name && x.text && x.rating >= 1 && x.rating <= 5); } catch {}
const make = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if(cls) e.className = cls; return e; };
function drawReviews(fresh){
  $('#fbEmpty').hidden = reviews.length > 0;
  $('#reviews').replaceChildren(...reviews.map((r,i) => {
    const li = make('li','', fresh && !i ? 'new' : ''), top = make('div','','top'), meta = make('small','');
    const stars = make('span','★'.repeat(r.rating)+'☆'.repeat(5-r.rating),'s'); stars.setAttribute('role','img'); stars.setAttribute('aria-label',r.rating+' out of 5 stars');
    const del = make('button','Remove'); del.type = 'button'; del.setAttribute('aria-label','Remove feedback from '+r.name);
    del.onclick = () => { reviews.splice(i,1); saveReviews(); drawReviews(); $('#fbDone').textContent = ''; };
    top.append(make('strong',r.name), stars); meta.append(make('span',r.date), del);
    li.append(top, make('p',r.text), meta); return li;
  }));
}
const saveReviews = () => { try { localStorage.setItem('bb-feedback', JSON.stringify(reviews)); return true; } catch { return false; } };
const rating = () => +($('input[name=rating]:checked')?.value || 0);
const checks = [
  ['#fbName','#eName', () => $('#fbName').value.trim().length < 2 ? 'Please enter your name (at least 2 characters).' : ''],
  ['#fbEmail','#eEmail', () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('#fbEmail').value.trim()) ? '' : 'Please enter a valid email, such as name@example.com.'],
  ['#star1','#eRating', () => rating() ? '' : 'Please choose a star rating.'],
  ['#fbText','#eText', () => $('#fbText').value.trim().length < 10 ? 'Please write at least 10 characters.' : '']];
const check = ([field,err,test]) => { const msg = test(); $(err).textContent = msg; $(field).setAttribute('aria-invalid', !!msg); return !msg; };
checks.forEach(c => { const els = c[0]==='#star1' ? $$('input[name=rating]') : [$(c[0])];
  els.forEach(el => el.addEventListener(el.type==='radio' ? 'change' : 'input', () => { if($(c[1]).textContent) check(c); })); });
$('#fbText').addEventListener('input', () => $('#fbCount').textContent = `${$('#fbText').value.length} / 500`);
$('#fbForm').addEventListener('input', () => $('#fbDone').textContent = '');
$('#fbForm').onsubmit = e => {
  e.preventDefault();
  const bad = checks.filter(c => !check(c));
  if(bad.length){ $('#fbDone').textContent = ''; $(bad[0][0]).focus(); return; }
  const name = $('#fbName').value.trim();
  reviews.unshift({name, rating:rating(), text:$('#fbText').value.trim(), date:new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})});
  const kept = saveReviews(); drawReviews(true); e.target.reset(); $('#fbCount').textContent = '0 / 500';
  checks.forEach(([f]) => $(f).removeAttribute('aria-invalid'));
  $('#fbDone').textContent = `Thank you, ${name}! Your feedback now appears in the list.` + (kept ? '' : ' This browser could not save it, so it will disappear on reload.');
};
drawReviews();
}

// faq accordion: one answer open at a time
$$('.qa button').forEach(b => b.onclick = () => {
  const open = b.getAttribute('aria-expanded') !== 'true';
  $$('.qa').forEach(q => { q.classList.remove('open'); q.querySelector('button').setAttribute('aria-expanded','false'); });
  b.closest('.qa').classList.toggle('open', open); b.setAttribute('aria-expanded', open);
});

// show the business details that have been filled in
(function(){
  const link = (href,text) => { const a = document.createElement('a'); a.href = href; a.textContent = text; return a; };
  const rows = [['Address',BUSINESS.address],['Opening hours',BUSINESS.hours],
    ['Phone',BUSINESS.phone, 'tel:'+BUSINESS.phone.replace(/[^+\d]/g,'')],['Email',BUSINESS.email,'mailto:'+BUSINESS.email]].filter(r => r[1]);
  rows.forEach(([label,value,href]) => {
    const info = $('#vInfo');
    const box = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = label; dd.append(href ? link(href,value) : value); box.append(dt,dd); if(info) info.append(box);
    const head = document.createElement('span'); head.textContent = label; $('#fContact').append(head, href ? link(href,value) : value);
  });
  if(BUSINESS.delivery && $('#a4')) $('#a4 p').textContent = BUSINESS.delivery;
  if(BUSINESS.hours && $('#a5')) $('#a5 p').textContent = BUSINESS.hours;
  const icons = {instagram:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/>',
    facebook:'<path d="M7 11v9H4v-9zM7 11l5-8c3 0 2 4 1.5 6H20l-2 11H7"/>', youtube:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
    whatsapp:'<path d="M4 20l1.5-4.5A8 8 0 1112 20a8 8 0 01-3.5-.8z"/>'};
  Object.keys(icons).filter(k => /^https:\/\//.test(BUSINESS[k])).forEach(k => {
    const li = document.createElement('li'), a = link(BUSINESS[k],''); a.setAttribute('aria-label',k); a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[k]}</svg>`; li.append(a); $('#social').append(li); $('#social').hidden = false;
  });
})();

// basket
let basket = {};
try { basket = JSON.parse(localStorage.getItem('bb-cart2')) || {}; } catch {}
const entries = () => Object.entries(basket).filter(([i,q]) => products[i] && q > 0);
const total = () => entries().reduce((s,[i,q]) => s + products[i].p*q, 0);
function draw(){
  $$('.count').forEach(e => e.textContent = entries().reduce((s,[,q]) => s+q, 0));
  $('#lines').innerHTML = entries().length ? entries().map(([i,q]) => `<div class="line"><span>${products[i].n}</span><button class="qty" data-q="${i},-1" aria-label="One less ${products[i].n}">−</button><b>${q}</b><button class="qty" data-q="${i},1" aria-label="One more ${products[i].n}">+</button><span>${money(products[i].p*q)}</span></div>`).join('') + `<div class="line"><span>Estimated total</span><span class="price">${money(total())}</span></div>` : '<p>Your cart is empty. Add something sweet from the menu.</p>';
  try { localStorage.setItem('bb-cart2', JSON.stringify(basket)); } catch {}
}
const change = (i,by) => { basket[i] = Math.max(0,(basket[i]||0)+by); draw(); };

let current = 0;
document.addEventListener('click', e => {
  const t = e.target.closest('button, a'); if(!t) { if(e.target.tagName==='DIALOG') e.target.close(); return; }
  if(t.dataset.add !== undefined){ change(t.dataset.add,1); toast(`${products[t.dataset.add].n} added to your cart`); t.textContent='Added ✓'; setTimeout(() => t.textContent='Add to Cart', 1200); }
  if(t.dataset.view !== undefined){ current = t.dataset.view; const p = products[current];
    setImg($('#dImg'), url(p.img,900,900), p.alt); $('#dTitle').textContent = p.n; $('#dText').textContent = p.f; $('#dCat').textContent = p.c;
    $('#dIng').textContent = p.i; $('#dAll').textContent = p.a.length ? 'Contains: '+p.a.join(', ') : 'None in the listed recipe'; $('#dDiet').textContent = p.d.join(', '); $('#dPrice').textContent = money(p.p); $('#detail').showModal(); }
  if(t.dataset.basket !== undefined) $('#basket').showModal();
  if(t.dataset.close !== undefined) t.closest('dialog').close();
  if(t.dataset.q){ const [i,by] = t.dataset.q.split(','); change(i,+by); }
});
if($('#dAdd')) $('#dAdd').onclick = () => { change(current,1); $('#detail').close(); toast(`${products[current].n} added to your cart`); };
$('#checkout').onclick = () => { $('#basket').close(); location.href = 'contact.html?type=cart'; };

// order form
$('#year').textContent = new Date().getFullYear();
if($('#order')){
const now = new Date(); $('#date').min = new Date(now - now.getTimezoneOffset()*6e4).toISOString().slice(0,10);
$('#type').onchange = $('#type').oninput = () => $('#type').setCustomValidity('');
$('#order').onsubmit = e => {
  e.preventDefault();
  if($('#type').value === 'Cart items only' && !entries().length){
    $('#type').setCustomValidity('Your cart is empty. Add an item from the menu or choose another request.'); $('#type').reportValidity(); return;
  }
  const items = entries().map(([i,q]) => `  ${q} × ${products[i].n}`).join('\n');
  $('#summary').textContent = `Name: ${$('#name').value}\nPhone: ${$('#phone').value}\nCollection: ${$('#date').value}\nRequest: ${$('#type').value}\nDetails: ${$('#msg').value || 'none'}` + (items ? `\nCart:\n${items}\nEstimated total: ${money(total())}` : '');
  $('#copy').textContent = 'Copy summary';
  if(BUSINESS.email){ $('#mail').href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent('Bakerz Bite order request')}&body=${encodeURIComponent($('#summary').textContent)}`; $('#mail').hidden = false; }
  $('#review').showModal();
};
$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('#summary').textContent); $('#copy').textContent = 'Copied ✓'; }
  catch { $('#copy').textContent = 'Select the text to copy'; }
};

// details passed from the cart or a merchandise item
const params = new URLSearchParams(location.search);
if(params.get('type') === 'cart') $('#type').value = 'Cart items only';
const asked = {0:'Bakerz Bite Coffee Mug',1:'Branded Shopping Bag',2:'Premium Drinking Glass',3:'Bakery Serving Tray',4:'Reusable Coffee Cup',5:'Bakerz Bite Gift Box'}[params.get('ask')];
if(asked){ $('#type').value = 'General question'; $('#msg').value = `I'd like to know about the ${asked}.`; }
}

// mobile menu
const nav = $('#nav'), mb = $('#menuBtn');
const setMenu = open => { nav.classList.toggle('open',open); mb.setAttribute('aria-expanded',open); };
mb.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);
addEventListener('keydown', e => { if(e.key==='Escape' && nav.classList.contains('open')){ setMenu(false); mb.focus(); } });

// header shade on scroll, and the floating cart button
const hero = $('#home');
function onScroll(){
  $('header').classList.toggle('scrolled', scrollY > 30);
  if(!hero) $('.fab').classList.toggle('show', scrollY > 300);
}
addEventListener('scroll', onScroll, {passive:true}); onScroll();
if(hero) new IntersectionObserver(([x]) => $('.fab').classList.toggle('show', !x.isIntersecting), {threshold:.15}).observe(hero);
document.addEventListener('click', e => { if(!e.target.closest('header')) setMenu(false); });

// visitor counter (Abacus counting service): one count per browser tab session, on the live site only
const COUNTER = 'bakerzbite-website/visits'; // change the first part to your domain, e.g. 'yourdomain.com/visits'
(async () => {
  let counted = false; try { counted = !!sessionStorage.getItem('bb-counted'); } catch {}
  const live = /^https?:$/.test(location.protocol) && !['localhost','127.0.0.1'].includes(location.hostname);
  const action = live && !counted ? 'hit' : 'get';
  try {
    const res = await fetch(`https://abacus.jasoncameron.dev/${action}/${COUNTER}`, {cache:'no-store'});
    if(res.status === 404 && action === 'get'){ $('#visits').textContent = '0'; return; }
    if(!res.ok) throw new Error(res.status);
    const {value} = await res.json();
    if(!Number.isFinite(value)) throw new Error('bad response');
    $('#visits').textContent = value.toLocaleString('en-US');
    if(action === 'hit') try { sessionStorage.setItem('bb-counted','1'); } catch {}
  } catch { $('#visits').textContent = '—'; $('.counter').title = 'Visitor count is unavailable right now'; }
})();

// live ticker: date, local time and location
const all = (sel,text) => $$(sel).forEach(e => e.textContent = text);
function clock(){
  const d = new Date();
  all('.t-date', d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}));
  all('.t-time', d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',second:'2-digit',timeZoneName:'short'}));
}
clock(); setInterval(clock,1000);
const fit = () => $('.ticker').style.setProperty('--box', $('.track-box').clientWidth+'px');
function locate(){
  const btn = $('#locate');
  const fail = msg => { all('.t-loc', msg); btn.textContent = 'Try again'; btn.hidden = false; fit(); };
  if(!navigator.geolocation) return fail("Location isn't available here, but you're always welcome at Bakerz Bite!");
  all('.t-loc','Finding your location…');
  navigator.geolocation.getCurrentPosition(({coords:c}) => {
    all('.t-loc', `Your location: ${Math.abs(c.latitude).toFixed(2)}° ${c.latitude<0?'S':'N'}, ${Math.abs(c.longitude).toFixed(2)}° ${c.longitude<0?'W':'E'}`);
    btn.hidden = true; fit();
  }, err => fail(err.code === 1 ? "Location is off, and that's fine. Smiles are served wherever you are!" : "We couldn't find your location just now. Please try again."), {timeout:10000, maximumAge:600000});
}
$('#locate').onclick = locate;
$('#pause').onclick = e => { const on = $('.ticker').classList.toggle('paused'); e.target.textContent = on ? 'Play' : 'Pause'; e.target.setAttribute('aria-pressed',on); };
addEventListener('resize', fit); fit();
navigator.permissions?.query({name:'geolocation'}).then(r => { if(r.state === 'granted') locate(); }).catch(() => {});

draw();

/* ===== animations ===== */
(function(){
  const bar = document.getElementById('bbProgress');
  const progress = () => { const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`; };
  addEventListener('scroll', progress, {passive:true}); addEventListener('resize', progress); progress();

  if(matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const ease = 'cubic-bezier(.2,.7,.2,1)';
  const from = (el, frame, delay = 0, time = 700) => el.animate([frame, {opacity:1, translate:'0 0', scale:'1'}], {duration:time, delay, easing:ease, fill:'backwards'});

  /* sections reveal as you scroll */
  const waiting = new Map();
  const io = new IntersectionObserver(list => list.filter(x => x.isIntersecting).forEach((x, i) => {
    const a = waiting.get(x.target); io.unobserve(x.target); waiting.delete(x.target);
    a.effect.updateTiming({delay: Math.min(i, 6) * 90}); a.play();
    if(x.target.matches('.head')) x.target.querySelector('h2')?.animate([{scale:'0 1'}, {scale:'1 1'}], {duration:800, delay:250, easing:ease, fill:'backwards', pseudoElement:'::after'});
  }), {threshold:.08});
  const groups = [
    ['.head:not(.reveal), .tools:not(.tabs), .filters, .status', '0 30px', '1'],
    ['.promise, .card, .flip', '0 46px', '.95'],
    ['.shot', '0 30px', '.88'],
    ['#feedback .fbox:first-child, #visit .split>div', '-46px 0', '1'],
    ['#feedback .fbox:last-child, #order', '46px 0', '1'],
    ['.qa, .fgrid>*', '0 26px', '1']
  ];
  groups.forEach(([sel, translate, scale]) => document.querySelectorAll(sel).forEach(el => {
    const a = el.animate([{opacity:0, translate, scale}, {opacity:1, translate:'0 0', scale:'1'}], {duration:750, easing:ease, fill:'both'});
    a.pause(); a.onfinish = () => a.cancel();   /* hand the element back to its normal styles (hover, tilt) */
    waiting.set(el, a); io.observe(el);
  }));
  addEventListener('beforeprint', () => waiting.forEach(a => a.cancel()));

  /* hero entrance, once the loader has gone */
  addEventListener('bb:ready', () => {
    from(document.querySelector('header'), {opacity:0, translate:'0 -40px'}, 100);
  }, {once:true});

  /* menu cards animate again after filtering or sorting */
  const replay = () => [...document.querySelectorAll('.card:not([hidden])')].filter(c => !waiting.has(c))
    .forEach((c, i) => from(c, {opacity:0, translate:'0 24px', scale:'.94'}, Math.min(i, 8) * 55, 500));
  document.querySelectorAll('.chip[data-cat], #reset').forEach(b => b.addEventListener('click', replay));
  ['range','diet','sort'].forEach(id => document.getElementById(id)?.addEventListener('change', replay));

  /* cart number bounces when it changes */
  document.querySelectorAll('.count').forEach(el => new MutationObserver(() =>
    el.animate([{scale:'1'}, {scale:'1.8'}, {scale:'1'}], {duration:450, easing:ease})
  ).observe(el, {childList:true}));
})();
