// ============================================================
// SmartTechZone শপিং কার্ট — localStorage ভিত্তিক
// সব পেজে config.js এর পরে এই ফাইলটা include করতে হবে
// ============================================================

const CART_KEY = 'stz_cart';

// ব্রাউজার সাইট ডেটা আটকে রাখলে localStorage-এ হাত দিলেই SecurityError আসে ("Access is denied for this document")।
// তখন কার্ট sessionStorage-এ, তাও না হলে শুধু এই পেজের মেমরিতে থাকে, যাতে "Add to Cart" ভেঙে না যায়।
let stzCartMemory = null;

function stzCartStores() {
    const list = [];
    try { list.push(window.localStorage); } catch (err) { }
    try { list.push(window.sessionStorage); } catch (err) { }
    return list;
}

function getCart() {
    const list = stzCartStores();
    for (let i = 0; i < list.length; i++) {
        try {
            const raw = list[i].getItem(CART_KEY);
            if (raw != null) return JSON.parse(raw) || [];
        } catch (err) { /* এই স্টোরেজ পড়া যায়নি, পরেরটা */ }
    }
    return stzCartMemory ? JSON.parse(JSON.stringify(stzCartMemory)) : [];
}

function saveCart(cart) {
    stzCartMemory = cart;
    const list = stzCartStores();
    for (let i = 0; i < list.length; i++) {
        try {
            list[i].setItem(CART_KEY, JSON.stringify(cart));
            // আগের স্টোরেজে (যেটা লেখা যায়নি) পুরনো কার্ট থেকে গেলে সেটা যেন আবার না পড়া হয়
            for (let j = 0; j < i; j++) { try { list[j].removeItem(CART_KEY); } catch (err) { } }
            break;
        } catch (err) { /* লেখা যায়নি, পরেরটা */ }
    }
    updateCartBadge();
    stzScheduleCartSync();
}

// ===== লগইন করা কাস্টমারের কার্টের কপি সার্ভারে পাঠানো (শুধু অ্যাডমিনের Wishlist & Cart রিপোর্ট ও রিমাইন্ডারের জন্য) =====
// কার্ট আগের মতোই ব্রাউজারে থাকে; এখান থেকে কিছু ফেরত আসে না। লগইন না থাকলে বা ব্যর্থ হলে চুপচাপ কিছু করে না, কার্ট ভাঙে না।
let stzCartSyncTimer = null;
let stzCartSyncLast = '';
function stzScheduleCartSync(delay) {
    try {
        if (typeof getCustomerToken !== 'function' || !getCustomerToken()) return;
        clearTimeout(stzCartSyncTimer);
        stzCartSyncTimer = setTimeout(stzSyncCartNow, delay == null ? 2500 : delay);
    } catch (err) { /* সাইলেন্ট */ }
}
function stzSyncCartNow() {
    try {
        clearTimeout(stzCartSyncTimer); stzCartSyncTimer = null;
        if (typeof getCustomerToken !== 'function' || typeof BACKEND_URL === 'undefined') return;
        const token = getCustomerToken();
        if (!token) return;
        const items = getCart().map(function (i) { return { productId: i.productId, variantLabel: i.variantLabel || '', quantity: i.quantity, name: i.name, price: i.price, image: i.image }; });
        const body = JSON.stringify({ items: items });
        if (body === stzCartSyncLast) return;
        stzCartSyncLast = body;
        fetch(BACKEND_URL + '/api/customer-auth/cart', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: body, keepalive: true })
            .then(function (r) { if (!r.ok) stzCartSyncLast = ''; }).catch(function () { stzCartSyncLast = ''; });
    } catch (err) { /* সাইলেন্ট */ }
}
try {
    // ট্যাব বন্ধ/অন্য ট্যাবে গেলে বাকি থাকা পরিবর্তন সাথে সাথে পাঠানো; পেজ খুললে একবার (আগে থেকে থাকা কার্ট ধরার জন্য)
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && stzCartSyncTimer) stzSyncCartNow(); });
    window.addEventListener('load', function () { setTimeout(stzSyncCartNow, 3000); });
} catch (err) { /* সাইলেন্ট */ }

// item: { productId, name, price, variantLabel, image, quantity, maxStock }
function addToCart(item) {
    const cart = getCart();
    const existing = cart.find(c => c.productId === item.productId && c.variantLabel === item.variantLabel);

    if (existing) {
        existing.quantity += item.quantity;
    } else {
        cart.push(item);
    }
    saveCart(cart);
    trackCartAdd(item.productId, item);
    return cart;
}

// ===== লিস্টিং কার্ডের "Add to Cart" (সার্চ/ব্র্যান্ড/মডেল পেজ) — ভ্যারিয়েন্ট ঠিক রেখে কার্টে তোলার হেল্পার =====
// সমস্যা ছিল: কার্ডের বাটন সবসময় variantLabel: '' দিয়ে প্রোডাক্টের মূল ছবি/দামে কার্টে তুলত, কাস্টমার কোন
// কালার/ভ্যারিয়েন্ট চাইছে সেটা জানার উপায়ই থাকত না — অর্ডারে (অ্যাডমিন প্যানেলে) ভ্যারিয়েন্ট ফাঁকা আর মূল ছবি আসত।
// এখন: প্রোডাক্টের আসল ডেটা এনে —
//   • একাধিক Active ভ্যারিয়েন্ট থাকলে কার্টে না তুলে প্রোডাক্ট পেজে পাঠানো হয় (কাস্টমার নিজে বেছে নেবে),
//   • একটাই ভ্যারিয়েন্ট থাকলে সেটার লেবেল/দাম/ছবি সহ তোলা হয়,
//   • ভ্যারিয়েন্ট না থাকলে (বা "Default") আগের মতোই,
//   • ডেটা আনা না গেলে অনুমানে না তুলে প্রোডাক্ট পেজে পাঠানো হয়।
// ফেরত: { item } (কার্টে তোলার জন্য তৈরি) অথবা { needsChoice: true } (প্রোডাক্ট পেজে যেতে হবে)
async function resolveQuickAddItem(productId, fallback) {
    try {
        const res = await fetch(`${BACKEND_URL}/api/products/${encodeURIComponent(productId)}`);
        if (!res.ok) return { needsChoice: true };
        const product = await res.json();
        if (!product || !product._id) return { needsChoice: true };

        const active = (product.variants || []).filter(v => v && v.isActive !== false);
        if (active.length > 1) return { needsChoice: true };

        const absImg = (u) => (u ? (/^https?:\/\//.test(u) ? u : `${BACKEND_URL}${u}`) : '');
        const base = { productId, name: product.name || fallback.name, quantity: 1 };

        if (active.length === 1) {
            const v = active[0];
            return { item: Object.assign(base, {
                price: v.price,
                variantLabel: v.label && v.label !== 'Default' ? v.label : '',
                image: absImg(v.images && v.images[0]) || fallback.image || absImg(product.images && product.images[0])
            }) };
        }
        return { item: Object.assign(base, {
            price: product.price,
            variantLabel: '',
            image: fallback.image || absImg(product.images && product.images[0])
        }) };
    } catch (err) {
        return { needsChoice: true };
    }
}

// "কতজন Cart-এ যোগ করেছে" ট্র্যাকিং (Manage Products-এ ভবিষ্যতে দেখানোর জন্য) — silent fire-and-forget,
// ব্যর্থ হলেও কার্টের আসল কাজে কোনো প্রভাব পড়বে না। BACKEND_URL config.js থেকে আসে — এই ফাইলের সব
// ব্যবহারের জায়গাতেই cart.js-এর আগে config.js লোড করা আছে (এই ফাইলের শীর্ষের নোট দ্রষ্টব্য)
// ===== ট্র্যাকিং হেল্পার: একটা ইভেন্ট একসাথে Meta Pixel, GA4, Microsoft Clarity-তে, আর সার্ভারের জন্য meta =====
// event_id একই থাকে বলে ব্রাউজারের Pixel আর সার্ভারের Conversions API (backend/services/metaEvents.js) মিলে একবারই গোনা হয়।
// analytics.js 'defer' দিয়ে নামে, তাই fbq/gtag তখনো না থাকলে DOMContentLoaded-এ পাঠানো হয়। কিছুই ব্যর্থ হলে কেনাকাটা আটকায় না।
function stzCookie(k) {
    try { const m = document.cookie.match('(?:^|; )' + k + '=([^;]*)'); return m ? decodeURIComponent(m[1]) : ''; } catch (e) { return ''; }
}
// Meta-র নিজের ফরম্যাটে _fbp/_fbc কুকি আগেই বসানো (Pixel স্ক্রিপ্ট দেরিতে নামে বলে প্রথম ভিজিটে কুকি থাকত না)।
// Pixel পরে নামলে এই কুকিই ব্যবহার করে, তাই ব্রাউজার আর সার্ভার একই ভিজিটরকে চেনে।
function stzEnsureFbCookies() {
    try {
        const host = location.hostname.replace(/^www\./, '');
        const dom = /smarttechzone\.com\.bd$/.test(host) ? '; domain=.' + host : '';
        const set = (k, v) => { document.cookie = k + '=' + v + '; path=/; max-age=' + 90 * 86400 + '; SameSite=Lax' + dom; };
        if (!stzCookie('_fbp')) set('_fbp', 'fb.1.' + Date.now() + '.' + Math.floor(Math.random() * 1e10));
        const fbclid = new URLSearchParams(location.search).get('fbclid');
        if (fbclid && !stzCookie('_fbc')) set('_fbc', 'fb.1.' + Date.now() + '.' + fbclid);
    } catch (e) { }
}
stzEnsureFbCookies();

// name: 'ViewContent' | 'AddToCart' | 'InitiateCheckout'
// d: { items: [{ id, name, price, quantity }], value, numItems }
function stzEvent(name, d) {
    d = d || {};
    const items = (d.items || []).filter(x => x && x.id);
    const ids = items.map(x => String(x.id));
    const eventId = name.toLowerCase() + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const value = Number(d.value) || 0;
    const later = (fn) => { if (!fn()) document.addEventListener('DOMContentLoaded', fn, { once: true }); };
    try {
        const px = { content_ids: ids, content_type: 'product', value, currency: 'BDT' };
        if (items.length === 1 && items[0].name) px.content_name = items[0].name;
        if (d.numItems) px.num_items = d.numItems;
        later(() => { if (typeof window.fbq !== 'function') return false; window.fbq('track', name, px, { eventID: eventId }); return true; });
    } catch (e) { }
    try {
        const ga = { ViewContent: 'view_item', AddToCart: 'add_to_cart', InitiateCheckout: 'begin_checkout' }[name];
        const gaItems = items.map(x => ({ item_id: String(x.id), item_name: String(x.name || ''), price: Number(x.price) || 0, quantity: Number(x.quantity) || 1 }));
        if (ga) later(() => { if (typeof window.gtag !== 'function') return false; window.gtag('event', ga, { currency: 'BDT', value, items: gaItems }); return true; });
    } catch (e) { }
    try { if (typeof window.clarity === 'function') window.clarity('event', name); } catch (e) { }
    return {
        eventId, fbp: stzCookie('_fbp'), fbc: stzCookie('_fbc'), url: location.href.split('#')[0],
        ids, value, name: items.length === 1 ? items[0].name : '', numItems: d.numItems || 0
    };
}
// সার্ভারে text/plain হিসেবে পাঠানো — বাড়তি CORS preflight (OPTIONS) রিকোয়েস্ট হয় না
function stzPost(url, meta) {
    try { return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ meta }), keepalive: true }).catch(() => {}); } catch (e) { }
}

function trackCartAdd(productId, item) {
    try {
        if (typeof BACKEND_URL === 'undefined' || !productId) return;
        // AddToCart একবারেই: Pixel + GA4 + Clarity (ব্রাউজার) আর একই কলের সাথে সার্ভারের Conversions API
        const meta = item ? stzEvent('AddToCart', { items: [{ id: item.productId, name: item.name, price: item.price, quantity: item.quantity || 1 }], value: (item.price || 0) * (item.quantity || 1), numItems: item.quantity || 1 }) : null;
        stzPost(`${BACKEND_URL}/api/products/${productId}/track-cart-add`, meta);
    } catch (e) { /* সাইলেন্ট — ট্র্যাকিং ব্যর্থ হলেও কার্ট ঠিকই কাজ করবে */ }
}

// পুরনো নাম রাখা হলো (অন্য পেজ ডাকলেও যেন ভাঙে না) — AddToCart এখন trackCartAdd(productId, item)-এর ভেতরেই যায়
function trackMetaAddToCart(item) { }

function removeFromCart(productId, variantLabel) {
    let cart = getCart();
    cart = cart.filter(c => !(c.productId === productId && c.variantLabel === variantLabel));
    saveCart(cart);
    return cart;
}

function updateCartQty(productId, variantLabel, quantity) {
    const cart = getCart();
    const item = cart.find(c => c.productId === productId && c.variantLabel === variantLabel);
    if (item) {
        item.quantity = Math.max(1, quantity);
    }
    saveCart(cart);
    return cart;
}

function clearCart() {
    stzCartMemory = null;
    stzCartStores().forEach(function (st) { try { st.removeItem(CART_KEY); } catch (err) { } });
    updateCartBadge();
    stzScheduleCartSync();
}

function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
    return getCart().reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function updateCartBadge() {
    const badge = document.getElementById('cartCount');
    if (badge) badge.textContent = getCartCount();
}

// ===== "Add to Cart" ভিজ্যুয়াল অ্যানিমেশন — alert() পপ-আপের বদলে প্রোডাক্টের ছবি+নাম
// উড়ে গিয়ে কার্ট আইকনে যুক্ত হওয়ার Daraz-স্টাইল ইফেক্ট =====
function injectFlyToCartStyles() {
    if (document.getElementById('stzFlyToCartStyles')) return;
    const style = document.createElement('style');
    style.id = 'stzFlyToCartStyles';
    style.textContent = `
        .stz-fly-card {
            position: fixed; z-index: 99999; display: flex; align-items: center; gap: 8px;
            background: #fff; border-radius: 22px; padding: 6px 14px 6px 6px;
            box-shadow: 0 6px 20px rgba(0,0,0,0.22); pointer-events: none;
            font: 600 12.5px Arial, sans-serif; color: #333;
            transition: transform .75s cubic-bezier(.32,.64,.3,1), opacity .75s ease .05s;
            will-change: transform, opacity;
        }
        .stz-fly-card img { width: 30px; height: 30px; object-fit: cover; border-radius: 8px; flex-shrink: 0; display: block; }
        .stz-fly-card span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 170px; }
        @keyframes stzCartBump {
            0% { transform: scale(1); }
            35% { transform: scale(1.35); }
            65% { transform: scale(0.9); }
            100% { transform: scale(1); }
        }
        .nav-icons a.stz-cart-bump { display: inline-block; animation: stzCartBump .4s ease; }
    `;
    document.head.appendChild(style);
}

// sourceEl: যে এলিমেন্ট (যেমন প্রোডাক্টের ছবি) থেকে অ্যানিমেশনটা উড়া শুরু করবে —
// না পেলে অ্যানিমেশন স্কিপ হয়ে যায়, কিন্তু কার্টে যোগ হওয়াটা এর উপর নির্ভর করে না
function flyToCart(imageUrl, title, sourceEl) {
    try {
        const cartIcon = document.querySelector('.nav-icons a[href="cart.html"]');
        if (!cartIcon || !sourceEl) return;
        injectFlyToCartStyles();

        const startRect = sourceEl.getBoundingClientRect();
        if (startRect.width === 0 && startRect.height === 0) return; // এলিমেন্টটা দৃশ্যমান নয়

        const card = document.createElement('div');
        card.className = 'stz-fly-card';
        card.style.left = startRect.left + 'px';
        card.style.top = (startRect.top + startRect.height / 2 - 21) + 'px';
        card.innerHTML = `${imageUrl ? `<img src="${imageUrl}" onerror="this.remove()">` : ''}<span>${(title || 'প্রোডাক্ট').slice(0, 30)}</span>`;
        document.body.appendChild(card);

        const cardRect = card.getBoundingClientRect();
        const endRect = cartIcon.getBoundingClientRect();
        const dx = (endRect.left + endRect.width / 2) - (cardRect.left + cardRect.width / 2);
        const dy = (endRect.top + endRect.height / 2) - (cardRect.top + cardRect.height / 2);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                card.style.transform = `translate(${dx}px, ${dy}px) scale(0.12)`;
                card.style.opacity = '0.15';
            });
        });

        setTimeout(() => {
            card.remove();
            cartIcon.classList.add('stz-cart-bump');
            setTimeout(() => cartIcon.classList.remove('stz-cart-bump'), 400);
        }, 780);
    } catch (e) { /* এটা শুধু ভিজ্যুয়াল ইফেক্ট — সমস্যা হলেও কার্ট ঠিকই কাজ করবে */ }
}

document.addEventListener('DOMContentLoaded', updateCartBadge);
