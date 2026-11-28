// ===== সাইটজুড়ে চ্যাট উইজেট =====
// টপ-রাইট কর্নারে ভাসমান "সাপোর্ট" বাটন (Super Admin/প্ল্যাটফর্ম চ্যাট) + product.html থেকে
// window.openVendorChat() কল করে ভেন্ডর চ্যাট খোলার সুযোগ — শুধু লগইন করা কাস্টমারদের জন্য।
// socket.io-client (CDN script) এই ফাইলের আগে লোড হওয়া লাগবে — customer-auth.js এর পরে, এই ফাইলটা।
(function () {
    // এই স্ক্রিপ্টটা root থেকে (chat-widget.js) নাকি সাবফোল্ডার থেকে (../chat-widget.js) লোড হয়েছে
    // সেটা নিজে থেকে বের করে নেয়, যাতে login.html রিডাইরেক্ট লিংক সব পেজেই সঠিক পথে যায়
    function getBasePath() {
        const scripts = document.getElementsByTagName('script');
        for (let i = 0; i < scripts.length; i++) {
            const src = scripts[i].getAttribute('src') || '';
            if (src.indexOf('chat-widget.js') !== -1) {
                return src.slice(0, src.lastIndexOf('chat-widget.js'));
            }
        }
        return '';
    }
    const BASE_PATH = getBasePath();
    const WA_NUMBER = '8801718381066';
    const WA_URL = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('আসসালামু আলাইকুম, Smart Tech Zone থেকে জানতে চাই।');
    const WA_ICON_SMALL = '<svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C9.4 3 4.02 8.37 4.02 15c0 2.12.55 4.19 1.6 6.01L4 29l8.2-1.58A12 12 0 0 0 16.04 27C22.67 27 28.05 21.63 28.05 15S22.67 3 16.04 3zm0 21.96c-1.8 0-3.56-.48-5.1-1.4l-.37-.22-4.87.94.99-4.74-.24-.39A9.93 9.93 0 0 1 6.06 15c0-5.5 4.48-9.98 9.98-9.98S26.02 9.5 26.02 15s-4.48 9.96-9.98 9.96zm5.47-7.46c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z"/></svg>';
    const GUEST_KEY = 'stzGuestChat';

    let socket = null;
    let imgComposer = null; // ছবি পাঠানোর কম্পোজার (chat-images.js লোড হলে তৈরি হয়)
    let imgBtn = null;
    function loadImgLib(cb) {
        if (window.STZChatImages) return cb();
        const sc = document.createElement('script');
        sc.src = BASE_PATH + 'chat-images.js';
        sc.onload = cb;
        document.head.appendChild(sc);
    }
    let currentThread = null; // এখন প্যানেলে যে থ্রেড খোলা আছে
    let currentProductId = null; // প্রোডাক্ট পেজ থেকে চ্যাট খুললে সেই প্রোডাক্ট (প্রথম মেসেজের সাথে প্রোডাক্ট কার্ড যায়)
    let panelOpen = false;

    function isLoggedIn() {
        return !!(typeof getCustomerToken === 'function' && getCustomerToken() && typeof getCustomerData === 'function' && getCustomerData());
    }

    // ===== অতিথি চ্যাট: লগইন ছাড়া নাম + মোবাইল দিয়ে। টোকেন শুধু এই ব্রাউজারে (localStorage), শুধু /api/chat এ চলে =====
    function guestSession() {
        try {
            const o = JSON.parse(localStorage.getItem(GUEST_KEY) || 'null');
            return o && o.token ? o : null;
        } catch (e) { return null; }
    }
    function saveGuestSession(o) { try { localStorage.setItem(GUEST_KEY, JSON.stringify(o)); } catch (e) { /* ব্রাউজার আটকালে এই ভিজিটে চলবে না */ } }
    function clearGuestSession() { try { localStorage.removeItem(GUEST_KEY); } catch (e) { } }
    // লগইন করা কাস্টমার হলে তার টোকেন, না হলে অতিথি টোকেন
    function chatToken() {
        if (isLoggedIn()) return getCustomerToken();
        const g = guestSession();
        return g ? g.token : '';
    }
    function chatFetch(url, options) {
        const o = options || {};
        const headers = Object.assign({ 'Content-Type': 'application/json' }, o.headers || {});
        const t = chatToken();
        if (t) headers.Authorization = `Bearer ${t}`;
        return fetch(url, Object.assign({}, o, { headers }));
    }

    function goToLogin() {
        // লগইন পপ-আপ একই পেজের ওপর খোলে (চ্যাট খোলা অবস্থাতেই); না থাকলে আগের মতো লগইন পেজ
        if (typeof stzOpenLogin === 'function') { stzOpenLogin({ message: 'চ্যাট করতে আগে লগইন করুন।' }); return; }
        const redirect = encodeURIComponent(window.location.pathname.split('/').pop() || 'index.html');
        window.location.href = `${BASE_PATH}login.html?redirect=${redirect}`;
    }

    // ===================== UI তৈরি =====================
    function injectStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes stzSway {
                0%, 100% { transform: rotate(-7deg); }
                50% { transform: rotate(7deg); }
            }
            /* আগে Netlify হোস্টিং "Powered by Netlify" ব্যাজ bottom-right কোণায় বসিয়ে দিচ্ছিল
               বলে চ্যাট বাটনের bottom অফসেট বাড়িয়ে (86px/74px) রাখা হয়েছিল, যাতে বাটনটা ব্যাজের
               সাথে না মিলে যায়। এখন Netlify Project configuration থেকে সেই ব্যাজ বন্ধ করে দেওয়া
               হয়েছে (আর দেখা যায় না), তাই বাটনটা আবার আগের জায়গায় (নিচে) ফিরিয়ে আনা হলো। */
            #stzChatFab {
                position: fixed; bottom: 22px; right: 22px; z-index: 9998;
                width: 64px; height: 64px; padding: 0;
                background: #25D366; border: none; border-radius: 50%; cursor: pointer; text-decoration: none; color: #fff;
                display: flex; align-items: center; justify-content: center;
                filter: drop-shadow(0 6px 14px rgba(0,0,0,0.3));
                transform-origin: 50% 100%;
                animation: stzSway 2.4s ease-in-out infinite;
            }
            #stzChatFab svg { display: block; pointer-events: none; }
            #stzChatFab:hover {
                animation-play-state: paused;
                filter: drop-shadow(0 10px 20px rgba(0,0,0,0.38));
            }
            @media (prefers-reduced-motion: reduce) {
                #stzChatFab { animation: none; }
            }
            #stzChatFab .stz-dot {
                position: absolute; top: -2px; right: 4px; width: 13px; height: 13px;
                background: #ffd400; border: 2px solid #fff; border-radius: 50%; display: none;
                box-shadow: 0 1px 3px rgba(0,0,0,0.3);
            }
            @media (max-width: 700px) {
                #stzChatFab { bottom: 16px; right: 14px; width: 52px; height: 52px; }
            }
            #stzChatPanel {
                position: fixed; bottom: 96px; right: 18px; z-index: 9999;
                width: 368px; max-width: calc(100vw - 24px); height: 540px; max-height: calc(100vh - 130px);
                background: #fff; border-radius: 18px; overflow: hidden;
                box-shadow: 0 20px 60px rgba(0,0,0,0.22), 0 6px 20px rgba(0,0,0,0.12);
                display: flex; flex-direction: column; font-family: Arial, sans-serif;
                transform-origin: bottom right;
                transform: scale(0.9) translateY(16px); opacity: 0; visibility: hidden; pointer-events: none;
                transition: transform .2s cubic-bezier(.2,.9,.3,1.2), opacity .18s ease, visibility 0s linear .2s;
            }
            #stzChatPanel.open {
                transform: scale(1) translateY(0); opacity: 1; visibility: visible; pointer-events: auto;
                transition: transform .2s cubic-bezier(.2,.9,.3,1.2), opacity .18s ease, visibility 0s;
            }
            @media (max-width: 700px) {
                #stzChatPanel {
                    bottom: 0; right: 0; left: 0; width: 100%; max-width: 100%;
                    height: 78vh; max-height: 78vh; border-radius: 18px 18px 0 0;
                    transform-origin: bottom center; transform: scale(0.96) translateY(24px);
                }
                #stzChatPanel.open { transform: scale(1) translateY(0); }
            }
            #stzChatPanelHeader {
                background: linear-gradient(120deg, #1fb36b, #0e8267); color: #fff; padding: 16px 18px; font-weight: bold; font-size: 14.5px;
                display: flex; justify-content: space-between; align-items: center; flex-shrink: 0;
            }
            #stzChatPanelHeader small { display: block; font-weight: normal; font-size: 11px; opacity: .9; margin-top: 3px; }
            #stzChatClose {
                background: rgba(255,255,255,0.18); border: none; color: #fff; font-size: 18px; cursor: pointer;
                line-height: 1; width: 28px; height: 28px; border-radius: 50%; flex-shrink: 0;
                display: flex; align-items: center; justify-content: center; transition: background .15s;
            }
            #stzChatClose:hover { background: rgba(255,255,255,0.32); }
            #stzChatMessages { flex: 1; overflow-y: auto; padding: 14px; background: #f6f7f9; }
            .stz-msg { max-width: 80%; margin-bottom: 10px; padding: 9px 13px; border-radius: 14px; font-size: 13.5px; line-height: 1.5; word-wrap: break-word; box-shadow: 0 1px 2px rgba(0,0,0,0.04); }
            .stz-msg.customer { background: #128c7e; color: #fff; margin-left: auto; border-bottom-right-radius: 4px; }
            .stz-msg.admin { background: #fff; color: #333; border: 1px solid #ececec; margin-right: auto; border-bottom-left-radius: 4px; }
            .stz-msg-time { font-size: 10px; opacity: .7; margin-top: 3px; }

            /* অ্যাডমিন Message Buyer থেকে দারাজ-স্টাইল অর্ডার-কার্ড পাঠালে — সাধারণ টেক্সটের বদলে
               ছবি/নাম/দাম সহ একটা মিনি প্রোডাক্ট কার্ড, এই ফ্লোটিং উইজেটেই সবচেয়ে বেশি দেখা হয় */
            .stz-msg.order-card-bubble { padding: 0; overflow: hidden; max-width: 88%; }
            .stz-msg.customer.order-card-bubble { background: #fff; color: #333; border: 1px solid #ececec; }
            .stz-ai-tag { display: inline-block; font-size: 10.5px; font-weight: 700; color: #4338ca; background: #eef2ff; border-radius: 8px; padding: 1px 8px; margin-bottom: 4px; }
            .stz-msg.order-card-bubble .stz-ai-tag { margin: 8px 0 0 11px; }
            .stz-ai-dots i { display: inline-block; width: 6px; height: 6px; margin: 0 2px; border-radius: 50%; background: #9ca3af; animation: stzAiDot 1s infinite ease-in-out; }
            .stz-ai-dots i:nth-child(2) { animation-delay: .15s; } .stz-ai-dots i:nth-child(3) { animation-delay: .3s; }
            @keyframes stzAiDot { 0%, 80%, 100% { opacity: .25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
            .stz-oc-body { display: flex; gap: 9px; padding: 10px 11px 7px; }
            .stz-oc-body img { width: 48px; height: 48px; object-fit: cover; border-radius: 6px; border: 1px solid #eee; flex-shrink: 0; background: #fafafa; }
            .stz-oc-info { min-width: 0; flex: 1; }
            .stz-oc-name { font-size: 12px; font-weight: 700; color: #222; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.35; }
            .stz-oc-meta { font-size: 10.5px; color: #888; margin-top: 3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            .stz-oc-price { font-size: 12px; font-weight: 800; color: #e74c3c; margin-top: 3px; }
            .stz-oc-footer { display: flex; justify-content: space-between; align-items: center; gap: 6px; padding: 6px 11px; background: #fafafa; border-top: 1px solid #f0f0f0; }
            .stz-oc-order-no { font-size: 10.5px; color: #777; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            .stz-oc-track-link { font-size: 10.5px; color: #fff; background: #e74c3c; padding: 3px 9px; border-radius: 10px; font-weight: 700; text-decoration: none; white-space: nowrap; }
            .stz-msg.order-card-bubble .stz-msg-time { padding: 0 11px 7px; opacity: .55; }
            #stzChatEmpty { color: #999; font-size: 13px; text-align: center; margin-top: 30px; }
            #stzChatInputRow { display: flex; gap: 8px; padding: 12px; border-top: 1px solid #eee; background: #fff; flex-shrink: 0; }
            #stzChatInput { flex: 1; border: 1px solid #e2e2e2; border-radius: 22px; padding: 10px 15px; font-size: 13.5px; font-family: Arial, sans-serif; background: #f6f7f9; }
            #stzChatInput:focus { outline: none; border-color: #128c7e; background: #fff; }
            #stzChatSend {
                background: linear-gradient(145deg, #25d366, #0e8267); color: #fff; border: none; border-radius: 50%;
                width: 40px; height: 40px; cursor: pointer; font-size: 15px; flex-shrink: 0;
                box-shadow: 0 3px 8px rgba(14,130,103,0.35);
            }
            #stzChatSend:disabled { background: #ccc; box-shadow: none; cursor: not-allowed; }
            .stz-hdr-actions { display: flex; align-items: center; gap: 8px; }
            #stzHdrWa { width: 28px; height: 28px; border-radius: 50%; background: rgba(255,255,255,0.18); color: #fff; display: flex; align-items: center; justify-content: center; text-decoration: none; transition: background .15s; }
            #stzHdrWa:hover { background: rgba(255,255,255,0.32); }
            #stzHdrWa svg { width: 17px; height: 17px; }
            /* অতিথির জন্য নাম + মোবাইল ফর্ম: .pre থাকলে মেসেজ/ইনপুট লুকিয়ে ফর্ম দেখায় */
            #stzChatPre, #stzChatOtp { display: none; flex: 1; overflow-y: auto; padding: 22px 22px 16px; background: #fff; flex-direction: column; text-align: left; }
            #stzChatPanel.pre #stzChatPre, #stzChatPanel.otp #stzChatOtp { display: flex; }
            #stzChatPanel.pre #stzChatMessages, #stzChatPanel.pre #stzChatInputRow, #stzChatPanel.pre #stzChatNotif, #stzChatPanel.pre #stzChatImgStrip, #stzChatPanel.pre #stzVerifyBar,
            #stzChatPanel.otp #stzChatMessages, #stzChatPanel.otp #stzChatInputRow, #stzChatPanel.otp #stzChatNotif, #stzChatPanel.otp #stzChatImgStrip, #stzChatPanel.otp #stzVerifyBar { display: none !important; }
            #stzChatPre .stz-pre-ico, #stzChatOtp .stz-pre-ico { width: 54px; height: 54px; border-radius: 50%; background: #e3f6ec; color: #0e8267; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px; }
            #stzChatPre .stz-pre-ico, #stzChatOtp .stz-pre-ico svg { width: 28px; height: 28px; }
            #stzChatPre h3, #stzChatOtp h3 { margin: 0 0 6px; font-size: 18px; color: #1d2030; text-align: center; }
            #stzChatOtp h3 span, #stzChatPre h3 span, #stzChatPre label em, #stzChatOtp label em, #stzChatOtp button em, #stzChatPre button em, #stzPreWa em, #stzVerifyBar em { font-style: normal; font-weight: 400; opacity: .7; font-size: .85em; }
            #stzChatPre p, #stzChatOtp p { margin: 0 0 14px; font-size: 13px; color: #5a6070; line-height: 1.5; text-align: center; }
            #stzChatPre p small, #stzChatOtp p small { display: block; margin-top: 3px; font-size: 11.5px; color: #8a90a0; }
            #stzChatPre label, #stzChatOtp label { font-size: 12px; font-weight: 700; color: #0e8267; margin: 8px 0 3px; }
            #stzChatPre input, #stzChatOtp input { border: none; border-bottom: 2px solid #d9dde5; padding: 9px 2px; font-size: 14.5px; font-family: Arial, sans-serif; background: transparent; color: #1d2030; border-radius: 0; }
            #stzChatPre input:focus, #stzChatOtp input:focus { outline: none; border-bottom-color: #0e8267; }
            #stzPreErr, #stzOtpErr { min-height: 18px; margin-top: 6px; font-size: 12px; color: #d6321f; }
            #stzPreStart, #stzOtpGo { margin-top: 8px; background: linear-gradient(120deg, #1fb36b, #0e8267); color: #fff; border: none; border-radius: 26px; padding: 13px 16px; font-size: 14.5px; font-weight: 700; cursor: pointer; box-shadow: 0 6px 16px rgba(14,130,103,0.3); }
            #stzPreStart:disabled, #stzOtpGo:disabled { opacity: .6; cursor: default; }
            #stzOtpCodeBox { display: flex; flex-direction: column; }
            #stzOtpCode { letter-spacing: 8px; font-size: 20px !important; text-align: center; }
            .stz-linkbtn { background: none; border: none; color: #0e8267; font-size: 12.5px; font-weight: 700; cursor: pointer; margin-top: 10px; padding: 4px; }
            #stzVerifyBar { display: none; flex-shrink: 0; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 14px; background: #fff8e6; border-bottom: 1px solid #f3e3b3; font-size: 12px; color: #7a5b00; }
            #stzVerifyBar.show { display: flex; }
            #stzVerifyBar em { display: block; }
            #stzVerifyBar button { background: #0e8267; color: #fff; border: none; border-radius: 14px; padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap; }
            #stzPreWa { margin-top: 10px; display: flex; align-items: center; justify-content: center; gap: 8px; border: 1.5px solid #25d366; color: #0e8267; border-radius: 26px; padding: 10px 14px; font-size: 13.5px; font-weight: 700; text-decoration: none; }
            #stzPreWa:hover { background: #f0fbf5; }
            #stzChatPre .stz-pre-note { margin-top: auto; padding-top: 12px; font-size: 11px; color: #8a90a0; text-align: center; }
            #stzChatNotif { display: none; flex-shrink: 0; padding: 8px 14px; background: #fff7f5; border-bottom: 1px solid #f3dcd8; font-size: 12px; color: #7a3b32; align-items: center; justify-content: space-between; gap: 8px; }
            #stzChatNotif.show { display: flex; }
            #stzChatNotif button { background: #e74c3c; color: #fff; border: none; border-radius: 14px; padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap; }
            #stzChatNotif button.link { background: none; color: #b0382a; text-decoration: underline; padding: 0; font-weight: 600; }
            #stzChatNotif button:disabled { opacity: .6; cursor: default; }
        `;
        document.head.appendChild(style);
    }

    function injectDom() {
        // কর্নারের বাটন: সবুজ WhatsApp-স্টাইল আইকন, চাপলে সাইটের চ্যাট প্যানেল খোলে (mobile.com.bd-র মতো)।
        // লগইন করা না থাকলে প্যানেলে আগে নাম + মোবাইল নম্বরের ফর্ম আসে (অতিথি চ্যাট)।
        const fab = document.createElement('button');
        fab.id = 'stzChatFab';
        fab.type = 'button';
        fab.title = 'চ্যাট করুন / Chat with us';
        fab.setAttribute('aria-label', 'Chat');
        fab.innerHTML = '<svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true" focusable="false"><path fill="#fff" d="M16.04 3C9.4 3 4.02 8.37 4.02 15c0 2.12.55 4.19 1.6 6.01L4 29l8.2-1.58A12 12 0 0 0 16.04 27C22.67 27 28.05 21.63 28.05 15S22.67 3 16.04 3zm0 21.96c-1.8 0-3.56-.48-5.1-1.4l-.37-.22-4.87.94.99-4.74-.24-.39A9.93 9.93 0 0 1 6.06 15c0-5.5 4.48-9.98 9.98-9.98S26.02 9.5 26.02 15s-4.48 9.96-9.98 9.96zm5.47-7.46c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z"/></svg><span class="stz-dot" id="stzChatDot"></span>';
        fab.onclick = function () { openPlatformChat(); };
        document.body.appendChild(fab);

        const panel = document.createElement('div');
        panel.id = 'stzChatPanel';
        panel.innerHTML = `
            <div id="stzChatPanelHeader">
                <div>
                    <span id="stzChatTitle">Smart Tech Zone সাপোর্ট</span>
                    <small id="stzChatSubtitle"></small>
                </div>
                <div class="stz-hdr-actions">
                    <a id="stzHdrWa" href="${WA_URL}" target="_blank" rel="noopener" title="WhatsApp-এ মেসেজ করুন" aria-label="WhatsApp">${WA_ICON_SMALL}</a>
                    <button id="stzChatClose">×</button>
                </div>
            </div>
            <div id="stzChatPre">
                <div class="stz-pre-ico">${WA_ICON_SMALL}</div>
                <h3>আমাদের সাথে চ্যাট করুন <span>Chat with us</span></h3>
                <p>পার্টস, দাম, ডেলিভারি বা অর্ডার নিয়ে যা জানার আছে লিখুন, আমরা দ্রুত উত্তর দেব।<small>Ask about parts, prices, delivery or your order. We reply quickly.</small></p>
                <label for="stzPreName">আপনার নাম <em>Your name</em></label>
                <input id="stzPreName" type="text" maxlength="60" placeholder="পুরো নাম / Full name" autocomplete="name">
                <label for="stzPreMobile">মোবাইল নম্বর <em>Mobile number</em></label>
                <input id="stzPreMobile" type="tel" inputmode="tel" maxlength="14" placeholder="01XXXXXXXXX" autocomplete="tel">
                <div id="stzPreErr" role="alert"></div>
                <button id="stzPreStart" type="button">চ্যাট শুরু করুন <em>Start chat</em> ➤</button>
                <a id="stzPreWa" href="${WA_URL}" target="_blank" rel="noopener">${WA_ICON_SMALL}<span>WhatsApp-এ মেসেজ করুন <em>Message on WhatsApp</em></span></a>
                <div class="stz-pre-note">আপনার তথ্য শুধু সাপোর্টের জন্য ব্যবহার হবে। / Your details are used only for support.</div>
            </div>
            <div id="stzChatOtp">
                <div class="stz-pre-ico">${WA_ICON_SMALL}</div>
                <h3 id="stzOtpTitle"></h3>
                <p id="stzOtpText"></p>
                <div id="stzOtpCodeBox">
                    <label for="stzOtpCode">৬ সংখ্যার কোড <em>6-digit code</em></label>
                    <input id="stzOtpCode" type="text" inputmode="numeric" maxlength="6" placeholder="------" autocomplete="one-time-code">
                </div>
                <div id="stzOtpErr" role="alert"></div>
                <button id="stzOtpGo" type="button"></button>
                <button id="stzOtpResend" class="stz-linkbtn" type="button">আবার কোড পাঠান <em>Send the code again</em></button>
                <button id="stzOtpAlt" class="stz-linkbtn" type="button"></button>
            </div>
            <div id="stzChatNotif"></div>
            <div id="stzVerifyBar"><span>নম্বর যাচাই করলে অর্ডারের তথ্য এখানে দেখা যায় <em>Verify your phone to see your orders here</em></span><button type="button" id="stzVerifyGo">যাচাই করুন</button></div>
            <div id="stzChatMessages"><div id="stzChatEmpty">মেসেজ লোড হচ্ছে...</div></div>
            <div class="stzimg-strip" id="stzChatImgStrip"></div>
            <div id="stzChatInputRow">
                <input type="text" id="stzChatInput" placeholder="মেসেজ লিখুন..." maxlength="2000">
                <button id="stzChatSend">➤</button>
            </div>
        `;
        document.body.appendChild(panel);

        document.getElementById('stzChatClose').onclick = closePanel;
        document.getElementById('stzChatSend').onclick = sendMessage;
        document.getElementById('stzPreStart').onclick = startGuestChat;
        document.getElementById('stzOtpGo').onclick = otpGo;
        document.getElementById('stzOtpResend').onclick = otpSend;
        document.getElementById('stzOtpAlt').onclick = otpAlt;
        document.getElementById('stzVerifyGo').onclick = function () { const g = guestSession(); if (g) showOtp('verify', { phone: g.phone }); };
        document.getElementById('stzOtpCode').addEventListener('keydown', function (e) { if (e.key === 'Enter') otpGo(); });
        document.getElementById('stzPreMobile').addEventListener('keydown', function (e) { if (e.key === 'Enter') startGuestChat(); });
        document.getElementById('stzPreName').addEventListener('keydown', function (e) { if (e.key === 'Enter') document.getElementById('stzPreMobile').focus(); });

        // ছবি পাঠানোর বাটন (সর্বোচ্চ ৪টা) — শেয়ার্ড chat-images.js এই ফাইলের পাশ থেকেই নিজে লোড হয়, তাই
        // যে পেজে চ্যাট উইজেট আছে সেখানে আলাদা script ট্যাগ বসাতে হয় না
        loadImgLib(function () {
            imgComposer = STZChatImages.create({
                strip: document.getElementById('stzChatImgStrip'),
                uploadUrl: `${BACKEND_URL}/api/chat/upload`,
                fetcher: function (url, init) {
                    const token = chatToken();
                    return fetch(url, Object.assign({}, init, { headers: token ? { Authorization: `Bearer ${token}` } : {} }));
                }
            });
            const b = STZChatImages.buildButton(function (files) { imgComposer.add(files); });
            imgBtn = b.btn;
            const row = document.getElementById('stzChatInputRow');
            row.insertBefore(b.btn, document.getElementById('stzChatInput'));
            row.appendChild(b.input);
            STZChatImages.bindLightbox(document.getElementById('stzChatMessages'));
        });
        document.getElementById('stzChatInput').addEventListener('keydown', function (e) {
            if (e.key === 'Enter') sendMessage();
        });
    }

    function openPanel() {
        panelOpen = true;
        document.getElementById('stzChatPanel').classList.add('open');
        document.getElementById('stzChatDot').style.display = 'none';
        refreshNotifStrip();
    }
    function closePanel() {
        panelOpen = false;
        document.getElementById('stzChatPanel').classList.remove('open');
    }

    function escapeHtml(s) {
        return (s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function timeLabel(iso) {
        try {
            const d = new Date(iso);
            return d.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' });
        } catch (e) { return ''; }
    }

    function fmtPrice(n) {
        return Number(n || 0).toLocaleString('en-US');
    }
    function resolveImgSrc(url) {
        if (!url) return '';
        return url.startsWith('http') ? url : `${BACKEND_URL}${url}`;
    }

    // সাধারণ টেক্সট বা অ্যাডমিনের পাঠানো রিচ অর্ডার-কার্ড — দুটোর জন্যই একই জায়গা থেকে HTML বানানো
    // হয় (renderMessages আর appendMessage দুই জায়গাতেই ব্যবহার হয়)
    function messageBubbleHtml(m) {
        if (m.type === 'order_card' && m.orderCard) {
            const c = m.orderCard;
            const img = resolveImgSrc(c.itemImage);
            return `
                <div class="stz-oc-body">
                    ${img ? `<img src="${img}" alt="" onerror="this.style.display='none'">` : ''}
                    <div class="stz-oc-info">
                        <div class="stz-oc-name">${escapeHtml(c.itemName)}</div>
                        ${c.itemVariant ? `<div class="stz-oc-meta">Color Family: ${escapeHtml(c.itemVariant)}</div>` : ''}
                        <div class="stz-oc-price">৳${fmtPrice(c.itemPrice)} × ${c.itemQuantity}${c.extraItemsCount > 0 ? ` <span style="color:#999;font-weight:400;">+${c.extraItemsCount} আরো</span>` : ''}</div>
                    </div>
                </div>
                <div class="stz-oc-footer">
                    <span class="stz-oc-order-no">অর্ডার #${escapeHtml(c.orderNumber)} · মোট ৳${fmtPrice(c.totalPrice)}</span>
                    <a class="stz-oc-track-link" href="${BASE_PATH}track.html?order=${encodeURIComponent(c.orderNumber)}">ট্র্যাক করুন</a>
                </div>
                <div class="stz-msg-time">${timeLabel(m.createdAt)}</div>
            `;
        }
        if (m.type === 'product_card' && m.productCard) {
            const c = m.productCard;
            const img = resolveImgSrc(c.image);
            return `
                <div class="stz-oc-body">
                    ${img ? `<img src="${img}" alt="" onerror="this.style.display='none'">` : ''}
                    <div class="stz-oc-info">
                        <div class="stz-oc-name">${escapeHtml(c.name)}</div>
                        ${c.variantLabel ? `<div class="stz-oc-meta">${escapeHtml(c.variantLabel)}</div>` : ''}
                        <div class="stz-oc-price">৳${fmtPrice(c.price)}${c.originalPrice > c.price ? ` <span style="color:#aaa;font-weight:400;text-decoration:line-through;">৳${fmtPrice(c.originalPrice)}</span>` : ''}</div>
                    </div>
                </div>
                <div class="stz-oc-footer">
                    <span class="stz-oc-order-no">${m.senderType === 'customer' ? 'আপনি এই প্রোডাক্ট নিয়ে জানতে চাইছেন' : 'প্রোডাক্ট'}</span>
                    <a class="stz-oc-track-link" href="${escapeHtml(c.path || '#')}">প্রোডাক্ট দেখুন</a>
                </div>
                <div class="stz-msg-time">${timeLabel(m.createdAt)}</div>
            `;
        }
        const grid = window.STZChatImages ? STZChatImages.gridHtml(m.images, resolveImgSrc) : '';
        return `${grid}${m.text ? `<div>${escapeHtml(m.text)}</div>` : ''}<div class="stz-msg-time">${timeLabel(m.createdAt)}</div>`;
    }
    function messageBubbleClass(m) {
        return `stz-msg ${m.senderType}${(m.type === 'order_card' || m.type === 'product_card') ? ' order-card-bubble' : ''}`;
    }

    function renderMessages(messages) {
        const wrap = document.getElementById('stzChatMessages');
        if (!messages || messages.length === 0) {
            wrap.innerHTML = '<div id="stzChatEmpty">এখনো কোনো মেসেজ নেই — নিচে লিখে শুরু করুন।</div>';
            return;
        }
        wrap.innerHTML = messages.map((m) => `
            <div class="${messageBubbleClass(m)}">
                ${m.isAi ? '<div class="stz-ai-tag">🤖 AI সহকারী</div>' : ''}${messageBubbleHtml(m)}
            </div>
        `).join('');
        wrap.scrollTop = wrap.scrollHeight;
    }

    function appendMessage(m) {
        const wrap = document.getElementById('stzChatMessages');
        const empty = document.getElementById('stzChatEmpty');
        if (empty) empty.remove();
        const div = document.createElement('div');
        div.className = messageBubbleClass(m);
        div.innerHTML = (m.isAi ? '<div class="stz-ai-tag">🤖 AI সহকারী</div>' : '') + messageBubbleHtml(m);
        const tp = document.getElementById('stzAiTyping');
        if (tp) tp.remove();
        wrap.appendChild(div);
        wrap.scrollTop = wrap.scrollHeight;
    }


    // AI সহকারী "লিখছে..." — সার্ভার chat:typing পাঠায়; ভুলবশত অন থেকে গেলে ৪৫ সেকেন্ডে নিজে মুছে যায়
    let aiTypingTimer = null;
    function setAiTyping(on) {
        const wrap = document.getElementById('stzChatMessages');
        if (!wrap) return;
        const old = document.getElementById('stzAiTyping');
        if (old) old.remove();
        clearTimeout(aiTypingTimer);
        if (!on) return;
        const el = document.createElement('div');
        el.id = 'stzAiTyping';
        el.className = 'stz-msg admin stz-ai-typing';
        el.innerHTML = '<div class="stz-ai-tag">🤖 AI সহকারী</div><span class="stz-ai-dots"><i></i><i></i><i></i></span>';
        wrap.appendChild(el);
        wrap.scrollTop = wrap.scrollHeight;
        aiTypingTimer = setTimeout(function () { setAiTyping(false); }, 45000);
    }

    // ===================== API কল =====================
    async function openThread(type, productId, productName) {
        const res = await chatFetch(`${BACKEND_URL}/api/chat/threads`, {
            method: 'POST',
            body: JSON.stringify({ type, productId: productId || undefined, productName: productName || undefined })
        });
        if (!res.ok) { const err = new Error('থ্রেড খোলা যায়নি'); err.status = res.status; throw err; }
        const data = await res.json();
        return data.thread;
    }

    async function loadMessages(threadId) {
        const res = await chatFetch(`${BACKEND_URL}/api/chat/threads/${threadId}/messages`);
        if (!res.ok) throw new Error('মেসেজ লোড করা যায়নি');
        return res.json();
    }

    async function markRead(threadId) {
        try { await chatFetch(`${BACKEND_URL}/api/chat/threads/${threadId}/read`, { method: 'POST' }); } catch (e) { /* নন-ক্রিটিক্যাল */ }
    }

    // পর্দা: 'pre' (নাম + মোবাইল ফর্ম), 'otp' (কোড দেওয়ার পর্দা), 'chat'
    function setView(v) {
        const p = document.getElementById('stzChatPanel');
        p.classList.toggle('pre', v === 'pre');
        p.classList.toggle('otp', v === 'otp');
    }
    function normPhone(v) {
        let p = String(v || '').replace(/[\s-()]/g, '');
        if (p.indexOf('+880') === 0) p = '0' + p.slice(4);
        else if (p.indexOf('880') === 0 && p.length > 10) p = '0' + p.slice(3);
        return p;
    }
    async function postJson(url, body, useAuth) {
        const init = { method: 'POST', body: JSON.stringify(body || {}) };
        const res = useAuth ? await chatFetch(url, init) : await fetch(url, Object.assign({ headers: { 'Content-Type': 'application/json' } }, init));
        const data = await res.json().catch(() => ({}));
        return { ok: res.ok, status: res.status, data };
    }

    // ===== OTP পর্দা: mode 'resume' (আগের চ্যাট ফেরানো) বা 'verify' (নিজের নম্বর যাচাই) =====
    let otp = { mode: '', phone: '', name: '', sent: false, timer: null };
    function otpRender() {
        const isResume = otp.mode === 'resume';
        document.getElementById('stzOtpTitle').innerHTML = isResume ? 'আবার স্বাগতম <span>Welcome back</span>' : 'নম্বর যাচাই করুন <span>Verify your number</span>';
        document.getElementById('stzOtpText').innerHTML = isResume
            ? 'এই নম্বরে আগে চ্যাট হয়েছে। আগের চ্যাট চালু করতে SMS-এর ৬ সংখ্যার কোড দিন।<small>We found your earlier chat. Enter the 6-digit code we sent by SMS to continue.</small>'
            : otp.phone + ' নম্বরে ৬ সংখ্যার কোড SMS করা হবে। এতে আপনার অর্ডারের তথ্য নিরাপদ থাকে।<small>We send a 6-digit code by SMS. This keeps your order details private.</small>';
        document.getElementById('stzOtpCodeBox').style.display = otp.sent ? 'flex' : 'none';
        document.getElementById('stzOtpGo').innerHTML = !otp.sent ? 'কোড পাঠান <em>Send code</em>' : (isResume ? 'চ্যাট চালু করুন <em>Continue my chat</em>' : 'যাচাই করুন <em>Verify</em>');
        document.getElementById('stzOtpResend').style.display = otp.sent ? 'block' : 'none';
        document.getElementById('stzOtpAlt').innerHTML = isResume ? 'বরং নতুন চ্যাট শুরু করুন <em>Start a new chat instead</em>' : 'এখন না <em>Not now</em>';
    }
    function otpCooldown(sec) {
        const b = document.getElementById('stzOtpResend');
        clearInterval(otp.timer);
        let left = Math.max(0, Math.round(sec || 0));
        function tick() { b.disabled = left > 0; b.style.opacity = left > 0 ? '.5' : '1'; if (left <= 0) clearInterval(otp.timer); left--; }
        tick();
        if (left >= 0) otp.timer = setInterval(tick, 1000);
    }
    function showOtp(mode, o) {
        o = o || {};
        otp.mode = mode; otp.phone = o.phone || otp.phone; otp.name = o.name || otp.name;
        otp.sent = !!o.sent;
        document.getElementById('stzOtpErr').textContent = o.err || '';
        document.getElementById('stzOtpCode').value = '';
        otpRender();
        otpCooldown(o.sent ? (o.retryAfter || 60) : 0);
        setView('otp');
        document.getElementById('stzChatTitle').textContent = 'Smart Tech Zone';
        document.getElementById('stzChatSubtitle').textContent = 'নম্বর যাচাই / Verify';
    }
    async function otpSend() {
        const err = document.getElementById('stzOtpErr');
        const go = document.getElementById('stzOtpGo');
        err.textContent = ''; go.disabled = true;
        try {
            const r = otp.mode === 'resume'
                ? await postJson(`${BACKEND_URL}/api/chat/guest/otp`, { phone: otp.phone }, false)
                : await postJson(`${BACKEND_URL}/api/chat/guest/verify/otp`, {}, true);
            if (r.ok && r.data.verified) { markVerified(); openPlatformChat(); return; }
            if (!r.ok) { err.textContent = r.data.error || 'কোড পাঠানো যায়নি। আবার চেষ্টা করুন।'; otpCooldown(r.data.retryAfter || 0); }
            else { otp.sent = true; otpRender(); otpCooldown(r.data.retryAfter || 60); setTimeout(function () { try { document.getElementById('stzOtpCode').focus(); } catch (e) { } }, 100); }
        } catch (e) { err.textContent = 'ইন্টারনেট সংযোগ দেখুন, তারপর আবার চেষ্টা করুন।'; }
        go.disabled = false;
    }
    function markVerified() {
        const g = guestSession();
        if (g) { g.verified = true; saveGuestSession(g); }
    }
    async function otpGo() {
        if (!otp.sent) return otpSend();
        const err = document.getElementById('stzOtpErr');
        const go = document.getElementById('stzOtpGo');
        const code = document.getElementById('stzOtpCode').value.trim();
        if (!/^\d{6}$/.test(code)) { err.textContent = 'SMS-এ পাওয়া ৬ সংখ্যার কোড দিন। / Enter the 6-digit code.'; return; }
        err.textContent = ''; go.disabled = true;
        try {
            if (otp.mode === 'resume') {
                const r = await postJson(`${BACKEND_URL}/api/chat/guest/resume`, { phone: otp.phone, code }, false);
                if (!r.ok || !r.data.token) { err.textContent = r.data.error || 'কোডটি সঠিক নয়।'; go.disabled = false; return; }
                saveGuestSession({ token: r.data.token, name: r.data.name, phone: r.data.phone, verified: true });
                connectSocket();
            } else {
                const r = await postJson(`${BACKEND_URL}/api/chat/guest/verify/confirm`, { code }, true);
                if (!r.ok) { err.textContent = r.data.error || 'কোডটি সঠিক নয়।'; go.disabled = false; return; }
                markVerified();
            }
            go.disabled = false;
            openPlatformChat();
        } catch (e) { err.textContent = 'ইন্টারনেট সংযোগ দেখুন, তারপর আবার চেষ্টা করুন।'; go.disabled = false; }
    }
    async function otpAlt() {
        if (otp.mode !== 'resume') { openPlatformChat(); return; }
        const err = document.getElementById('stzOtpErr');
        err.textContent = '';
        try {
            const r = await postJson(`${BACKEND_URL}/api/chat/guest`, { name: otp.name, phone: otp.phone, fresh: true }, false);
            if (!r.ok || !r.data.token) { err.textContent = r.data.error || 'চ্যাট শুরু করা যায়নি।'; return; }
            saveGuestSession({ token: r.data.token, name: r.data.name, phone: r.data.phone, verified: false });
            connectSocket();
            openPlatformChat();
        } catch (e) { err.textContent = 'ইন্টারনেট সংযোগ দেখুন, তারপর আবার চেষ্টা করুন।'; }
    }
    // অতিথির নম্বর যাচাই না হয়ে থাকলে চ্যাটের ওপরে "যাচাই করুন" ব্যানার
    async function refreshVerifyBar() {
        const bar = document.getElementById('stzVerifyBar');
        if (!bar) return;
        bar.classList.remove('show');
        const g = guestSession();
        if (isLoggedIn() || !g || g.verified) return;
        try {
            const res = await chatFetch(`${BACKEND_URL}/api/chat/guest/me`);
            if (!res.ok) return;
            const d = await res.json();
            if (d.verified) { markVerified(); return; }
            bar.classList.add('show');
        } catch (e) { /* ব্যানার ঐচ্ছিক */ }
    }

    function showPreChat() {
        setView('pre');
        document.getElementById('stzChatTitle').textContent = 'Smart Tech Zone';
        document.getElementById('stzChatSubtitle').textContent = 'সাপোর্ট / Support';
        document.getElementById('stzPreErr').textContent = '';
        const g = guestSession();
        const nm = document.getElementById('stzPreName');
        const mb = document.getElementById('stzPreMobile');
        if (g && !nm.value) { nm.value = g.name || ''; mb.value = g.phone || ''; }
        setTimeout(function () { try { (nm.value ? mb : nm).focus(); } catch (e) { } }, 250);
    }

    async function startGuestChat() {
        const name = document.getElementById('stzPreName').value.trim();
        const phone = document.getElementById('stzPreMobile').value.trim();
        const err = document.getElementById('stzPreErr');
        const btn = document.getElementById('stzPreStart');
        err.textContent = '';
        if (name.length < 2) { err.textContent = 'আপনার নাম লিখুন। / Please enter your name.'; return; }
        if (!/^(\+?88)?01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ''))) { err.textContent = 'সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)। / Enter a valid mobile number.'; return; }
        btn.disabled = true;
        try {
            const res = await fetch(`${BACKEND_URL}/api/chat/guest`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, phone })
            });
            const data = await res.json().catch(() => ({}));
            if (res.ok && data.resume) {
                // এই নম্বরে আগের চ্যাট আছে: কোড পাঠানো হয়েছে, OTP পর্দা
                btn.disabled = false;
                showOtp('resume', { phone: normPhone(phone), name, sent: !data.sendError, err: data.sendError || '', retryAfter: data.retryAfter });
                return;
            }
            if (!res.ok || !data.token) { err.textContent = data.error || 'চ্যাট শুরু করা যায়নি। আবার চেষ্টা করুন।'; btn.disabled = false; return; }
            saveGuestSession({ token: data.token, name: data.name, phone: data.phone, verified: !!data.verified });
            connectSocket();
            btn.disabled = false;
            openPlatformChat();
        } catch (e) {
            err.textContent = 'ইন্টারনেট সংযোগ দেখুন, তারপর আবার চেষ্টা করুন। / Check your connection and try again.';
            btn.disabled = false;
        }
    }

    async function openPlatformChat() {
        currentProductId = null;
        openPanel();
        if (!chatToken()) { showPreChat(); return; }
        setView('chat');
        document.getElementById('stzChatTitle').textContent = 'Smart Tech Zone সাপোর্ট';
        document.getElementById('stzChatSubtitle').textContent = 'আমরা দ্রুত উত্তর দিই / We reply quickly';
        document.getElementById('stzChatMessages').innerHTML = '<div id="stzChatEmpty">মেসেজ লোড হচ্ছে...</div>';
        try {
            currentThread = await openThread('platform');
            if (imgComposer) imgComposer.clear();
            const messages = await loadMessages(currentThread._id);
            renderMessages(messages);
            markRead(currentThread._id);
            refreshVerifyBar();
        } catch (e) {
            // অতিথির টোকেনের মেয়াদ শেষ বা অকেজো হলে আবার ফর্ম
            if (!isLoggedIn() && e && (e.status === 401 || e.status === 403 || e.status === 404)) { clearGuestSession(); showPreChat(); return; }
            document.getElementById('stzChatMessages').innerHTML = '<div id="stzChatEmpty">চ্যাট লোড করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।</div>';
        }
    }

    // product.html-এর "চ্যাট করুন" বাটন থেকে কল হয়
    window.openVendorChat = async function (productId, productName) {
        if (!isLoggedIn()) return goToLogin();
        currentProductId = productId || null;
        openPanel();
        setView('chat');
        document.getElementById('stzChatTitle').textContent = 'Smart Tech Zone (ভেন্ডর)';
        document.getElementById('stzChatSubtitle').textContent = productName ? `প্রসঙ্গ: ${productName}` : '';
        document.getElementById('stzChatMessages').innerHTML = '<div id="stzChatEmpty">মেসেজ লোড হচ্ছে...</div>';
        try {
            currentThread = await openThread('vendor', productId, productName);
            if (imgComposer) imgComposer.clear();
            const messages = await loadMessages(currentThread._id);
            renderMessages(messages);
            markRead(currentThread._id);
        } catch (e) {
            document.getElementById('stzChatMessages').innerHTML = '<div id="stzChatEmpty">চ্যাট লোড করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।</div>';
        }
    };

    async function sendMessage() {
        const input = document.getElementById('stzChatInput');
        const text = input.value.trim();
        const hasImages = !!(imgComposer && imgComposer.count() > 0);
        if ((!text && !hasImages) || !currentThread) return;
        const sendBtn = document.getElementById('stzChatSend');
        sendBtn.disabled = true;
        if (imgBtn) imgBtn.disabled = true;
        try {
            const images = hasImages ? await imgComposer.upload() : [];
            const res = await chatFetch(`${BACKEND_URL}/api/chat/threads/${currentThread._id}/messages`, {
                method: 'POST',
                body: JSON.stringify({ text, images, productId: currentProductId || undefined })
            });
            if (res.ok) {
                const data = await res.json();
                if (data.card) appendMessage(data.card);
                appendMessage(data.message);
                if (data.card) currentProductId = null; // কার্ড একবারই যায়
                input.value = '';
                if (imgComposer) imgComposer.clear();
            } else if (imgComposer) {
                const d = await res.json().catch(() => ({}));
                imgComposer.setNote(d.error || 'মেসেজ পাঠানো যায়নি');
            }
        } catch (e) {
            if (imgComposer) imgComposer.setNote(e.message || 'মেসেজ পাঠানো যায়নি');
        }
        sendBtn.disabled = false;
        if (imgBtn) imgBtn.disabled = false;
        input.focus();
    }

    // ===================== Browser push notifications =====================
    // কাস্টমার সাইটে না থাকলে (ট্যাব বন্ধ) অ্যাডমিনের রিপ্লাই ব্রাউজার নোটিফিকেশনে আসে। চ্যাট প্যানেলের ওপরে
    // "Turn on notifications" বাটনে চাপলে তবেই ব্রাউজার Allow জিজ্ঞেস করে (জোর করে পপআপ আসে না)।
    // সার্ভারে VAPID কী সেট না থাকলে এই স্ট্রিপ কিছুই দেখায় না।
    let pushPublicKey = null;
    function pushSupported() { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }
    function b64ToU8(b64) {
        const pad = '='.repeat((4 - b64.length % 4) % 4);
        const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
        const out = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
        return out;
    }
    async function pushServerKey() {
        if (pushPublicKey !== null) return pushPublicKey;
        try {
            const r = await fetch(`${BACKEND_URL}/api/chat/push/public-key`);
            const d = await r.json();
            pushPublicKey = d.enabled ? d.publicKey : '';
        } catch (e) { pushPublicKey = ''; }
        return pushPublicKey;
    }
    async function currentPushSub() {
        try {
            const reg = await navigator.serviceWorker.getRegistration('/');
            return reg ? await reg.pushManager.getSubscription() : null;
        } catch (e) { return null; }
    }
    async function savePushSub(sub) {
        await customerAuthFetch(`${BACKEND_URL}/api/chat/push/subscribe`, { method: 'POST', body: JSON.stringify({ subscription: sub.toJSON() }) });
    }
    async function enablePush() {
        const key = await pushServerKey();
        if (!key) return;
        const perm = await Notification.requestPermission();
        if (perm !== 'granted') return;
        const reg = await navigator.serviceWorker.register('/sw.js');
        await navigator.serviceWorker.ready;
        let sub = await reg.pushManager.getSubscription();
        if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToU8(key) });
        await savePushSub(sub);
    }
    async function disablePush() {
        const sub = await currentPushSub();
        if (!sub) return;
        try { await customerAuthFetch(`${BACKEND_URL}/api/chat/push/unsubscribe`, { method: 'POST', body: JSON.stringify({ endpoint: sub.endpoint }) }); } catch (e) { /* নন-ক্রিটিক্যাল */ }
        try { await sub.unsubscribe(); } catch (e) { /* নন-ক্রিটিক্যাল */ }
    }
    async function refreshNotifStrip() {
        const box = document.getElementById('stzChatNotif');
        if (!box) return;
        box.classList.remove('show');
        box.innerHTML = '';
        if (!pushSupported() || !isLoggedIn()) return;
        if (!(await pushServerKey())) return;
        if (Notification.permission === 'denied') {
            box.innerHTML = '<span>Notifications are blocked in your browser settings.</span>';
            box.classList.add('show');
            return;
        }
        const sub = Notification.permission === 'granted' ? await currentPushSub() : null;
        if (sub) {
            box.innerHTML = '<span>&#128276; Notifications are on</span><button type="button" class="link" id="stzNotifOff">Turn off</button>';
            document.getElementById('stzNotifOff').onclick = async function () { this.disabled = true; await disablePush(); refreshNotifStrip(); };
        } else {
            box.innerHTML = '<span>Get notified when we reply</span><button type="button" id="stzNotifOn">Turn on notifications</button>';
            document.getElementById('stzNotifOn').onclick = async function () {
                this.disabled = true;
                try { await enablePush(); } catch (e) { /* ব্যর্থ হলে বাটন আবার আসবে */ }
                refreshNotifStrip();
            };
        }
        box.classList.add('show');
    }
    // একই ব্রাউজারে অন্য কাস্টমার লগইন করলে (বা সাবস্ক্রিপশন বদলালে) সার্ভারের রেকর্ড ঠিক রাখা
    async function syncPushSubscription() {
        if (!pushSupported() || Notification.permission !== 'granted') return;
        const sub = await currentPushSub();
        if (sub) { try { await savePushSub(sub); } catch (e) { /* নন-ক্রিটিক্যাল */ } }
    }
    // লগআউটের আগে customer-auth.js এটা ডাকে — লগআউট করা ব্রাউজারে আর অন্যের মেসেজ প্রিভিউ আসবে না
    window.stzChatBeforeLogout = async function () {
        if (!pushSupported()) return;
        await disablePush();
    };

    // ===================== রিয়েল-টাইম (Socket.io) =====================
    function connectSocket() {
        if (typeof io === 'undefined') return; // CDN স্ক্রিপ্ট লোড না হলে চ্যাট প্যানেল তবু কাজ করবে (শুধু রিয়েল-টাইম পুশ ছাড়া)
        const token = chatToken();
        if (!token) return;
        if (socket) { try { socket.disconnect(); } catch (e) { } socket = null; }
        socket = io(BACKEND_URL, { auth: { token } });
        socket.on('chat:new', function (payload) {
            const msg = payload && payload.message;
            const thread = payload && payload.thread;
            if (!msg || !thread) return;
            if (msg.isAi) setAiTyping(false);
            if (panelOpen && currentThread && String(currentThread._id) === String(thread._id)) {
                appendMessage(msg);
                markRead(thread._id);
            } else {
                document.getElementById('stzChatDot').style.display = 'block';
            }
        });
        socket.on('chat:typing', function (p) {
            if (p && panelOpen && currentThread && String(currentThread._id) === String(p.threadId)) setAiTyping(!!p.on);
        });
    }

    async function seedUnreadBadge() {
        try {
            const res = await chatFetch(`${BACKEND_URL}/api/chat/threads`);
            if (!res.ok) return;
            const threads = await res.json();
            if (threads.some((t) => t.unreadByCustomer)) {
                document.getElementById('stzChatDot').style.display = 'block';
            }
        } catch (e) { /* নন-ক্রিটিক্যাল */ }
    }

    function init() {
        if (typeof BACKEND_URL === 'undefined') return; // config.js লোড না থাকলে চ্যাট উইজেট চুপচাপ কিছু করবে না
        injectStyles();
        injectDom();
        if (!isLoggedIn() && guestSession()) { connectSocket(); seedUnreadBadge(); }
        if (isLoggedIn()) {
            connectSocket();
            seedUnreadBadge();
            syncPushSubscription();
            // পুশ নোটিফিকেশনে ট্যাপ করলে /account.html?openChat=1 — সরাসরি সাপোর্ট চ্যাট খুলে দেয়
            if (new URLSearchParams(window.location.search).get('openChat') === '1') openPlatformChat();
        }
    }

    document.addEventListener('DOMContentLoaded', init);
})();
