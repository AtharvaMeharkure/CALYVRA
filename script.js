const CFG = Object.assign(
  {
    brandName: 'CALYVRA',
    currencySymbol: '₹',
    orderWebhookUrl: '',
    supportEmail: 'care@calyvra.in',
    freeShippingAbove: 999,
    shippingFee: 79,
  },
  window.CALYVRA_CONFIG || {}
);

const PRODUCTS = [
  {
    n: ['Gilded', 'Queen'],
    f: 'Queen of Hearts',
    l: 'She enters, the room adjusts.',
    d: 'Deep red florals over warm amber.',
    t: ['Bergamot', 'Pink pepper', 'Plum'],
    h: ['Rose', 'Jasmine', 'Iris'],
    b: ['Amber', 'Vanilla', 'Musk'],
    img: 'images/gilded-queen.webp',
    photo: 'images/gilded-queen.webp',
  },
  {
    n: ['Royal', 'Aura'],
    f: 'King of Spades',
    l: 'Wear the crown quietly.',
    d: 'Golden woods with a royal amber trail.',
    t: ['Saffron', 'Cardamom', 'Apple'],
    h: ['Leather', 'Cedar', 'Rose'],
    b: ['Oud', 'Patchouli', 'Amber'],
    img: 'images/royal-aura.webp',
    photo: 'images/royal-aura.webp',
  },
  {
    n: ['Velvet', 'Joker'],
    f: 'The Joker',
    l: 'Never the same twice.',
    d: 'Green freshness that turns unexpectedly smoky.',
    t: ['Lime', 'Ginger', 'Mint'],
    h: ['Tobacco', 'Geranium', 'Fig'],
    b: ['Vetiver', 'Benzoin', 'Smoke'],
    img: 'images/velvet-joker.webp',
    photo: 'images/velvet-joker.webp',
  },
  {
    n: ['Aqua', 'Mystique'],
    f: 'Ace of Spades',
    l: 'Deep water, deeper secrets.',
    d: 'Cool aquatic air over driftwood.',
    t: ['Sea salt', 'Bergamot', 'Juniper'],
    h: ['Lily', 'Lavender', 'Sage'],
    b: ['Driftwood', 'Ambergris', 'Musk'],
    img: 'images/aqua-mystique.webp',
    photo: 'images/aqua-mystique.webp',
  },
];

const SIZES = [
  [10, 299],
  [20, 499],
  [60, 1199],
];

const STORAGE_KEY = 'calyvra-bag';
const ORDERS_KEY = 'calyvra-orders';

const $ = (selector) => document.querySelector(selector);
const fullName = (product) => product.n.join(' ').trim();
const formatINR = (amount) => CFG.currencySymbol + amount.toLocaleString('en-IN');
const bottleImg = (product) =>
  `<img class="bottle" src="${product.img}" alt="${fullName(product)}">`;
const mod = (n) => ((n % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length;
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (ch) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])
  );

const slots = ['#s0', '#s1', '#s2'].map($);
const traveller = $('#traveller');
const roll = $('#roll');
const home = $('#home');
const cartDialog = $('#cart');
const infoModal = $('#info-modal');
const toastEl = $('#toast');

let cur = 0;
let size = 1;
let dock;
let u = 0;
let target = 0;
let sy = scrollY;
let rolled = 0;
let last = 0;
let drag = null;
let moved = false;
let snapTimer;
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

function renderSizes() {
  $('#sizes').innerHTML = SIZES.map(
    ([ml, price], i) =>
      `<button data-size="${i}" class="${i === size ? 'solid' : ''} transition-colors" aria-pressed="${i === size}">${ml} ml<br>${formatINR(price)}</button>`
  ).join('');
}

roll.innerHTML = PRODUCTS.map(
  (p, i) =>
    `<button class="item" data-i="${i}" aria-label="Select ${fullName(p)}">${bottleImg(p)}</button>`
).join('');
const items = [...roll.children];

function renderProduct() {
  const p = PRODUCTS[cur];
  traveller.innerHTML = bottleImg(p);
  $('#photo').src = p.photo;
  $('#photo').alt = `${fullName(p)} styled product photo`;
  $('#name h2').textContent = fullName(p);
  $('#name p').textContent = p.f;
  $('.big').innerHTML = `${p.n[0]}<i>${p.n[1]}</i>`;
  $('#line').textContent = p.l;
  $('#desc').textContent = p.d;
  ['t', 'h', 'b'].forEach((k, i) => {
    $('#n' + i).innerHTML = p[k].join('<br>');
  });
  $('#cards').innerHTML = PRODUCTS.map(
    (q, i) => `
    <div class="card${i === cur ? ' yours' : ''} transition-colors">
      <div class="hold">
        ${i === cur ? '<div id="dock"></div>' : `<img class="photo" src="${q.photo}" alt="${fullName(q)}">`}
      </div>
      <h3>${fullName(q)}</h3>
      <p class="prices">${SIZES.map(([ml, r]) => `<span>${ml} ml <b>${formatINR(r)}</b></span>`).join('')}</p>
      <button data-pick="${i}">${i === cur ? 'Selected' : 'Choose ' + fullName(q)}</button>
    </div>`
  ).join('');
  dock = $('#dock');
}

function getSlotBox(el) {
  const r = el.getBoundingClientRect();
  const s = el.closest('section').getBoundingClientRect();
  return {
    x: r.left,
    y: r.top - s.top,
    w: r.width,
    h: r.height,
    top: s.top + scrollY,
  };
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const ease = (rate) => (prefersReducedMotion ? 1 : 1 - Math.exp(-rate * dt));
  u += (target - u) * ease(7);
  sy += (scrollY - sy) * ease(12);
  if (Math.abs(scrollY - sy) < 0.5) sy = scrollY;

  const boxes = [...slots, dock].map(getSlotBox);
  const atTop = sy < 2;
  const a0 = boxes[0];
  const gap = Math.min(innerWidth * 0.27, 360);

  items.forEach((el, i) => {
    const d = mod(i - u + 2) - 2;
    const ad = Math.abs(d);
    const opacity = !atTop && i === cur ? 0 : Math.max(0, Math.min(1, (2 - ad) * 2));
    el.style.cssText = `left:${a0.x}px;top:${a0.y}px;width:${a0.w}px;height:${a0.h}px;transform:translate(${d * gap}px,${-d * innerHeight * 0.09}px) scale(${1 - Math.min(ad, 2) * 0.24}) rotate(${d * 6}deg);opacity:${opacity};z-index:${ad < 0.5 ? 3 : 2}`;
  });

  $('#ring').style.transform = `rotate(${u * 90}deg)`;

  let i = 0;
  while (i < 2 && sy >= boxes[i + 1].top) i++;
  const a = boxes[i];
  const b = boxes[i + 1];
  const t = Math.max(0, Math.min(1, (sy - a.top) / (b.top - a.top)));
  const lerp = (prop) => a[prop] + (b[prop] - a[prop]) * t;
  const y = sy >= boxes[3].top ? boxes[3].top + boxes[3].y : scrollY + lerp('y');
  traveller.style.cssText = `opacity:${atTop ? 0 : 1};width:${lerp('w')}px;height:${lerp('h')}px;transform:translate(${lerp('x')}px,${y}px) rotate(${Math.sin(t * Math.PI) * (i % 2 ? -14 : 14)}deg)`;

  requestAnimationFrame(frame);
}

function aim(v) {
  target = v;
  const next = mod(Math.round(v));
  if (next !== cur) {
    cur = next;
    renderProduct();
  }
}

const go = (delta) => aim(Math.round(target) + delta);
const near = (index) => go(mod(index - Math.round(target) + 2) - 2);

document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.go) go(+b.dataset.go);
  if (b.dataset.i && !moved) near(+b.dataset.i);
  if (b.id === 'view') $('#product').scrollIntoView();
  if (b.classList.contains('add')) {
    addToCart(cur, size, 1);
    showToast(`Added ${fullName(PRODUCTS[cur])} (${SIZES[size][0]} ml) to bag`);
    openCart('bag');
  }
  if (b.dataset.size) {
    size = +b.dataset.size;
    renderSizes();
  }
  if (b.dataset.pick && +b.dataset.pick !== cur) {
    near(+b.dataset.pick);
    $('#product').scrollIntoView();
  }
  if (b.dataset.policy) {
    openPolicy(b.dataset.policy);
  }
});

addEventListener('keydown', (e) => {
  if (scrollY < 200 && !cartDialog.open && !(infoModal && infoModal.open)) {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  }
});

home.addEventListener(
  'wheel',
  (e) => {
    if (scrollY > 5 || e.ctrlKey) return;
    const side = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    let d = ((side ? e.deltaX : e.deltaY) * (e.deltaMode ? 32 : 1)) / 320;
    if (!side) {
      const n = Math.max(0, Math.min(3, rolled + d));
      d = n - rolled;
      rolled = n;
      if (!d) return;
    }
    e.preventDefault();
    aim(target + d);
    clearTimeout(snapTimer);
    snapTimer = setTimeout(() => go(0), 160);
  },
  { passive: false }
);

home.addEventListener('pointerdown', (e) => {
  drag = { x: e.clientX, t: target, px: e.clientX, v: 0 };
  moved = false;
});

addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 6) moved = true;
  drag.v = e.clientX - drag.px;
  drag.px = e.clientX;
  if (moved) aim(drag.t - dx / 240);
});

const endDrag = () => {
  if (drag && moved) {
    aim(Math.round(target - Math.max(-1.5, Math.min(1.5, drag.v / 30))));
  }
  drag = null;
};

addEventListener('pointerup', endDrag);
addEventListener('pointercancel', endDrag);

const positionStand = () => {
  const s = Math.max(innerWidth / 1344, innerHeight / 756);
  const el = $('#s0');
  el.style.top = `${innerHeight / 2 + 756 * 0.265 * s - el.offsetHeight}px`;
};

addEventListener('resize', positionStand);
positionStand();

/* Shopping Bag & Order Flow */
let cart = [];
let orders = [];
let view = 'bag';
let lastOrder = null;

try {
  cart = (JSON.parse(localStorage.getItem(STORAGE_KEY)) || []).filter(
    (x) => PRODUCTS[x.p] && SIZES[x.s] && x.q > 0
  );
  orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
} catch {
  cart = [];
  orders = [];
}

const cartSubtotal = () => cart.reduce((t, x) => t + SIZES[x.s][1] * x.q, 0);
const calcShipping = (subtotal) =>
  subtotal === 0 || subtotal >= CFG.freeShippingAbove ? 0 : CFG.shippingFee;

function generateOrderId() {
  const now = new Date();
  const ymd =
    now.getFullYear().toString() +
    String(now.getMonth() + 1).padStart(2, '0') +
    String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `CAL-${ymd}-${rand}`;
}

function buildOrderMessage(order) {
  const lines = order.items.map(
    (item) => `• ${item.name} (${item.ml} ml) × ${item.qty} = ${formatINR(item.lineTotal)}`
  );
  return [
    `*${CFG.brandName} Order ${order.id}*`,
    ...lines,
    `Subtotal: ${formatINR(order.subtotal)}`,
    `Shipping: ${order.shipping === 0 ? 'FREE' : formatINR(order.shipping)}`,
    `*Total: ${formatINR(order.total)}*`,
    `Payment: ${order.payment}`,
    '',
    `Name: ${order.customer.name}`,
    `Mobile: ${order.customer.phone}`,
    order.customer.email ? `Email: ${order.customer.email}` : null,
    `Address: ${order.customer.address}, ${order.customer.city} - ${order.customer.pin}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function saveOrders() {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders.slice(0, 10)));
  } catch {
    // ignore storage errors
  }
}

async function submitWebhook(order) {
  if (!CFG.orderWebhookUrl) return;
  try {
    await fetch(CFG.orderWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(order),
    });
  } catch {
    // Non-blocking: order is still confirmed locally and ready for WhatsApp/copy
  }
}

function drawCart() {
  const count = cart.reduce((t, x) => t + x.q, 0);
  $('#bag').textContent = `Bag (${count})`;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // ignore storage quota errors
  }

  const subtotal = cartSubtotal();
  const shipping = calcShipping(subtotal);
  const grandTotal = subtotal + shipping;

  const head = (title) =>
    `<div class="top"><h2 class="text-2xl font-serif">${title}</h2><button data-act="close">Close</button></div>`;

  const summaryHtml = `
    <div class="mt-4 pt-3 border-t border-[#c9a04e44] space-y-1 text-sm">
      <div class="flex justify-between"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
      <div class="flex justify-between"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : formatINR(shipping)}</span></div>
      <div class="sum text-base"><span>Total</span><span>${formatINR(grandTotal)}</span></div>
    </div>`;

  if (view === 'send' && lastOrder) {
    cartDialog.innerHTML =
      head('Order Confirmed') +
      `<div class="p-3 rounded-lg border border-gold/50 bg-[#1a1112] text-sm space-y-1">
         <p class="text-ox font-bold">Order ID: ${escapeHtml(lastOrder.id)}</p>
         <p>Thank you, ${escapeHtml(lastOrder.customer.name)}. Your order has been placed.</p>
       </div>
       <div class="mt-3 text-sm space-y-1">
         ${lastOrder.items
           .map(
             (item) =>
               `<div class="flex justify-between"><span>${escapeHtml(item.name)} (${item.ml} ml × ${item.qty})</span><span>${formatINR(item.lineTotal)}</span></div>`
           )
           .join('')}
         <div class="flex justify-between pt-2 border-t border-[#c9a04e44] font-bold"><span>Total (${escapeHtml(lastOrder.payment)})</span><span>${formatINR(lastOrder.total)}</span></div>
       </div>
       <button class="wide" data-act="copy-order">Copy Order Details</button>
       <button class="wide" data-act="print-order">Print / Save Receipt</button>
       <button class="wide" data-act="close">Continue Shopping</button>`;
  } else if (view === 'orders') {
    cartDialog.innerHTML =
      head('Your Orders') +
      (orders.length
        ? orders
            .map(
              (o) => `
            <div class="py-3 border-b border-[#c9a04e44] text-sm space-y-1">
              <div class="flex justify-between font-bold text-ox"><span>${escapeHtml(o.id)}</span><span>${formatINR(o.total)}</span></div>
              <p class="text-xs opacity-75">${new Date(o.createdAt).toLocaleString('en-IN')} · ${escapeHtml(o.payment)}</p>
              <p>${o.items.map((it) => `${escapeHtml(it.name)} ${it.ml}ml ×${it.qty}`).join(', ')}</p>
            </div>`
            )
            .join('')
        : '<p class="text-sm opacity-80">No orders placed on this device yet.</p>') +
      '<button class="wide" data-act="back">Back to bag</button>';
  } else if (!cart.length) {
    cartDialog.innerHTML =
      head('Your bag') +
      '<p class="text-sm opacity-80">Your bag is empty. Choose a fragrance to begin.</p>' +
      (orders.length
        ? '<button class="wide" data-act="orders">View Past Orders</button>'
        : '');
  } else if (view === 'pay') {
    cartDialog.innerHTML =
      head('Checkout') +
      `<form id="checkout-form" novalidate>
         <input id="cn" placeholder="Full name *" autocomplete="name" required>
         <input id="ce" type="email" placeholder="Email address (optional)" autocomplete="email">
         <input id="cp" placeholder="10-digit mobile number *" inputmode="numeric" maxlength="10" autocomplete="tel" required>
         <textarea id="ca" rows="2" placeholder="House / Street / Landmark *" autocomplete="street-address" required></textarea>
         <div class="grid grid-cols-2 gap-2">
           <input id="cc" placeholder="City *" autocomplete="address-level2" required>
           <input id="cz" placeholder="6-digit PIN *" inputmode="numeric" maxlength="6" autocomplete="postal-code" required>
         </div>
         <select id="cm" aria-label="Payment method">
           <option value="Cash on Delivery">Cash on Delivery (COD)</option>
           <option value="UPI / Prepaid">UPI / Prepaid</option>
         </select>
         <p id="err" role="alert" class="text-sm text-red-400 mt-2"></p>
         ${summaryHtml}
         <button type="submit" class="solid wide">Place Order</button>
         <button type="button" class="wide" data-act="back">Back to bag</button>
       </form>`;
  } else {
    const freeLeft = CFG.freeShippingAbove - subtotal;
    const shipBanner =
      freeLeft > 0
        ? `<p class="text-xs mb-2 px-3 py-2 rounded bg-[#8a5a4425] border border-[#c9a04e44]">Add <b>${formatINR(freeLeft)}</b> more for FREE shipping.</p>`
        : `<p class="text-xs mb-2 px-3 py-2 rounded bg-[#8a5a4425] border border-gold/60 text-ox">You unlocked FREE shipping!</p>`;

    cartDialog.innerHTML =
      head('Your bag') +
      shipBanner +
      cart
        .map(
          (x, i) => `
        <div class="row">
          <img src="${PRODUCTS[x.p].img}" alt="">
          <div>
            <b>${fullName(PRODUCTS[x.p])}</b><br>
            <span class="text-xs opacity-80">${SIZES[x.s][0]} ml · ${formatINR(SIZES[x.s][1])}</span>
            <div class="qty mt-1">
              <button data-q="-1" data-r="${i}" aria-label="Remove one">−</button>
              <span>${x.q}</span>
              <button data-q="1" data-r="${i}" aria-label="Add one">+</button>
              <button data-remove="${i}" class="ml-auto text-xs opacity-75 border-0 px-2" aria-label="Remove item">Remove</button>
            </div>
          </div>
          <b>${formatINR(SIZES[x.s][1] * x.q)}</b>
        </div>`
        )
        .join('') +
      summaryHtml +
      '<button class="solid wide" data-act="pay">Proceed to Checkout</button>' +
      '<div class="flex gap-2 mt-2">' +
      '<button class="flex-1 text-xs" data-act="clear">Clear Bag</button>' +
      (orders.length ? '<button class="flex-1 text-xs" data-act="orders">Past Orders</button>' : '') +
      '</div>';
  }
}

function addToCart(p, s, q) {
  const existing = cart.find((x) => x.p === p && x.s === s);
  if (existing) existing.q += q;
  else cart.push({ p, s, q });
  cart = cart.filter((x) => x.q > 0);
  drawCart();
}

function openCart(nextView) {
  view = nextView;
  drawCart();
  if (!cartDialog.open) cartDialog.showModal();
}

$('#bag').onclick = () => openCart('bag');

cartDialog.addEventListener('submit', (e) => {
  if (e.target.id !== 'checkout-form') return;
  e.preventDefault();

  const name = $('#cn').value.trim();
  const email = $('#ce').value.trim();
  const phone = $('#cp').value.trim();
  const address = $('#ca').value.trim();
  const city = $('#cc').value.trim();
  const pin = $('#cz').value.trim();
  const payment = $('#cm').value;

  if (!name) {
    $('#err').textContent = 'Please enter your full name.';
    return;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    $('#err').textContent = 'Please enter a valid email address.';
    return;
  }
  if (!/^\d{10}$/.test(phone)) {
    $('#err').textContent = 'Please enter a valid 10-digit mobile number.';
    return;
  }
  if (!address || !city) {
    $('#err').textContent = 'Please enter your complete street address and city.';
    return;
  }
  if (!/^\d{6}$/.test(pin)) {
    $('#err').textContent = 'Please enter a valid 6-digit PIN code.';
    return;
  }

  const subtotal = cartSubtotal();
  const shipping = calcShipping(subtotal);
  const order = {
    id: generateOrderId(),
    createdAt: new Date().toISOString(),
    items: cart.map((x) => ({
      name: fullName(PRODUCTS[x.p]),
      ml: SIZES[x.s][0],
      unitPrice: SIZES[x.s][1],
      qty: x.q,
      lineTotal: SIZES[x.s][1] * x.q,
    })),
    subtotal,
    shipping,
    total: subtotal + shipping,
    payment,
    customer: { name, email, phone, address, city, pin },
  };

  lastOrder = order;
  orders.unshift(order);
  saveOrders();
  cart = [];
  submitWebhook(order);
  openCart('send');
  showToast(`Order ${order.id} placed!`);
});

cartDialog.addEventListener('click', (e) => {
  if (e.target === cartDialog) return cartDialog.close();
  const b = e.target.closest('button');
  if (!b) return;
  if (b.type === 'submit') return;
  e.stopPropagation();

  const act = b.dataset.act;
  if (b.dataset.q) {
    const item = cart[b.dataset.r];
    if (item) addToCart(item.p, item.s, +b.dataset.q);
  }
  if (b.dataset.remove !== undefined) {
    cart.splice(+b.dataset.remove, 1);
    drawCart();
  }
  if (act === 'close') cartDialog.close();
  if (act === 'pay') openCart('pay');
  if (act === 'back') openCart('bag');
  if (act === 'orders') openCart('orders');
  if (act === 'clear') {
    cart = [];
    drawCart();
  }
  if (act === 'print-order') window.print();
  if (act === 'copy-order' && lastOrder) {
    navigator.clipboard?.writeText(buildOrderMessage(lastOrder)).then(
      () => showToast('Order summary copied'),
      () => showToast('Could not copy automatically')
    );
  }
});

/* Policy & Contact Modal */
const POLICIES = {
  shipping: {
    title: 'Shipping Policy',
    body: `Orders are dispatched within 1–2 business days across India. Shipping is ${formatINR(CFG.shippingFee)} on orders below ${formatINR(CFG.freeShippingAbove)} and FREE on orders of ${formatINR(CFG.freeShippingAbove)} or above. Delivery typically takes 3–7 business days depending on your PIN code.`,
  },
  refunds: {
    title: 'Returns & Refunds',
    body: `Due to hygiene and safety standards, opened perfume bottles cannot be returned. If your bottle arrives damaged or leaking, email ${CFG.supportEmail} with an unboxing photo within 48 hours of delivery for a free replacement or full refund.`,
  },
  privacy: {
    title: 'Privacy & Terms',
    body: `We collect your name, mobile number, and delivery address solely to process and deliver your CALYVRA order. Your bag and order history are stored locally in your browser for convenience.`,
  },
  contact: {
    title: 'Contact CALYVRA',
    body: `Founder: Atharva Meharkure\nEmail: ${CFG.supportEmail}\nSupport hours: Mon–Sat, 10:00 AM – 6:00 PM IST.`,
  },
};

function openPolicy(key) {
  const item = POLICIES[key];
  if (!item || !infoModal) return;
  infoModal.innerHTML = `
    <div class="top">
      <h2 class="text-2xl font-serif text-ox">${escapeHtml(item.title)}</h2>
      <button id="close-info">Close</button>
    </div>
    <p class="text-sm leading-relaxed whitespace-pre-line">${escapeHtml(item.body)}</p>`;
  infoModal.showModal();
}

if (infoModal) {
  infoModal.addEventListener('click', (e) => {
    if (e.target === infoModal || e.target.id === 'close-info') {
      infoModal.close();
    }
  });
}

renderSizes();
renderProduct();
drawCart();
requestAnimationFrame(frame);
