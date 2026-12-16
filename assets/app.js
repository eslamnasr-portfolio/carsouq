(function () {
  'use strict';

  // ---------------- data ----------------
  var BRANDS = ['تويوتا','هيونداي','كيا','نيسان','شيفروليه','فيات','ميتسوبيشي','سكودا','بيجو','رينو','بي واي دي','أوبل','سوزوكي','مرسيدس','بي إم دبليو','أخرى'];
  var GOVS = ['الشرقية','القاهرة','الجيزة','الإسكندرية','الدقهلية','المنوفية','القليوبية','الغربية','بورسعيد','الإسماعيلية','أسيوط','سوهاج','الفيوم','بني سويف'];
  var GEARS = ['أوتوماتيك','مانيوال'];
  var CONDITIONS = ['مستعمل','زيرو'];

  var DEMO_PHONE = '01000000000';
  var ITER = 12000;

  function car(o) { return o; }

  var SEED = [
    car({ id:'s15', brand:'بي واي دي', model:'F3', year:2023, price:395000, km:12000, gov:'الشرقية', gear:'أوتوماتيك', condition:'زيرو', phone:DEMO_PHONE, demo:true, hue:205, at:1765836000000, sellerName:'بائع تجريبي',
      desc:'زيرو لسه مستلمة، كرتونة وضمان الوكيل. العربية في العاشر من رمضان، والمعاينة في أي وقت.' }),
    car({ id:'s14', brand:'كيا', model:'سبورتاج', year:2021, price:1250000, km:41000, gov:'القاهرة', gear:'أوتوماتيك', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:18, at:1765830000000, sellerName:'بائع تجريبي',
      desc:'فئة أولى، صيانة التوكيل بالكامل، راشيتش طلاء. جنوط 18 وكاميرا خلفية وحساسات.' }),
    car({ id:'s13', brand:'هيونداي', model:'أكسنت RB', year:2023, price:640000, km:18000, gov:'الشرقية', gear:'أوتوماتيك', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:150, at:1765824000000, sellerName:'بائع تجريبي',
      desc:'عربية واحدة مالكة، فابريكة بالكامل، ماشية 18 ألف كم بس. المعاينة في العاشر من رمضان.' }),
    car({ id:'s12', brand:'تويوتا', model:'كورولا', year:2021, price:650000, km:45000, gov:'القاهرة', gear:'أوتوماتيك', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:210, at:1765818000000, sellerName:'بائع تجريبي',
      desc:'فابريكة، صيانة منتظمة، تكييف تلاجة. مفيش أي مصاريف.' }),
    car({ id:'s11', brand:'سكودا', model:'أوكتافيا A7', year:2019, price:690000, km:86000, gov:'القاهرة', gear:'أوتوماتيك', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:265, at:1765812000000, sellerName:'بائع تجريبي',
      desc:'فئة elegance، سقف بانوراما، حساسات وبارك سينسور. صيانة التوكيل.' }),
    car({ id:'s10', brand:'هيونداي', model:'إلنترا AD', year:2020, price:520000, km:78000, gov:'الجيزة', gear:'أوتوماتيك', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:195, at:1765806000000, sellerName:'بائع تجريبي',
      desc:'حالة ممتازة، كاوتش جديد، رخصة سنة. المعاينة في الهرم.' }),
    car({ id:'s09', brand:'فيات', model:'تيبو', year:2021, price:470000, km:60000, gov:'الإسكندرية', gear:'أوتوماتيك', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:0, at:1765800000000, sellerName:'بائع تجريبي',
      desc:'شاشة وكاميرا خلفية، تكييف شغال تمام، فابريكة دواخل.' }),
    car({ id:'s08', brand:'ميتسوبيشي', model:'أتراج', year:2020, price:350000, km:92000, gov:'الدقهلية', gear:'مانيوال', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:225, at:1765794000000, sellerName:'بائع تجريبي',
      desc:'اقتصادية جدًا في البنزين، مناسبة للشغل اليومي. المعاينة في المنصورة.' }),
    car({ id:'s07', brand:'كيا', model:'سيراتو', year:2022, price:780000, km:22000, gov:'الشرقية', gear:'أوتوماتيك', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:340, at:1765788000000, sellerName:'بائع تجريبي',
      desc:'عربية زيرو استعمال، فابريكة، ضمان التوكيل لسه ساري.' }),
    car({ id:'s06', brand:'نيسان', model:'صني', year:2019, price:380000, km:120000, gov:'الشرقية', gear:'أوتوماتيك', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:120, at:1765782000000, sellerName:'بائع تجريبي',
      desc:'ماشية 120 ألف، صيانة دورية، مكيف قوي. مناسبة جدًا كأول عربية.' }),
    car({ id:'s05', brand:'شيفروليه', model:'أوبترا', year:2018, price:330000, km:150000, gov:'القاهرة', gear:'أوتوماتيك', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:45, at:1765776000000, sellerName:'بائع تجريبي',
      desc:'حالة جيدة، مرورها سليم، مفيش حوادث.' }),
    car({ id:'s04', brand:'تويوتا', model:'ياريس', year:2018, price:420000, km:130000, gov:'القاهرة', gear:'أوتوماتيك', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:180, at:1765770000000, sellerName:'بائع تجريبي',
      desc:'عربية بيت، صيانة منتظمة، تكييف ممتاز.' }),
    car({ id:'s03', brand:'بيجو', model:'301', year:2020, price:430000, km:70000, gov:'الجيزة', gear:'أوتوماتيك', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:20, at:1765764000000, sellerName:'بائع تجريبي',
      desc:'فابريكة، كاوتش جديد، رخصة 3 سنين.' }),
    car({ id:'s02', brand:'رينو', model:'لوجان', year:2019, price:300000, km:110000, gov:'الشرقية', gear:'مانيوال', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:240, at:1765758000000, sellerName:'بائع تجريبي',
      desc:'قطع غيار رخيصة واقتصادية، حالة جيدة.' }),
    car({ id:'s01', brand:'شيفروليه', model:'لانوس', year:2015, price:195000, km:210000, gov:'الشرقية', gear:'مانيوال', condition:'مستعمل', phone:DEMO_PHONE, demo:true, hue:100, at:1765752000000, sellerName:'بائع تجريبي',
      desc:'ماشية كتير بس ميكانيكا سليمة. مناسبة للشغل.' })
  ];

  // ---------------- storage ----------------
  // One JSON blob mirrored to Android SharedPreferences (native) and to
  // localStorage (browser preview). Native storage wins when it has data.
  var MEM = { extra: [], fav: [], users: [], session: null, deleted: [] };

  function loadAll() {
    var raw = null;
    if (window.Android && window.Android.getStore) {
      try { raw = window.Android.getStore(); } catch (e) { raw = null; }
    }
    if (!raw) {
      try { raw = localStorage.getItem('carsouq_v2'); } catch (e) { raw = null; }
    }
    if (raw) {
      try {
        var o = JSON.parse(raw);
        MEM.extra = Array.isArray(o.extra) ? o.extra : [];
        MEM.fav = Array.isArray(o.fav) ? o.fav : [];
        MEM.users = Array.isArray(o.users) ? o.users : [];
        MEM.session = o.session || null;
        MEM.deleted = Array.isArray(o.deleted) ? o.deleted : [];
      } catch (e) { /* keep defaults */ }
    }
  }

  function saveAll() {
    var s = JSON.stringify(MEM);
    try { localStorage.setItem('carsouq_v2', s); } catch (e) {}
    if (window.Android && window.Android.setStore) {
      try { window.Android.setStore(s); } catch (e) {}
    }
  }

  // ---------------- shared ads (free public store) ----------------
  // Ads are shared between all Xo Car users through a free key-value store.
  // Offline first: everything still works from the phone, and a failed push
  // stays queued until the network comes back.
  var STORE_URL = 'https://kvdb.io/3XMV6nPq1wRvhkNrn2Lu2s/ads';
  var MAX_ADS = 300;
  var SYNC = { busy: false, at: 0, ok: null, pending: false };

  function cleanAd(a) {
    if (!a || typeof a !== 'object') return null;
    var id = String(a.id || '').slice(0, 40);
    if (!id) return null;
    var phone = String(a.phone || '').replace(/[^0-9]/g, '');
    if (!/^01[0125][0-9]{8}$/.test(phone)) return null;
    var price = Number(a.price);
    if (!(price > 0)) return null;
    return {
      id: id,
      brand: String(a.brand || '').slice(0, 30),
      model: String(a.model || '').slice(0, 40),
      year: Number(a.year) || 0,
      price: price,
      km: Number(a.km) || 0,
      gov: String(a.gov || '').slice(0, 30),
      gear: String(a.gear || '').slice(0, 20),
      condition: String(a.condition || 'مستعمل').slice(0, 20),
      phone: phone,
      desc: String(a.desc || '').slice(0, 600),
      sellerName: String(a.sellerName || 'صاحب الإعلان').slice(0, 40),
      ownerId: String(a.ownerId || '').slice(0, 40),
      hue: Number(a.hue) || 0,
      at: Number(a.at) || 0,
      demo: false
    };
  }

  function mergeAds(list) {
    var seen = {}, out = [];
    var dead = MEM.deleted || [];
    (list || []).forEach(function (a) {
      var c = cleanAd(a);
      if (!c) return;
      if (dead.indexOf(c.id) !== -1) return;
      if (seen[c.id]) { if (c.at > seen[c.id].at) seen[c.id] = c; return; }
      seen[c.id] = c;
      out.push(c);
    });
    out.sort(function (a, b) { return b.at - a.at; });
    return out.slice(0, MAX_ADS);
  }

  function localMine() {
    return (MEM.extra || []).filter(function (c) { return !c.demo; });
  }

  function pullAds(force, quiet) {
    if (!window.fetch || SYNC.busy) return;
    var now = Date.now();
    if (!force && now - SYNC.at < 60000) return;
    SYNC.busy = true;
    SYNC.at = now;
    fetch(STORE_URL + '?t=' + now, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (doc) {
        var remote = (doc && doc.ads) || [];
        MEM.extra = mergeAds(remote.concat(localMine()));
        saveAll();
        SYNC.busy = false;
        SYNC.ok = true;
        if (force) toast('الإعلانات اتحدثت');
        if (force || !quiet) render();
      })
      .catch(function () {
        SYNC.busy = false;
        SYNC.ok = false;
        if (force) toast('مفيش نت دلوقتي — بيعرض الإعلانات المحفوظة');
      });
  }

  function syncPush(done) {
    if (!window.fetch) { if (done) done(false); return; }
    fetch(STORE_URL + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : { ads: [] }; })
      .then(function (doc) {
        var remote = (doc && doc.ads) || [];
        var all = mergeAds(remote.concat(localMine()));
        return fetch(STORE_URL, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ads: all, updatedAt: Date.now() })
        }).then(function (r) {
          if (!r.ok) throw new Error('put ' + r.status);
          SYNC.ok = true;
          SYNC.pending = false;
          if (done) done(true);
        });
      })
      .catch(function () {
        SYNC.pending = true;
        if (done) done(false);
      });
  }

  function pushAd() {
    syncPush(function (ok) {
      if (!ok) toast('الإعلان محفوظ على الموبايل — هيتنشر لما النت يرجع');
    });
  }

  function extraCars() { return MEM.extra; }
  function favIds() { return MEM.fav; }
  function isFav(id) { return favIds().indexOf(id) !== -1; }

  function toggleFav(id) {
    var f = favIds();
    var i = f.indexOf(id);
    if (i === -1) { f.push(id); toast('اتضافت للمفضلة'); } else { f.splice(i, 1); }
    saveAll();
    updateFavCount();
    return i === -1;
  }

  function updateFavCount() {
    var el = document.getElementById('favCount');
    if (!el) return;
    var n = favIds().length;
    el.textContent = String(n);
    el.hidden = n === 0;
  }

  function allCars() { return extraCars().concat(SEED); }
  function byId(id) {
    var l = allCars();
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }

  // ---------------- accounts ----------------
  function currentUser() {
    if (!MEM.session) return null;
    for (var i = 0; i < MEM.users.length; i++) if (MEM.users[i].id === MEM.session) return MEM.users[i];
    return null;
  }
  function findUser(email) {
    var e = String(email || '').trim().toLowerCase();
    for (var i = 0; i < MEM.users.length; i++) if (MEM.users[i].email === e) return MEM.users[i];
    return null;
  }
  function hashFor(password, salt) { return CarsouqCrypto.hashPassword(password, salt, ITER); }

  // ---------------- helpers ----------------
  function fmt(n) {
    var s = String(Math.round(Number(n) || 0));
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function priceText(p) { return fmt(p) + ' جنيه'; }
  function kmText(k) { return fmt(k) + ' كم'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function title(c) { return c.brand + ' ' + c.model + ' ' + c.year; }

  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2400);
  }

  function wheel(cx, cy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="24" fill="#22303d"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="11.5" fill="#cfd8e2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#8fa0b3"/>';
  }

  function carArt(c, uid) {
    var h = Number(c.hue) || 210;
    var gid = 'g' + uid;
    var body = 'hsl(' + h + ',45%,53%)';
    var bodyDark = 'hsl(' + h + ',48%,36%)';
    var sky1 = 'hsl(' + h + ',58%,97%)';
    var sky2 = 'hsl(' + h + ',30%,88%)';
    return '' +
      '<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(title(c)) + '">' +
        '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="' + sky1 + '"/><stop offset="1" stop-color="' + sky2 + '"/>' +
        '</linearGradient></defs>' +
        '<rect width="400" height="200" fill="url(#' + gid + ')"/>' +
        '<circle cx="330" cy="40" r="25" fill="rgba(255,255,255,.5)"/>' +
        '<ellipse cx="206" cy="172" rx="148" ry="11" fill="rgba(14,42,79,.10)"/>' +
        wheel(116, 152) + wheel(300, 152) +
        '<path d="M46 152 C44 130 52 119 72 115 L112 111 C130 111 141 86 170 81 L238 81 C267 86 281 107 307 113 L348 119 C364 123 369 137 369 152 Z" fill="' + body + '"/>' +
        '<path d="M144 109 C150 92 158 86 176 86 L196 86 L196 109 Z" fill="rgba(255,255,255,.86)"/>' +
        '<path d="M204 86 L236 86 C252 88 262 96 272 109 L204 109 Z" fill="rgba(255,255,255,.86)"/>' +
        '<path d="M200 88 L200 149" stroke="' + bodyDark + '" stroke-width="2" opacity=".28"/>' +
        '<rect x="168" y="120" width="17" height="5" rx="2.5" fill="rgba(255,255,255,.8)"/>' +
        '<rect x="213" y="120" width="17" height="5" rx="2.5" fill="rgba(255,255,255,.8)"/>' +
        '<path d="M274 104 l12 -2 l0 7 l-11 1 z" fill="' + bodyDark + '" opacity=".55"/>' +
        '<rect x="352" y="125" width="14" height="9" rx="4" fill="#ffe9b0"/>' +
        '<rect x="45" y="124" width="8" height="11" rx="3" fill="#e2695f" opacity=".9"/>' +
        '<path d="M46 152 L369 152" stroke="' + bodyDark + '" stroke-width="3" opacity=".3"/>' +
      '</svg>';
  }

  var HEART = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7.2-4.4-9.2-8.6C1.3 8.6 3.1 5.5 6.3 5.5c2 0 3.2 1 4 2.1.8-1.1 2-2.1 4-2.1 3.2 0 5 3.1 3.5 6.4-2 4.2-9.2 8.6-9.2 8.6z"/></svg>';
  var PHONE_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.4.6 3.7.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.5 21 3 13.5 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.7.1.4 0 .8-.2 1.1l-2.2 2z"/></svg>';
  var BACK_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  var EMPTY_ICON = '<svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>';
  var PERSON_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/></svg>';
  var WA_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.3.1-.4l.4-.5c.1-.2.2-.3.2-.5.1-.2 0-.3 0-.4 0-.1-.5-1.3-.7-1.8-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9 0 1.1.8 2.2.9 2.4.1.2 1.6 2.5 3.9 3.4 1.9.8 2.3.6 2.7.6.4 0 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1 0-.1-.1-.1-.2-.2z"/></svg>';
  var GOOGLE_ICON = '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h5.4c-.2 1.3-1 2.4-2.1 3.1v2.6h3.3c1.9-1.8 3-4.4 3-7.4z"/><path fill="#34A853" d="M12 22c2.7 0 4.9-.9 6.6-2.4l-3.3-2.6c-.9.6-2 1-3.3 1-2.6 0-4.7-1.7-5.5-4.1H3.1v2.7C4.8 19.8 8.1 22 12 22z"/><path fill="#FBBC05" d="M6.5 13.9c-.2-.6-.3-1.2-.3-1.9s.1-1.3.3-1.9V7.4H3.1C2.4 8.8 2 10.4 2 12s.4 3.2 1.1 4.6l3.4-2.7z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9C16.9 2.9 14.7 2 12 2 8.1 2 4.8 4.2 3.1 7.4l3.4 2.7C7.3 7.7 9.4 6 12 6z"/></svg>';

  // ---------------- filters state ----------------
  var F = { q: '', brand: '', gov: 'الشرقية', min: '', max: '', cond: '', sort: 'new' };
  var AUTH_MODE = 'login';
  var AUTH_NEXT = '';

  function filtered() {
    var q = (F.q || '').trim();
    var out = allCars().filter(function (c) {
      if (F.brand && c.brand !== F.brand) return false;
      if (F.gov && c.gov !== F.gov) return false;
      if (F.cond && c.condition !== F.cond) return false;
      if (F.min !== '' && Number(c.price) < Number(F.min)) return false;
      if (F.max !== '' && Number(c.price) > Number(F.max)) return false;
      if (q) {
        var hay = (c.brand + ' ' + c.model + ' ' + c.year + ' ' + c.gov + ' ' + c.condition + ' ' + (c.desc || '')).toLowerCase();
        if (hay.indexOf(q.toLowerCase()) === -1) return false;
      }
      return true;
    });
    if (F.sort === 'cheap') out.sort(function (a, b) { return a.price - b.price; });
    else if (F.sort === 'expensive') out.sort(function (a, b) { return b.price - a.price; });
    else if (F.sort === 'km') out.sort(function (a, b) { return a.km - b.km; });
    else out.sort(function (a, b) { return b.at - a.at; });
    return out;
  }

  // ---------------- views ----------------
  function cardHTML(c, i) {
    var fav = isFav(c.id) ? ' on' : '';
    return '' +
      '<article class="card">' +
        '<a class="card-media" href="#/car/' + c.id + '">' + carArt(c, 'c' + i + c.id) +
          '<span class="tag' + (c.condition === 'زيرو' ? ' zero' : '') + '">' + esc(c.condition) + '</span>' +
          (c.demo ? '<span class="tag demo">إعلان تجريبي</span>' : '') +
        '</a>' +
        '<div class="card-body">' +
          '<div class="card-top">' +
            '<div>' +
              '<h3><a href="#/car/' + c.id + '">' + esc(title(c)) + '</a></h3>' +
              '<div class="price">' + priceText(c.price) + '</div>' +
            '</div>' +
            '<button class="fav' + fav + '" data-act="fav" data-id="' + c.id + '" aria-label="المفضلة">' + HEART + '</button>' +
          '</div>' +
          '<div class="meta">' +
            '<span>' + esc(c.gear) + '</span><i>·</i>' +
            '<span>' + kmText(c.km) + '</span><i>·</i>' +
            '<span>' + esc(c.gov) + '</span>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function cardsHTML(list) {
    return '<div class="cards">' + list.map(cardHTML).join('') + '</div>';
  }

  var PIN_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>';

  function emptyHTML(t, s) {
    return '<div class="empty">' + EMPTY_ICON + '<b>' + esc(t) + '</b><span>' + esc(s) + '</span></div>';
  }

  function homeView() {
    var pool = allCars().filter(function (c) { return !F.gov || c.gov === F.gov; });
    var latest = pool.slice().sort(function (a, b) { return b.at - a.at; }).slice(0, 8);
    var chips = BRANDS.slice(0, 9).map(function (b) {
      return '<button class="chip' + (F.brand === b ? ' on' : '') + '" data-act="brand" data-brand="' + esc(b) + '">' + esc(b) + '</button>';
    }).join('');
    var u = currentUser();
    var hello = '';
    if (u) {
      var mineCount = extraCars().filter(function (c) { return c.ownerId === u.id; }).length;
      hello = '<div class="hello">أهلًا ' + esc(u.name.split(' ')[0]) +
        (mineCount ? ' — عندك ' + fmt(mineCount) + ' إعلان منشور' : '') + '</div>';
    }
    return '' +
      '<div class="searchbox">' +
        '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>' +
        '<input id="quickq" type="search" placeholder="دور على ماركة أو موديل…" value="' + esc(F.q) + '">' +
        '<button class="go" data-act="quick">دور</button>' +
      '</div>' +
      hello +
      '<div class="chips">' + chips + '</div>' +
      '<div class="locbar"><span>' + PIN_ICON + (F.gov ? ' عربيات <b>' + esc(F.gov) + '</b>' : ' <b>كل المحافظات</b>') + '</span>' +
        '<button class="linkbtn" data-act="allgov">' + (F.gov ? 'كل المحافظات' : 'الشرقية بس') + '</button></div>' +
      '<div class="section-head"><h2>أحدث الإعلانات' + (F.gov ? ' في ' + esc(F.gov) : '') + '</h2>' +
        '<span>' + fmt(pool.length) + ' عربية · <button class="linkbtn" data-act="refresh">تحديث</button></span></div>' +
      (latest.length ? cardsHTML(latest) : emptyHTML('مفيش إعلانات في ' + (F.gov || 'المحافظات'), 'جرّب كل المحافظات أو انشر أول إعلان')) +
      '<div class="note">الإعلانات مشتركة بين كل مستخدمي Xo Car — أي إعلان تنشره بيظهر لباقي الناس على أجهزتهم. التصفح والبحث من غير تسجيل، والحساب مطلوب بس وقت النشر.</div>' +
      '<div class="actions" style="margin-top:14px"><a class="btn ghost" href="#/search" style="text-align:center">شوف كل الإعلانات</a></div>';
  }

  function selectHTML(id, label, options, current, placeholder, errText) {
    var opts = '<option value="">' + esc(placeholder) + '</option>' + options.map(function (o) {
      return '<option value="' + esc(o) + '"' + (current === o ? ' selected' : '') + '>' + esc(o) + '</option>';
    }).join('');
    return '<div class="field" id="wrap-' + id + '"><label for="' + id + '">' + esc(label) + '</label><select id="' + id + '">' + opts + '</select><span class="err" id="err-' + id + '">' + esc(errText || 'اختار من القائمة') + '</span></div>';
  }

  function searchView() {
    var list = filtered();
    var sortOpts = [['new', 'الأحدث'], ['cheap', 'الأرخص'], ['expensive', 'الأغلى'], ['km', 'أقل كيلومتر']];
    var sortHTML = sortOpts.map(function (o) {
      return '<option value="' + o[0] + '"' + (F.sort === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('');
    return '' +
      '<form id="filters" class="panel" novalidate>' +
        '<div class="field"><label for="fq">كلمة بحث</label><input id="fq" type="search" placeholder="مثال: كورولا" value="' + esc(F.q) + '"></div>' +
        '<div class="grid2">' +
          selectHTML('fbrand', 'الماركة', BRANDS, F.brand, 'كل الماركات') +
          selectHTML('fgov', 'المحافظة', GOVS, F.gov, 'كل المحافظات') +
        '</div>' +
        '<div class="grid2">' +
          '<div class="field"><label for="fmin">السعر من</label><input id="fmin" type="number" inputmode="numeric" placeholder="50000" value="' + esc(F.min) + '"></div>' +
          '<div class="field"><label for="fmax">السعر لحد</label><input id="fmax" type="number" inputmode="numeric" placeholder="1000000" value="' + esc(F.max) + '"></div>' +
        '</div>' +
        '<div class="grid2">' +
          selectHTML('fcond', 'الحالة', CONDITIONS, F.cond, 'الكل') +
          '<div class="field"><label for="fsort">الترتيب</label><select id="fsort">' + sortHTML + '</select></div>' +
        '</div>' +
        '<div class="actions">' +
          '<button class="btn" type="submit">اعرض النتايج</button>' +
          '<button class="btn ghost" type="button" data-act="reset">مسح الفلاتر</button>' +
        '</div>' +
      '</form>' +
      '<div class="section-head"><h2>النتايج</h2><span>' + fmt(list.length) + ' عربية</span></div>' +
      (list.length ? cardsHTML(list) : emptyHTML('مفيش نتايج', 'جرّب تخفف الفلاتر أو تغيّر الماركة'));
  }

  function detailView(id) {
    var c = byId(id);
    if (!c) return emptyHTML('الإعلان مش موجود', 'يمكن صاحبه شاله');
    var u = currentUser();
    var mine = !!(u && c.ownerId && c.ownerId === u.id);
    var specs = [
      ['السنة', String(c.year)],
      ['الكيلومتر', kmText(c.km)],
      ['المحافظة', c.gov],
      ['الفتيس', c.gear],
      ['الحالة', c.condition],
      ['الماركة', c.brand]
    ].map(function (s) {
      return '<div class="spec"><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>';
    }).join('');
    var fav = isFav(c.id) ? ' on' : '';
    var sellerName = c.sellerName || 'صاحب الإعلان';
    return '' +
      '<div class="hero">' + carArt(c, 'd' + c.id) +
        '<button class="back" data-act="back" aria-label="رجوع">' + BACK_ICON + '</button>' +
      '</div>' +
      '<div class="detail-head">' +
        '<div><h2>' + esc(title(c)) + '</h2><div class="price">' + priceText(c.price) + '</div></div>' +
        '<button class="fav' + fav + '" data-act="fav" data-id="' + c.id + '" aria-label="المفضلة" style="padding-top:6px">' + HEART + '</button>' +
      '</div>' +
      (mine ? '<div class="own-badge">ده إعلانك انت</div>' : '') +
      '<div class="specs">' + specs + '</div>' +
      (c.desc ? '<div class="desc">' + esc(c.desc) + '</div>' : '') +
      '<div class="seller">' +
        '<div class="avatar">' + esc(sellerName.charAt(0)) + '</div>' +
        '<div class="who"><b>' + esc(sellerName) + '</b><span dir="ltr">' + esc(c.phone) + '</span></div>' +
      '</div>' +
      '<div class="contact-row">' +
        '<button class="call" data-act="call" data-id="' + c.id + '">' + PHONE_ICON + ' اتصال</button>' +
        '<button class="wa" data-act="wa" data-id="' + c.id + '">' + WA_ICON + ' واتساب</button>' +
      '</div>' +
      (c.demo ? '<div class="note">ده إعلان تجريبي جوه التطبيق، والرقم مش رقم حقيقي. أول ما تضيف إعلانك بيظهر فوق في الرئيسية والبحث.</div>' : '') +
      (mine ? '<div class="actions" style="margin-top:12px"><button class="btn ghost danger" data-act="del" data-id="' + c.id + '">شيل الإعلان</button></div>' : '') +
      '<div class="actions" style="margin-top:12px"><a class="btn ghost" href="#/search" style="text-align:center">شوف عربيات تانية</a></div>';
  }

  function fieldHTML(id, label, inner, err) {
    return '<div class="field" id="wrap-' + id + '">' +
      '<label for="' + id + '">' + esc(label) + '</label>' + inner +
      '<span class="err" id="err-' + id + '">' + esc(err) + '</span></div>';
  }

  function authGateHTML() {
    return '' +
      '<div class="panel gate">' +
        '<div class="gate-icon">' + PERSON_ICON + '</div>' +
        '<h2>محتاج تسجل دخول الأول</h2>' +
        '<p>عشان تضيف إعلان، اعمل حساب بإيميلك، والإعلانات بتبقى مربوطة بصاحبها.</p>' +
        '<div class="actions">' +
          '<button class="btn" data-act="goto-auth" data-mode="signup" data-next="#/add">حساب جديد</button>' +
          '<button class="btn ghost" data-act="goto-auth" data-mode="login" data-next="#/add">تسجيل دخول</button>' +
        '</div>' +
      '</div>';
  }

  function addView() {
    if (!currentUser()) return authGateHTML();
    return '' +
      '<form id="addform" class="panel" novalidate>' +
        '<div class="grid2">' +
          selectHTML('abrand', 'الماركة', BRANDS, '', 'اختار الماركة', 'اختار ماركة العربية') +
          fieldHTML('amodel', 'الموديل', '<input id="amodel" type="text" placeholder="مثال: كورولا">', 'اكتب موديل العربية') +
        '</div>' +
        '<div class="grid2">' +
          fieldHTML('ayear', 'السنة', '<input id="ayear" type="number" inputmode="numeric" placeholder="2021">', 'السنة لازم تبقى بين 1990 و2027') +
          fieldHTML('akm', 'الكيلومتر', '<input id="akm" type="number" inputmode="numeric" placeholder="45000">', 'اكتب عدد الكيلومترات') +
        '</div>' +
        '<div class="grid2">' +
          fieldHTML('aprice', 'السعر (جنيه)', '<input id="aprice" type="number" inputmode="numeric" placeholder="650000">', 'أقل سعر مسموح 50,000 جنيه') +
          selectHTML('agov', 'المحافظة', GOVS, 'الشرقية', 'اختار المحافظة', 'اختار المحافظة') +
        '</div>' +
        '<div class="grid2">' +
          selectHTML('agear', 'الفتيس', GEARS, '', 'اختار', 'اختار الفتيس') +
          selectHTML('acond', 'الحالة', CONDITIONS, '', 'اختار', 'اختار الحالة') +
        '</div>' +
        fieldHTML('aphone', 'موبايل للتواصل', '<input id="aphone" type="tel" inputmode="tel" placeholder="01xxxxxxxxx">', 'رقم مصري 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015') +
        fieldHTML('adesc', 'وصف (اختياري)', '<textarea id="adesc" placeholder="اكتب حالة العربية، الصيانة، وأي حاجة مهمة"></textarea>', '') +
        '<div class="actions"><button class="btn accent" type="submit">انشر الإعلان</button></div>' +
      '</form>' +
      '<div class="note">الإعلان بيظهر لكل مستخدمي Xo Car على التطبيق، وبيتحفظ على الموبايل كمان. رقمك هيظهر للناس عشان يقدروا يتصلوا بيك.</div>';
  }

  function favView() {
    var f = favIds();
    var list = allCars().filter(function (c) { return f.indexOf(c.id) !== -1; });
    return '<div class="section-head"><h2>المفضلة</h2><span>' + fmt(list.length) + '</span></div>' +
      (list.length ? cardsHTML(list) : emptyHTML('مفيش حاجة في المفضلة', 'دوس على القلب في أي عربية تحبها'));
  }

  function authView() {
    var signup = AUTH_MODE === 'signup';
    return '' +
      '<form id="authform" class="panel" novalidate>' +
        '<div class="auth-tabs">' +
          '<button type="button" data-act="authmode" data-mode="login" class="' + (signup ? '' : 'on') + '">تسجيل دخول</button>' +
          '<button type="button" data-act="authmode" data-mode="signup" class="' + (signup ? 'on' : '') + '">حساب جديد</button>' +
        '</div>' +
        '<div class="form-error" id="autherr"></div>' +
        (signup ? fieldHTML('aname', 'الاسم', '<input id="aname" type="text" placeholder="اسمك">', 'اكتب اسمك') : '') +
        fieldHTML('aemail', 'الإيميل', '<input id="aemail" type="email" inputmode="email" placeholder="you@example.com" style="direction:ltr;text-align:right">', 'اكتب إيميل صح') +
        fieldHTML('apass', 'الباسورد', '<input id="apass" type="password" placeholder="••••••">', 'الباسورد 6 حروف على الأقل') +
        (signup ? fieldHTML('apass2', 'تأكيد الباسورد', '<input id="apass2" type="password" placeholder="••••••">', 'الباسورد مش متطابق') : '') +
        '<div class="actions"><button class="btn accent" type="submit">' + (signup ? 'اعمل الحساب' : 'دخول') + '</button></div>' +
        '<button type="button" class="google-btn" data-act="google">' + GOOGLE_ICON + ' الدخول بحساب جوجل — قريبًا</button>' +
      '</form>' +
      '<div class="note">الحساب محفوظ على الموبايل نفسه، والباسورد بيتخزن مشفّر (PBKDF2) مش نص صريح. مفيش سيرفر ومفيش رسايل SMS.</div>';
  }

  function accountView() {
    var u = currentUser();
    if (!u) return authView();
    var mine = extraCars().filter(function (c) { return c.ownerId === u.id; });
    var rows = mine.map(function (c) {
      return '<div class="row-item">' +
        '<div class="ri-main"><b>' + esc(title(c)) + '</b><span>' + priceText(c.price) + ' · ' + kmText(c.km) + '</span></div>' +
        '<a class="link-open" href="#/car/' + c.id + '">افتح</a>' +
      '</div>';
    }).join('');
    return '' +
      '<div class="account-head">' +
        '<div class="big-avatar">' + esc(u.name.charAt(0)) + '</div>' +
        '<div class="who"><b>' + esc(u.name) + '</b><span dir="ltr">' + esc(u.email) + '</span></div>' +
      '</div>' +
      '<div class="section-head"><h2>إعلاناتي</h2><span>' + fmt(mine.length) + '</span></div>' +
      (mine.length ? rows : emptyHTML('لسه مفيش إعلانات', 'اضغط «أضف إعلان» وانشر عربيتك')) +
      '<div class="actions" style="margin-top:14px"><button class="btn ghost danger" data-act="logout">تسجيل خروج</button></div>';
  }

  // ---------------- form handling ----------------
  function setBad(id, bad) {
    var w = document.getElementById('wrap-' + id);
    if (w) w.classList[bad ? 'add' : 'remove']('bad');
  }
  function formError(msg) {
    var el = document.getElementById('autherr');
    if (!el) return;
    el.textContent = msg || '';
    el.className = 'form-error' + (msg ? ' show' : '');
  }

  function submitAdd(e) {
    e.preventDefault();
    var u = currentUser();
    if (!u) { toast('سجل دخول الأول'); return; }
    var brand = document.getElementById('abrand').value;
    var model = document.getElementById('amodel').value.trim();
    var year = document.getElementById('ayear').value.trim();
    var km = document.getElementById('akm').value.trim();
    var price = document.getElementById('aprice').value.trim();
    var gov = document.getElementById('agov').value;
    var gear = document.getElementById('agear').value;
    var cond = document.getElementById('acond').value;
    var phone = document.getElementById('aphone').value.trim().replace(/[\s-]/g, '');
    var desc = document.getElementById('adesc').value.trim();

    var bad = false;
    if (!brand) { setBad('abrand', true); bad = true; } else setBad('abrand', false);
    if (model.length < 2) { setBad('amodel', true); bad = true; } else setBad('amodel', false);
    if (!year || Number(year) < 1990 || Number(year) > 2027) { setBad('ayear', true); bad = true; } else setBad('ayear', false);
    if (km === '' || Number(km) < 0 || Number(km) > 900000) { setBad('akm', true); bad = true; } else setBad('akm', false);
    if (price === '' || Number(price) < 50000) { setBad('aprice', true); bad = true; } else setBad('aprice', false);
    if (!gov) { setBad('agov', true); bad = true; } else setBad('agov', false);
    if (!gear) { setBad('agear', true); bad = true; } else setBad('agear', false);
    if (!cond) { setBad('acond', true); bad = true; } else setBad('acond', false);
    if (!/^01[0125][0-9]{8}$/.test(phone)) { setBad('aphone', true); bad = true; } else setBad('aphone', false);

    if (bad) { toast('في بيانات ناقصة أو غلط'); return; }

    var c = {
      id: 'u' + Date.now(),
      brand: brand, model: model, year: Number(year), price: Number(price), km: Number(km),
      gov: gov, gear: gear, condition: cond, phone: phone, desc: desc,
      demo: false, hue: Math.floor(Math.random() * 360), at: Date.now(),
      ownerId: u.id, sellerName: u.name
    };
    var list = extraCars();
    list.unshift(c);
    MEM.extra = list;
    saveAll();
    pushAd();
    toast('الإعلان اتنشر');
    location.hash = '#/car/' + c.id;
  }

  function applyFilters(e) {
    e.preventDefault();
    F.q = document.getElementById('fq').value.trim();
    F.brand = document.getElementById('fbrand').value;
    F.gov = document.getElementById('fgov').value;
    F.min = document.getElementById('fmin').value.trim();
    F.max = document.getElementById('fmax').value.trim();
    F.cond = document.getElementById('fcond').value;
    F.sort = document.getElementById('fsort').value;
    render();
  }

  function submitAuth(e) {
    e.preventDefault();
    var signup = AUTH_MODE === 'signup';
    var email = document.getElementById('aemail').value.trim().toLowerCase();
    var pass = document.getElementById('apass').value;
    var name = signup ? document.getElementById('aname').value.trim() : '';
    var pass2 = signup ? document.getElementById('apass2').value : pass;

    formError('');
    var bad = false;
    if (signup && name.length < 2) { setBad('aname', true); bad = true; } else setBad('aname', false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setBad('aemail', true); bad = true; } else setBad('aemail', false);
    if (pass.length < 6) { setBad('apass', true); bad = true; } else setBad('apass', false);
    if (signup && pass !== pass2) { setBad('apass2', true); bad = true; } else setBad('apass2', false);
    if (bad) return;

    if (signup) {
      if (findUser(email)) { setBad('aemail', true); formError('الإيميل ده متسجل قبل كده — جرب تسجيل الدخول'); return; }
      var salt = CarsouqCrypto.randomHex(16);
      var user = {
        id: 'usr' + Date.now(),
        name: name,
        email: email,
        salt: salt,
        iter: ITER,
        hash: hashFor(pass, salt),
        provider: 'local',
        at: Date.now()
      };
      MEM.users.push(user);
      MEM.session = user.id;
      saveAll();
      toast('اتعمل حسابك');
      goAfterAuth();
    } else {
      var u = findUser(email);
      if (!u) { setBad('aemail', true); formError('مفيش حساب بالإيميل ده — اعمل حساب جديد'); return; }
      if (hashFor(pass, u.salt) !== u.hash) { setBad('apass', true); formError('الباسورد غلط'); return; }
      MEM.session = u.id;
      saveAll();
      toast('أهلًا ' + u.name.split(' ')[0]);
      goAfterAuth();
    }
  }

  function goAfterAuth() {
    var next = AUTH_NEXT || '#/account';
    AUTH_NEXT = '';
    location.hash = next;
    if (location.hash === next) render();
  }

  // ---------------- routing ----------------
  var screen = document.getElementById('screen');
  var accountBtn = document.getElementById('accountBtn');

  function render() {
    var hash = location.hash.replace(/^#\/?/, '');
    var parts = hash.split('/');
    var route = parts[0] || 'home';
    var html = '';

    if (route === 'home') html = homeView();
    else if (route === 'search') html = searchView();
    else if (route === 'car') html = detailView(parts[1]);
    else if (route === 'add') html = addView();
    else if (route === 'fav') html = favView();
    else if (route === 'login' || route === 'account') html = accountView();
    else html = homeView();

    screen.innerHTML = html;

    var tab = route === 'car' ? 'search' : route;
    var links = document.querySelectorAll('.tabs a');
    for (var i = 0; i < links.length; i++) {
      links[i].className = links[i].getAttribute('data-tab') === tab ? 'on' : '';
    }

    var u = currentUser();
    if (accountBtn) {
      accountBtn.className = 'icon-btn' + (u ? ' on' : '');
      accountBtn.innerHTML = u ? '<span class="avatar-letter">' + esc(u.name.charAt(0)) + '</span>' : PERSON_ICON;
    }

    var form = document.getElementById('filters');
    if (form) form.addEventListener('submit', applyFilters);
    var addform = document.getElementById('addform');
    if (addform) addform.addEventListener('submit', submitAdd);
    var authform = document.getElementById('authform');
    if (authform) authform.addEventListener('submit', submitAuth);

    window.scrollTo(0, 0);
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'fav') {
      ev.preventDefault();
      var on = toggleFav(el.getAttribute('data-id'));
      el.className = 'fav' + (on ? ' on' : '');
    } else if (act === 'brand') {
      F.brand = el.getAttribute('data-brand');
      location.hash = '#/search';
      if (location.hash === '#/search') render();
    } else if (act === 'quick') {
      var q = document.getElementById('quickq');
      F.q = q ? q.value.trim() : '';
      location.hash = '#/search';
      if (location.hash === '#/search') render();
    } else if (act === 'reset') {
      F = { q: '', brand: '', gov: 'الشرقية', min: '', max: '', cond: '', sort: 'new' };
      render();
    } else if (act === 'allgov') {
      F.gov = F.gov ? '' : 'الشرقية';
      render();
    } else if (act === 'refresh') {
      pullAds(true);
    } else if (act === 'back') {
      if (!window.appBack()) location.hash = '#/home';
    } else if (act === 'wa') {
      var cw = byId(el.getAttribute('data-id'));
      if (!cw) return;
      if (cw.demo) { toast('إعلان تجريبي — الرقم مش حقيقي'); return; }
      var intl = cw.phone.replace(/^0/, '20');
      if (window.Android && window.Android.whatsapp) window.Android.whatsapp(intl);
      else window.open('https://wa.me/' + intl, '_blank');
    } else if (act === 'call') {
      var c = byId(el.getAttribute('data-id'));
      if (!c) return;
      if (c.demo) { toast('إعلان تجريبي — الرقم مش حقيقي'); return; }
      if (window.Android && window.Android.dial) window.Android.dial(c.phone);
      else location.href = 'tel:' + c.phone;
    } else if (act === 'del') {
      var id = el.getAttribute('data-id');
      var rest = extraCars().filter(function (x) { return x.id !== id; });
      MEM.extra = rest;
      MEM.deleted = (MEM.deleted || []).concat([id]).slice(-200);
      saveAll();
      syncPush(function (ok) {
        toast(ok ? 'الإعلان اتشال من التطبيق' : 'الإعلان اتشال من الموبايل — هيتمسح من التطبيق لما النت يرجع');
      });
      location.hash = '#/account';
      if (location.hash === '#/account') render();
    } else if (act === 'authmode') {
      AUTH_MODE = el.getAttribute('data-mode');
      render();
    } else if (act === 'goto-auth') {
      AUTH_MODE = el.getAttribute('data-mode') || 'login';
      AUTH_NEXT = el.getAttribute('data-next') || '';
      location.hash = '#/login';
      if (location.hash === '#/login') render();
    } else if (act === 'google') {
      toast('دخول جوجل محتاج مفاتيح OAuth — هنضيفه في الخطوة الجاية');
    } else if (act === 'logout') {
      MEM.session = null;
      saveAll();
      AUTH_MODE = 'login';
      toast('خرجت من الحساب');
      location.hash = '#/home';
      if (location.hash === '#/home') render();
    }
  });

  var stack = [];
  var backFlag = false;

  function navigate() {
    var h = location.hash || '#/home';
    if (backFlag) { backFlag = false; stack.pop(); }
    else { stack.push(h); }
    render();
  }

  window.appBack = function () {
    if (stack.length > 1) { backFlag = true; history.back(); return true; }
    return false;
  };

  window.addEventListener('hashchange', navigate);

  function hideSplash() {
    var sp = document.getElementById('splash');
    if (!sp) return;
    setTimeout(function () { sp.className = 'hide'; }, 850);
    setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 1500);
  }

  loadAll();
  if (!location.hash) location.hash = '#/home';
  else navigate();
  updateFavCount();
  hideSplash();
  pullAds(false, true);
  setInterval(function () { if (!document.hidden) pullAds(false, true); }, 300000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) pullAds(false, true); });
})();
