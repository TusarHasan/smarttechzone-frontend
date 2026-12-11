// প্রতিটা পেজ-ভিউ ব্যাকএন্ডে পাঠায় — অ্যাডমিন প্যানেলের Visitor Log ও রিয়েল-টাইম "এখন কে আছে"
// উইজেটের জন্য ডেটার উৎস (দেখুন backend/routes/track.js)। এটা Google Analytics/Clarity-এর
// (analytics.js) পরিপূরক, প্রতিস্থাপন না — ওগুলো অ্যাগ্রিগেট ট্রেন্ডের জন্য, এটা অ্যাডমিনের নিজের
// ডাটাবেজে বিস্তারিত (IP/লোকেশন/ডিভাইস) লগ রাখার জন্য। config.js-এর (BACKEND_URL) পরে লোড
// হতে হবে — তাই সব পেজে config.js-এর ঠিক পরে বসানো হয়েছে।
(function () {
    try {
        // প্রতিটা ব্রাউজার ট্যাব/সেশনে একই আইডি থাকে (ট্যাব বন্ধ করলে sessionStorage মুছে যায়,
        // তাই নতুন সেশন = নতুন আইডি) — একই ভিজিটরের একাধিক পেজ-ভিউ একসাথে গ্রুপ করার জন্য
        var sessionId = sessionStorage.getItem('stz_visit_sid');
        if (!sessionId) {
            sessionId = 'v_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
            sessionStorage.setItem('stz_visit_sid', sessionId);
        }

        // লগইন করা কাস্টমার হলে টোকেন ও (প্রোডাক্ট পেজ হলে) প্রোডাক্ট আইডিও পাঠানো হয় — অ্যাডমিনের Customers > Manage > Activity-তে
        // দেখানোর জন্য (backend/routes/track.js, ৩০ দিন পর মুছে যায়)। sendBeacon-এ Authorization হেডার দেওয়া যায় না, তাই বডিতে।
        // লগইন না থাকলে কিছুই বাড়তি যায় না।
        var ct = '';
        try { ct = localStorage.getItem('customerToken') || ''; } catch (e) { }
        if (!ct) { try { ct = sessionStorage.getItem('customerToken') || ''; } catch (e) { } }
        var pid = '';
        if (ct) {
            var m = location.pathname.match(/-i([a-f0-9]{24})$/);
            var qid = '';
            try { qid = new URLSearchParams(location.search).get('id') || ''; } catch (e) { }
            if (m) pid = m[1];
            else if (/product\.html$/.test(location.pathname) && /^[a-f0-9]{24}$/.test(qid)) pid = qid;
        }

        var payload = JSON.stringify({
            sessionId: sessionId,
            path: location.pathname,
            referrer: document.referrer || '',
            ct: ct || undefined,
            pid: pid || undefined
        });

        var url = (typeof BACKEND_URL !== 'undefined' ? BACKEND_URL : '') + '/api/track/pageview';

        // sendBeacon ব্যবহার করা হচ্ছে যেখানে সাপোর্ট আছে — পেজ থেকে নেভিগেট করে চলে গেলেও
        // নির্ভরযোগ্যভাবে পাঠায়, fetch-এর চেয়ে এই কাজের জন্য ভালো
        if (navigator.sendBeacon) {
            // cross-origin sendBeacon-এ Content-Type 'application/json' দিলে ব্রাউজার CORS preflight
            // (OPTIONS) পাঠায় — Chromium-এ এটার পর আসল POST-টা প্রায়ই আর পাঠানোই হয় না (preflight
            // সফল হলেও), ফলে অ্যাডমিন প্যানেলের "এখন সাইটে আছে" সবসময় ০ দেখাচ্ছিল যদিও আসল ট্রাফিক
            // ছিল। 'text/plain' একটা CORS-সেফলিস্টেড টাইপ বলে প্রিফ্লাইট ছাড়াই সরাসরি POST যায় —
            // backend/routes/track.js এখন text/plain বডিও JSON হিসেবে পার্স করে নেয়।
            var blob = new Blob([payload], { type: 'text/plain' });
            navigator.sendBeacon(url, blob);
        } else {
            fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(function () {});
        }
    } catch (e) { /* ট্র্যাকিং ব্যর্থ হলেও পেজের বাকি কাজ যেন কখনো আটকে না যায় */ }
})();
