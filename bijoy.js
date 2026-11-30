/* বিজয়ের মাস (ডিসেম্বর) থিম: সব রিটেইল পেজে ব্যানার, হোমপেজে অফার সেকশন।
   footer.js শুধু নভেম্বর-ডিসেম্বরে (বা ?bijoy=preview দিলে) এটা লোড করে। অফার সত্যিই চালু কিনা সার্ভার বলে (/api/orders/promo)।
   ফেরাতে/বন্ধ করতে: footer.js-এর "বিজয়ের মাস" ব্লকটা মুছুন, বা ব্যাকএন্ডে BIJOY_PROMO_OFF=1 দিন। */
(function () {
    'use strict';
    if (window.self !== window.top || /^\/wholesale(\/|$)/.test(location.pathname) || window.__bijoyLoaded) return;
    window.__bijoyLoaded = true;

    var CODE = 'BIJOY71', PERCENT = 16, MIN = 550, MAXOFF = '১,০০০'; // MAXOFF = কুপনের সর্বোচ্চ ছাড় (৳); অ্যাডমিনের কুপনের "Max discount"-এর সাথে মিলিয়ে রাখুন
    var preview = /[?&]bijoy=preview\b/.test(location.search);

    // mode: 'live' = অফার চলছে (ব্যানার + হোমপেজ সেকশন + হিরো স্লাইড); 'teaser' = ১ ডিসেম্বরের আগে শুধু হিরো স্লাইডে "১ ডিসেম্বর থেকে" প্রচারণা
    function start(cfg, mode) {
        if (cfg) { CODE = cfg.couponCode || CODE; PERCENT = cfg.couponPercent || PERCENT; MIN = cfg.freeDeliveryMin || MIN; }
        injectCss();
        if (mode === 'live') { document.documentElement.className += ' bj-live'; addRibbon(); addHomeSection(); addTribute(); }
        addHeroSlides(mode);
    }

    function flag(w) {
        return '<svg class="bj-flag" width="' + w + '" height="' + Math.round(w * 0.6) + '" viewBox="0 0 100 60" role="img" aria-label="বাংলাদেশের পতাকা"><rect width="100" height="60" fill="#006a4e"/><circle cx="45" cy="30" r="20" fill="#f42a41"/></svg>';
    }

    function injectCss() {
        var css = document.createElement('style');
        css.id = 'bijoyCss';
        css.textContent =
            '.bj-ribbon{position:relative;background:#006a4e;color:#fff;text-align:center;padding:8px 14px;font:600 13px/1.6 "Segoe UI","Noto Sans Bengali",Arial,sans-serif}' +
            '.bj-ribbon a{color:inherit;text-decoration:none;display:inline-block}' +
            '.bj-ribbon .bj-flag{vertical-align:-3px;margin-right:6px;border-radius:2px}' +
            '.bj-ribbon .bj-code{display:inline-block;background:#f42a41;color:#fff;padding:0 8px;border-radius:4px;letter-spacing:.5px;margin:0 2px}' +
            '.bj-ribbon .bj-sep{opacity:.55;margin:0 8px}' +
            '.bj-offers{background:linear-gradient(180deg,#f1faf6 0%,#ffffff 100%);padding:26px 0 30px;border-bottom:1px solid #d7efe6}' +
            '.bj-offers .bj-wrap{max-width:1280px;margin:0 auto;padding:0 20px;box-sizing:border-box}' +
            '.bj-offers h2{font:700 22px/1.4 "Poppins","Noto Sans Bengali",Arial,sans-serif;color:#064e3b;margin:0 0 4px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}' +
            '.bj-offers .bj-sub{color:#476a5d;font-size:14px;margin:0 0 16px}' +
            '.bj-offhead{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 4px}' +
            '.bj-offhead h3{font:700 18px/1.4 "Poppins","Noto Sans Bengali",Arial,sans-serif;color:#064e3b;margin:0}' +
            '.bj-offhead a{color:#006a4e;font-weight:700;font-size:14px;text-decoration:none}' +
            '.bj-cards{display:flex;flex-wrap:wrap;margin:0 -8px}' +
            '.bj-card{flex:1 1 300px;margin:8px;border-radius:12px;padding:18px 20px;position:relative;overflow:hidden;color:#fff;min-height:132px}' +
            '.bj-card.c1{background:linear-gradient(135deg,#006a4e 0%,#0b8f6a 100%)}' +
            '.bj-card.c2{background:linear-gradient(135deg,#c81e36 0%,#f42a41 100%)}' +
            '.bj-card:before{content:"";position:absolute;right:-30px;top:-30px;width:130px;height:130px;border-radius:50%;background:rgba(255,255,255,.12)}' +
            '.bj-card .bj-big{font:800 30px/1.2 "Poppins","Noto Sans Bengali",Arial,sans-serif;margin:0 0 4px}' +
            '.bj-card p{margin:0;font-size:14px;line-height:1.6;opacity:.95}' +
            '.bj-card .bj-row{margin-top:12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}' +
            '.bj-card .bj-codebox{background:#fff;color:#064e3b;font:700 16px/1 "Poppins",Arial,sans-serif;letter-spacing:1px;padding:9px 14px;border-radius:6px;border:2px dashed #006a4e}' +
            '.bj-card button{border:none;cursor:pointer;background:#fff;color:#006a4e;font:700 13px/1 "Segoe UI","Noto Sans Bengali",Arial,sans-serif;padding:10px 14px;border-radius:6px}' +
            '.bj-card a.bj-btn{display:inline-block;background:#fff;color:#c81e36;font:700 13px/1 "Segoe UI","Noto Sans Bengali",Arial,sans-serif;padding:10px 14px;border-radius:6px;text-decoration:none}' +
            '.bj-slide .bj-chip{display:inline-block;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.55);color:#fff;font:700 12.5px/1 "Segoe UI","Noto Sans Bengali",Arial,sans-serif;padding:6px 12px;border-radius:999px;margin-bottom:12px}' +
            '.bj-slide .bj-code{background:#fff;color:#c81e36;border-radius:5px;padding:1px 8px;letter-spacing:.5px;white-space:nowrap}' +
            '.bj-slide .hero-slide-visual{background:transparent!important;box-shadow:none!important;border:none!important}' +
            '.bj-slide .hero-slide-visual svg{width:100%;height:auto;display:block;border:3px solid #fff;box-sizing:border-box;border-radius:6px;box-shadow:0 8px 22px rgba(0,0,0,.28)}' +
            '.bj-slide .bj-copybtn{border:2px solid #fff;background:transparent;color:#fff;cursor:pointer;font:700 13px/1 "Segoe UI","Noto Sans Bengali",Arial,sans-serif;padding:10px 14px;border-radius:6px;margin-left:10px}' +
            '.bj-slide .bj-terms{font-size:12px;opacity:.85;margin:6px 0 12px}' +
            '@media (max-width:600px){.bj-offers .bj-wrap{padding:0 14px}.bj-card .bj-big{font-size:26px}}';
        document.head.appendChild(css);
    }

    function addRibbon() {
        if (document.getElementById('bijoyRibbon') || /bijoy-offers/.test(location.pathname)) return;
        var r = document.createElement('aside');
        r.id = 'bijoyRibbon'; r.className = 'bj-ribbon'; r.setAttribute('aria-label', 'বিজয়ের মাসের অফার');
        var onHome = /^\/(index(\.html)?)?$/.test(location.pathname);
        var href = '/bijoy-offers.html';
        r.innerHTML = '<a href="' + href + '">' + flag(22) + 'বিজয়ের মাস ডিসেম্বর<span class="bj-sep">|</span>কোড <span class="bj-code">' + CODE + '</span> দিলে ' + PERCENT + '% ছাড়<span class="bj-sep">|</span>৳' + MIN + '+ অর্ডারে ফ্রি ডেলিভারি</a>';
        var banner = document.getElementById('stzWelcomeBanner');
        if (banner && banner.parentNode) banner.parentNode.insertBefore(r, banner.nextSibling);
        else document.body.insertBefore(r, document.body.firstChild);
    }

    // হিরো স্লাইডারের শুরুতে ডিসেম্বর ক্যাম্পেইনের ৫টা স্লাইড (কুপন, ফ্রি ডেলিভারি, STZ Coin, ডাবল কয়েন সপ্তাহ, ট্রান্সপারেন্ট প্যাকেজিং) (শুধু হোমপেজে)
    function addHeroSlides(mode) {
        var wrap = document.getElementById('heroSlides');
        if (!wrap || wrap.querySelector('.bj-slide')) return;
        var live = mode === 'live';
        var chip = live ? 'বিজয়ের মাসের অফার চলছে' : '১ ডিসেম্বর থেকে শুরু';
        var s1 = '<div class="hero-slide bj-slide" style="background:linear-gradient(135deg,#064e3b 0%,#006a4e 55%,#0fa37a 100%);"><div class="hero-slide-inner"><div class="hero-slide-text">' +
            '<span class="bj-chip">' + chip + '</span>' +
            '<h2>বিজয়ের মাস ডিসেম্বরে ' + PERCENT + '% ছাড়!</h2>' +
            '<p>' + (live ? 'চেকআউটে কোড' : 'সারা ডিসেম্বর কোড') + ' <strong class="bj-code">' + CODE + '</strong> দিন, পণ্যের দামে ' + PERCENT + '% ছাড় পান (সর্বোচ্চ ৳' + MAXOFF + ' পর্যন্ত)।</p>' +
            '<a href="bijoy-offers.html#coupon" class="hero-slide-btn" style="color:#006a4e;">অফারের বিস্তারিত →</a>' +
            (live ? '<button type="button" class="bj-copybtn">কোড কপি করুন</button>' : '') +
            '</div><div class="hero-slide-visual">' + flag(132) + '</div></div></div>';
        var s2 = '<div class="hero-slide bj-slide" style="background:linear-gradient(135deg,#7f1224 0%,#c81e36 55%,#f42a41 100%);"><div class="hero-slide-inner"><div class="hero-slide-text">' +
            '<span class="bj-chip">' + chip + '</span>' +
            '<h2>৳' + MIN + '+ অর্ডারে ফ্রি ডেলিভারি</h2>' +
            '<p>বিজয়ের মাসে সারা বাংলাদেশে ' + MIN + ' টাকা বা এর বেশি দামের পণ্য কিনলে ডেলিভারি চার্জ লাগবে না।</p>' +
            '<a href="#productsSectionTitle" class="hero-slide-btn" style="color:#c81e36;">কেনাকাটা করুন →</a>' +
            '</div><div class="hero-slide-visual"><i class="fa-solid fa-truck-fast"></i></div></div></div>';
        var s3 = '<div class="hero-slide bj-slide" style="background:linear-gradient(135deg,#052e22 0%,#006a4e 60%,#14a37a 100%);"><div class="hero-slide-inner"><div class="hero-slide-text">' +
            '<span class="bj-chip">' + chip + '</span>' +
            '<h2>STZ Coin: কিনুন, জমান, ছাড় নিন</h2>' +
            '<p>ডেলিভারি হলে পণ্যের দামের ২% কয়েন জমা হবে (১ কয়েন = ১ টাকা)। ৫০ কয়েন জমলে পরের অর্ডারে ২০% পর্যন্ত ছাড় নিন। কয়েনের মেয়াদ ৯০ দিন, কুপনের সাথেও চলবে।</p>' +
            '<a href="bijoy-offers.html#coin" class="hero-slide-btn" style="color:#006a4e;">কীভাবে কাজ করে →</a>' +
            '</div><div class="hero-slide-visual"><i class="fa-solid fa-coins" style="color:#ffd54a;"></i></div></div></div>';
        var s4 = '<div class="hero-slide bj-slide" style="background:linear-gradient(135deg,#7f1224 0%,#c81e36 55%,#f42a41 100%);"><div class="hero-slide-inner"><div class="hero-slide-text">' +
            '<span class="bj-chip">১৬ থেকে ২২ ডিসেম্বর</span>' +
            '<h2>ডাবল কয়েন সপ্তাহ: ২% এর বদলে ৪%</h2>' +
            '<p>বিজয় দিবসের সপ্তাহে (১৬ থেকে ২২ ডিসেম্বর) অর্ডার করলে পাবেন দ্বিগুণ STZ Coin। পছন্দের পণ্য এখনই কার্টে রেখে দিন।</p>' +
            '<a href="bijoy-offers.html#double" class="hero-slide-btn" style="color:#c81e36;">বিস্তারিত দেখুন →</a>' +
            '</div><div class="hero-slide-visual"><i class="fa-solid fa-coins" style="color:#ffd54a;"></i></div></div></div>';
        var s5 = '<div class="hero-slide bj-slide" style="background:linear-gradient(135deg,#064e3b 0%,#0b6b52 50%,#7f1224 130%);"><div class="hero-slide-inner"><div class="hero-slide-text">' +
            '<span class="bj-chip">নিশ্চিন্তে কেনাকাটা</span>' +
            '<h2>১০০% ট্রান্সপারেন্ট প্যাকেজিং</h2>' +
            '<p>আপনার প্রতিটা অর্ডারের প্যাকিং ভিডিও রেকর্ড করা হয়। আপনি যা অর্ডার করেছেন, ঠিক সেটাই প্যাক হয়ে আপনার হাতে পৌঁছায়।</p>' +
            '<p class="bj-terms">প্রতি অর্ডারে ১টি কুপন প্রযোজ্য | কয়েন পেতে লগইন করে অর্ডার করুন | ডেলিভারির পর কয়েন যোগ হবে</p>' +
            '<a href="bijoy-offers.html#packaging" class="hero-slide-btn" style="color:#064e3b;">বিস্তারিত দেখুন →</a>' +
            '</div><div class="hero-slide-visual"><i class="fa-solid fa-video"></i></div></div></div>';
        wrap.insertAdjacentHTML('afterbegin', s1 + s2 + s3 + s4 + s5);
        wrap.querySelectorAll('.bj-copybtn').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); copyCode(b); }); });
        wrap.querySelectorAll('.hero-slide.active').forEach(function (el) { el.classList.remove('active'); });
        wrap.querySelector('.bj-slide').classList.add('active');
        // index.html-এর হিরো স্ক্রিপ্ট stzHeroRebuild (global let) দেয়; ডট ও স্লাইড নতুন করে গোছানো
        function rebuild() { try { if (typeof stzHeroRebuild === 'function') { stzHeroRebuild(true); return true; } } catch (e) {} return false; }
        if (!rebuild()) window.addEventListener('load', rebuild);
    }

    function copyCode(btn) {
        function done() { btn.textContent = 'কপি হয়েছে'; setTimeout(function () { btn.textContent = 'কোড কপি করুন'; }, 2000); }
        try {
            if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(CODE).then(done, fallback); return; }
        } catch (e) {}
        fallback();
        function fallback() {
            try {
                var t = document.createElement('textarea'); t.value = CODE; t.setAttribute('readonly', '');
                t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
                document.execCommand('copy'); document.body.removeChild(t); done();
            } catch (e) { btn.textContent = CODE; }
        }
    }

    // হোমপেজে "বিজয়ের মাস" শ্রদ্ধার ব্যানার: উড়ন্ত পতাকা (কোডে আঁকা SVG, ছবি/ভিডিও ফাইল নেই) + ক্লিক করলে বাজে এমন গান।
    // গান নিজে থেকে বাজে না (ব্রাউজার অটোপ্লে আটকায়, গ্রাহকও বিরক্ত হন)। গানের YouTube ভিডিও ক্লিকের পরে লোড হয়, তাই পেজ ধীর হয় না।
    // তারিখ: ১৪ ডিসেম্বর শহীদ বুদ্ধিজীবী দিবসে গান-বাটন থাকে না; ১৬ ডিসেম্বর বিজয় দিবসের লেখা। প্রিভিউ: ?bijoy=preview&day=14
    var SONG_ID = 'yB6GEfmVW2I', SONG_TITLE = 'জন্ম আমার ধন্য হলো';
    var WAVE_A = 'M0,3 C20,-3 30,-3 50,3 S80,9 100,3 L100,57 C80,63 70,63 50,57 S20,51 0,57 Z';
    var WAVE_B = 'M0,3 C20,9 30,9 50,3 S80,-3 100,3 L100,57 C80,51 70,51 50,57 S20,63 0,57 Z';

    function dhakaDay() {
        var m = /[?&]day=(\d{1,2})\b/.exec(location.search);
        if (preview && m) return +m[1];
        var d = new Date(Date.now() + 6 * 3600 * 1000); // বাংলাদেশ সময় (UTC+6)
        return d.getUTCMonth() === 11 ? d.getUTCDate() : 0;
    }

    function waveFlag() {
        return '<svg class="bj-wflag" viewBox="0 0 112 84" role="img" aria-label="বাংলাদেশের উড়ন্ত পতাকা"><defs>' +
            '<clipPath id="bjWaveClip"><path d="' + WAVE_A + '"><animate attributeName="d" dur="2.8s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" values="' + WAVE_A + ';' + WAVE_B + ';' + WAVE_A + '"/></path></clipPath>' +
            '<linearGradient id="bjShade" x1="0" y1="0" x2="0.5" y2="0" spreadMethod="reflect"><stop offset="0" stop-color="#000" stop-opacity="0.26"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.14"/><stop offset="1" stop-color="#000" stop-opacity="0.26"/>' +
            '<animateTransform attributeName="gradientTransform" type="translate" values="-0.5 0;0.5 0;-0.5 0" dur="2.8s" repeatCount="indefinite"/></linearGradient></defs>' +
            '<rect x="3" y="5" width="4" height="77" rx="2" fill="#cfd6dc"/><circle cx="5" cy="4.5" r="3.2" fill="#e8c46a"/>' +
            '<g transform="translate(8 10)"><g clip-path="url(#bjWaveClip)"><rect width="100" height="60" fill="#006a4e"/><circle cx="45" cy="30" r="20" fill="#f42a41"/><rect width="100" height="60" fill="url(#bjShade)"/></g></g></svg>';
    }

    function addTribute() {
        if (!/^\/(index(\.html)?)?$/.test(location.pathname) || document.getElementById('bijoyTribute')) return;
        var sec = document.getElementById('bijoy-offers'), wrap = sec && sec.querySelector('.bj-wrap');
        if (!wrap) return; // অফার সেকশনের ভেতরেই বসে, আলাদা ফুল-উইডথ ব্যান্ড নয় (পেজ হিজিবিজি দেখায় না)
        var day = dhakaDay(), mourn = day === 14, victory = day === 16;
        var title = mourn ? 'শহীদ বুদ্ধিজীবী দিবস' : victory ? 'মহান বিজয় দিবস' : 'বিজয়ের মাস ডিসেম্বর';
        var sub = mourn ? '১৪ ডিসেম্বর। দেশের শ্রেষ্ঠ সন্তান শহীদ বুদ্ধিজীবীদের প্রতি আমাদের গভীর শ্রদ্ধা।'
            : victory ? '১৬ ডিসেম্বর ১৯৭১। বিজয়ের এই দিনে সকল বীর মুক্তিযোদ্ধা ও শহীদদের প্রতি আমাদের গভীর শ্রদ্ধা।'
            : '১৯৭১-এর সকল বীর মুক্তিযোদ্ধা ও শহীদদের প্রতি আমাদের গভীর শ্রদ্ধা। তাঁদের ত্যাগেই আমরা পেয়েছি স্বাধীন বাংলাদেশ।';
        var css = document.createElement('style');
        css.id = 'bijoyTributeCss';
        css.textContent =
            '.bj-tribute{position:relative;overflow:hidden;border-radius:18px;color:#fff;padding:22px 30px;margin:0 0 22px;box-shadow:0 12px 30px rgba(6,78,59,.22);' +
              'background:radial-gradient(circle at 95% 50%,rgba(244,42,65,.40) 0,rgba(244,42,65,0) 36%),linear-gradient(120deg,#052e22 0%,#075d45 58%,#0a6f52 100%)}' +
            '.bj-tribute.bj-mourn{background:linear-gradient(120deg,#0f172a 0%,#1f2937 60%,#374151 100%);box-shadow:0 12px 30px rgba(15,23,42,.25)}' +
            '.bj-tribute .bj-tw{display:flex;align-items:center;gap:26px;flex-wrap:wrap}' +
            '.bj-tribute .bj-wflag{flex:0 0 auto;width:118px;height:auto;filter:drop-shadow(0 5px 9px rgba(0,0,0,.35))}' +
            '.bj-tribute .bj-tt{flex:1 1 300px;min-width:0}' +
            '.bj-tribute h2{font:700 26px/1.3 "Poppins","Noto Sans Bengali",Arial,sans-serif;margin:0;color:#fff}' +
            '.bj-tribute h2:after{content:"";display:block;width:48px;height:3px;border-radius:3px;background:#e8c46a;margin:9px 0 10px}' +
            '.bj-tribute .bj-tt p{margin:0;font-size:14.5px;line-height:1.75;opacity:.92;max-width:640px}' +
            '.bj-tribute .bj-music{flex:0 0 auto;margin-left:auto;display:inline-flex;align-items:center;gap:10px;cursor:pointer;border:0;background:#fff;color:#064e3b;font:700 14px/1 "Segoe UI","Noto Sans Bengali",Arial,sans-serif;padding:13px 22px;border-radius:999px;box-shadow:0 6px 16px rgba(0,0,0,.25);transition:transform .15s,background .15s,color .15s}' +
            '.bj-tribute .bj-music:hover{transform:translateY(-1px)}' +
            '.bj-tribute .bj-music.on{background:#f42a41;color:#fff}' +
            '.bj-tribute .bj-player{flex:1 1 100%;display:none}' +
            '.bj-tribute .bj-player.open{display:block;text-align:center;padding-top:6px}' +
            '.bj-tribute .bj-player iframe{display:block;margin:0 auto;width:100%;max-width:420px;aspect-ratio:16/9;border:0;border-radius:12px;box-shadow:0 8px 22px rgba(0,0,0,.4);background:#000}' +
            '.bj-tribute .bj-credit{font-size:12px;opacity:.75;margin:6px 0 0}' +
            '@media (max-width:700px){.bj-tribute{padding:18px 16px;border-radius:14px}.bj-tribute .bj-tw{gap:12px 14px}.bj-tribute .bj-wflag{width:78px}.bj-tribute .bj-tt{flex:1 1 180px}.bj-tribute h2{font-size:20px}.bj-tribute h2:after{margin:6px 0 7px;width:38px}.bj-tribute .bj-tt p{font-size:13px;line-height:1.65}.bj-tribute .bj-music{width:100%;justify-content:center;margin-left:0;padding:12px 16px}.bj-tribute .bj-player iframe{max-width:100%}}';
        document.head.appendChild(css);
        var s = document.createElement('div');
        s.id = 'bijoyTribute'; s.className = 'bj-tribute' + (mourn ? ' bj-mourn' : ''); s.setAttribute('role', 'region'); s.setAttribute('aria-label', title);
        s.innerHTML = '<div class="bj-tw">' + waveFlag() +
            '<div class="bj-tt"><h2>' + title + '</h2><p>' + sub + '</p></div>' +
            (mourn ? '' : '<button type="button" class="bj-music" aria-expanded="false"><i class="fa-solid fa-music" aria-hidden="true"></i><span>গান শুনুন: ' + SONG_TITLE + '</span></button>') +
            '<div class="bj-player" id="bjPlayer"></div></div>';
        wrap.insertBefore(s, wrap.firstChild);
        // যাঁদের ডিভাইসে "অ্যানিমেশন কমান" চালু, তাঁদের জন্য পতাকা স্থির থাকবে
        try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) s.querySelectorAll('animate,animateTransform').forEach(function (n) { n.parentNode.removeChild(n); }); } catch (e) {}
        var btn = s.querySelector('.bj-music'), box = s.querySelector('#bjPlayer');
        if (!btn) return;
        btn.addEventListener('click', function () {
            var open = box.classList.contains('open');
            if (open) { // বন্ধ: iframe মুছলে গানও থামে
                box.classList.remove('open'); box.innerHTML = ''; btn.classList.remove('on'); btn.setAttribute('aria-expanded', 'false');
                btn.querySelector('span').textContent = 'গান শুনুন: ' + SONG_TITLE; return;
            }
            // ক্লিকের পরেই YouTube লোড হয় (নিজে থেকে নয়); youtube-nocookie ডোমেইন, ভিডিও দৃশ্যমান থাকে
            box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + SONG_ID + '?autoplay=1&loop=1&playlist=' + SONG_ID + '&rel=0&playsinline=1" title="' + SONG_TITLE + '" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>' +
                '<p class="bj-credit">গান: Sifat Rizwan Nafi-র YouTube ভিডিও থেকে</p>';
            box.classList.add('open'); btn.classList.add('on'); btn.setAttribute('aria-expanded', 'true');
            btn.querySelector('span').textContent = 'গান বন্ধ করুন';
        });
    }

    function addHomeSection() {
        if (!/^\/(index(\.html)?)?$/.test(location.pathname) || document.getElementById('bijoy-offers')) return;
        var anchor = document.querySelector('.part-categories-section');
        if (!anchor || !anchor.parentNode) return;
        var s = document.createElement('section');
        s.id = 'bijoy-offers'; s.className = 'bj-offers';
        s.innerHTML =
            '<div class="bj-wrap">' +
            '<div class="bj-offhead"><h3>পুরো ডিসেম্বর জুড়ে চলমান অফার</h3><a href="bijoy-offers.html">সব অফারের বিস্তারিত →</a></div>' +
            '<div class="bj-cards">' +
            '<div class="bj-card c1"><div class="bj-big">' + PERCENT + '% ছাড়</div><p>চেকআউটে কুপন কোডটি দিন, পণ্যের দামে ছাড় পান (সর্বোচ্চ ৳' + MAXOFF + ' পর্যন্ত)।</p>' +
            '<div class="bj-row"><span class="bj-codebox">' + CODE + '</span><button type="button" id="bjCopy">কোড কপি করুন</button></div></div>' +
            '<div class="bj-card c2"><div class="bj-big">ফ্রি ডেলিভারি</div><p>৳' + MIN + ' বা এর বেশি দামের পণ্য কিনলে সারা বাংলাদেশে ডেলিভারি চার্জ লাগবে না।</p>' +
            '<div class="bj-row"><a class="bj-btn" href="bijoy-offers.html#free">ডেলিভারি অফারের বিস্তারিত</a></div></div>' +
            '</div></div>';
        anchor.parentNode.insertBefore(s, anchor);
        var b = document.getElementById('bjCopy');
        if (b) b.addEventListener('click', function () { copyCode(b); });
        if (location.hash === '#bijoy-offers') { try { s.scrollIntoView(); } catch (e) {} }
    }

    if (preview) { start(null, 'live'); return; }
    try {
        fetch(((typeof BACKEND_URL !== 'undefined' && BACKEND_URL) || '') + '/api/orders/promo')
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (p) {
                if (!p) return;
                if (p.bijoy === true) start(p, 'live');
                else if (p.teaser === true) start(p, 'teaser');
            })
            .catch(function () {});
    } catch (e) {}
})();
