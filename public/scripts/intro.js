/* Home-page intro: a closed denim zipper covers the page while it loads. When the page (and the hero
   video, if there is one) is ready, the pull runs down, the teeth separate behind it, and the two halves
   slide apart to reveal the site. Shown once per browser session.
   Other scripts can keep it closed a little longer with ssPreloader.hold(promise), e.g. js/clip-loader.js
   for the carousel card marked data-hold. It never waits longer than MAX.
   Loaded as a blocking script at the top of <head>, so the overlay is in place before the first paint.
   Ported from legacy/js/preloader.js: only the base path and the home-page-only early exit changed. */
(function () {
  var root = document.documentElement, KEY = 'ss-intro-seen';
  // Next.js: this file loads on every full page load, but the intro belongs to the home page only.
  // Elsewhere only the hold() stub is installed so other scripts can call it safely.
  if (location.pathname !== '/') { window.ssPreloader = {hold: function () {}}; return; }
  // Show it only when a visitor first arrives at the site. Skip it when they come from one of our own pages
  // (Home link, logo), on reload or back/forward, and after it has played once this session.
  // Add ?intro to the address to see it again.
  var skip = false;
  try { skip = sessionStorage.getItem(KEY) === '1'; } catch (e) {}
  try { if (document.referrer && new URL(document.referrer).origin === location.origin) skip = true; } catch (e) {}
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (nav && (nav.type === 'reload' || nav.type === 'back_forward')) skip = true;
  if (/[?&]intro\b/.test(location.search)) skip = false;
  if (skip) { window.ssPreloader = {hold: function () {}}; return; }   // straight to the site

  var base = '/';   // site root (the legacy file derived this from its own URL)
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN = 1500, MAX = 8000, UNZIP = 1200, SLIDE = 800;
  var T = 0.12;                        // how fast the zipper opens above the pull (tan of the V's half-angle)
  var TAPE = 12, STITCH = 26, PITCH = 8;

  var css =
    '#pl{position:fixed;inset:0;z-index:99999;pointer-events:all;overflow:hidden}' +
    '#pl.open{pointer-events:none}' +
    '#pl .side{position:absolute;inset:0;will-change:transform;transition:transform ' + SLIDE + 'ms cubic-bezier(.77,0,.175,1)}' +
    '#pl.open .side.l{transform:translateX(-52%)}#pl.open .side.r{transform:translateX(52%)}' +
    // dark denim: near-black with a fine twill weave and a faint indigo cast (pure CSS, appears instantly)
    '#pl .cloth{position:absolute;inset:0;background-color:#0E0E0E;background-image:' +
      'repeating-linear-gradient(135deg,rgba(130,150,200,.055) 0 1px,transparent 1px 4px),' +
      'repeating-linear-gradient(45deg,rgba(255,255,255,.02) 0 1px,transparent 1px 9px),' +
      'radial-gradient(ellipse 70% 60% at 50% 45%,rgba(44,62,99,.32),transparent 75%)}' +
    '#pl canvas{position:absolute;top:0;left:0;pointer-events:none}' +
    '#pl .logo{position:absolute;left:50%;top:max(40px,11vh);height:clamp(58px,9vh,84px);width:auto;transform:translateX(-50%);opacity:0;transition:opacity .9s ease}' +
    '#pl .logo.on{opacity:1}#pl .logo.on.pulse{animation:plPulse 1.6s ease-in-out infinite}' +
    '#pl .logo.out{opacity:0;transition-duration:.3s}' +
    '#pl .pull{position:absolute;left:50%;top:0;width:30px;margin-left:-15px;will-change:transform;filter:drop-shadow(0 4px 6px rgba(0,0,0,.55))}' +
    '#pl .pull svg{display:block;width:30px;height:82px;overflow:visible}' +
    '#pl .pull .tab{transform-box:view-box;transform-origin:15px 22px;animation:plWiggle 1.3s ease-in-out infinite}' +
    '#pl.go .pull .tab{animation:none}' +
    '#pl .sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}' +
    '#pl.fade{opacity:0;transition:opacity .4s ease}' +
    '@keyframes plPulse{0%,100%{opacity:1}50%{opacity:.6}}' +
    '@keyframes plWiggle{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}' +
    // hold the page's entrance animations until the reveal, so they play as the halves part
    'html.ss-intro .hero h1,html.ss-intro .hero p{opacity:0;transform:translateY(8px)}' +
    'html.ss-intro .rv.in{opacity:0;transform:translateY(24px)}' +
    '@media (prefers-reduced-motion:reduce){#pl *{animation:none!important;transition-duration:.01s!important}}';
  var st = document.createElement('style'); st.textContent = css;
  document.head.appendChild(st);

  var GOLD = '<linearGradient id="plGold" x1="0" x2="1"><stop offset="0" stop-color="#7A5520"/><stop offset=".38" stop-color="#F0D089"/><stop offset=".62" stop-color="#C99A45"/><stop offset="1" stop-color="#6E4C1C"/></linearGradient>';
  var PULL = '<svg viewBox="0 0 30 82" aria-hidden="true"><defs>' + GOLD + '</defs>' +
    '<path d="M3 2h24a2 2 0 0 1 2 2.4L25.2 27.6a3 3 0 0 1-3 2.4H7.8a3 3 0 0 1-3-2.4L1 4.4A2 2 0 0 1 3 2z" fill="url(#plGold)"/>' +
    '<path d="M8.5 6h13l-1.8 17h-9.4z" fill="rgba(0,0,0,.22)"/>' +
    '<g class="tab"><rect x="12" y="14" width="6" height="12" rx="2" fill="#5A3F18"/>' +
    '<path d="M9.5 22h11a3 3 0 0 1 3 3.2l-1.9 48.6a5 5 0 0 1-5 4.8h-3.2a5 5 0 0 1-5-4.8L6.5 25.2a3 3 0 0 1 3-3.2z" fill="url(#plGold)"/>' +
    '<rect x="12.6" y="60" width="4.8" height="11" rx="2.4" fill="#0E0E0E"/></g></svg>';

  var el = document.createElement('div');
  el.id = 'pl'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
  el.innerHTML =
    '<div class="side l"><div class="cloth"></div><canvas aria-hidden="true"></canvas></div>' +
    '<div class="side r"><div class="cloth"></div><canvas aria-hidden="true"></canvas></div>' +
    '<img class="logo" src="' + base + 'images/logo-gold-dark.svg" alt="">' +
    '<div class="pull">' + PULL + '</div><span class="sr">Loading</span>';
  root.appendChild(el);
  root.classList.add('ss-intro');
  root.style.overflow = 'hidden';   // <body> doesn't exist yet at this point, so lock scrolling on <html>

  var logo = el.querySelector('.logo'), pull = el.querySelector('.pull');
  var sides = [-1, 1].map(function (s, i) {
    var side = el.querySelectorAll('.side')[i];
    return {s: s, cloth: side.querySelector('.cloth'), cv: side.querySelector('canvas')};
  });
  function showLogo() { logo.classList.add('on'); setTimeout(function () { if (!logo.classList.contains('out')) logo.classList.add('pulse'); }, 900); }
  if (logo.complete) showLogo(); else { logo.onload = showLogo; logo.onerror = showLogo; }

  // ---- drawing: the zipper is closed below the pull (p) and opens in a V above it ----
  var W, H, y0, p, S, dpr;
  function layout() {
    W = innerWidth; H = innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 2);
    y0 = logo.getBoundingClientRect().bottom + 44;   // top stop: just under the logo, below the pull body
    if (p === undefined || !opening) p = y0;
    S = Math.ceil((H + 120) * T) + STITCH + 16;      // canvas strip half-width: widest V plus tape and stitch
    sides.forEach(function (o) {
      o.x = o.s < 0 ? W / 2 - S : W / 2 - 12;         // each strip reaches 12px past the centre for the interlocked teeth
      o.cv.width = Math.round((S + 12) * dpr); o.cv.height = Math.round(H * dpr);
      o.cv.style.width = (S + 12) + 'px'; o.cv.style.height = H + 'px'; o.cv.style.left = o.x + 'px';
      var c = o.cv.getContext('2d'), g = c.createLinearGradient(0, -3, 0, 3);
      g.addColorStop(0, '#F6DC9A'); g.addColorStop(.45, '#D2A452'); g.addColorStop(1, '#6E4C1C');
      o.ctx = c; o.metal = g;
    });
    frame();
  }
  // the V widens over the pull's first 120px of travel, so the closed zipper never shows a gap
  function slope() { return T * Math.min(1, Math.max(0, p - y0) / 120); }
  function edge(s, y) { return W / 2 + s * Math.max(0, p - y) * slope(); }
  function frame() {
    var py = Math.max(p, y0), a = Math.atan(slope());
    sides.forEach(function (o) {
      var s = o.s, c = o.ctx, e0 = edge(s, y0), m = W / 2;
      // cloth: everything on this side of the opening
      var et = edge(s, 0), pts = s < 0 ? [[0, 0], [et, 0], [m, py], [m, H], [0, H]] : [[W, 0], [et, 0], [m, py], [m, H], [W, H]];
      o.cloth.style.clipPath = 'polygon(' + pts.map(function (q) { return q[0].toFixed(1) + 'px ' + q[1].toFixed(1) + 'px'; }).join(',') + ')';

      c.setTransform(dpr, 0, 0, dpr, -o.x * dpr, 0);
      c.clearRect(o.x, 0, S + 12, H);
      // zipper tape along the edge
      c.beginPath();
      c.moveTo(e0, y0); c.lineTo(m, py); c.lineTo(m, H); c.lineTo(m + s * TAPE, H); c.lineTo(m + s * TAPE, py); c.lineTo(e0 + s * TAPE, y0); c.closePath();
      c.fillStyle = '#1B1915'; c.fill();
      // dashed gold stitch, parallel to the zipper
      c.beginPath(); c.moveTo(e0 + s * STITCH, y0); c.lineTo(m + s * STITCH, py); c.lineTo(m + s * STITCH, H);
      c.setLineDash([6, 4]); c.lineWidth = 1; c.strokeStyle = 'rgba(240,208,137,.55)'; c.stroke(); c.setLineDash([]);
      // teeth: alternate sides; closed ones interlock across the centre, open ones tilt with their edge
      for (var k = s < 0 ? 0 : 1, y; (y = y0 + 5 + k * PITCH) < H + 8; k += 2) {
        c.save();
        c.translate(edge(s, y), y);
        if (y < p) c.rotate(s * a);
        c.beginPath();
        if (c.roundRect) c.roundRect(s < 0 ? -9 : -3, -3, 12, 6, 2); else c.rect(s < 0 ? -9 : -3, -3, 12, 6);
        c.fillStyle = o.metal; c.fill();
        c.restore();
      }
    });
    pull.style.transform = 'translateY(' + (p - 26).toFixed(1) + 'px)';   // the pull's junction sits 26px down its body
  }
  layout();
  addEventListener('resize', layout);

  // ---- readiness: window load + hero video (+ any holds), at least MIN, at most MAX ----
  var start = Date.now(), loaded = false, pending = 0, opening = false;
  function hold(pr) {
    if (opening) return;
    pending++;
    var release = function () { pending--; };
    Promise.resolve(pr).then(release, release);
  }
  window.ssPreloader = {hold: hold};
  function videoReady(v) {   // canplaythrough, or loadeddata plus a short grace (some phones never fire canplaythrough)
    return new Promise(function (done) {
      if (v.error || v.readyState >= 4) return done();
      var t;
      v.addEventListener('canplaythrough', done, {once: true});
      v.addEventListener('error', done, {once: true});
      v.addEventListener('loadeddata', function () { t = t || setTimeout(done, 1200); }, {once: true});
      if (v.readyState >= 2) t = setTimeout(done, 1200);
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var v = document.querySelector('.hero video, #hero video');
    if (v) hold(videoReady(v));   // if it's still not ready at MAX, the video keeps showing its poster
  });
  if (document.readyState === 'complete') loaded = true; else addEventListener('load', function () { loaded = true; });

  var tick = setInterval(function () {
    var t = Date.now() - start;
    if (t >= MAX || (loaded && !pending && t >= MIN)) { clearInterval(tick); open(); }
  }, 50);

  // ---- reveal ----
  function open() {
    opening = true;
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    el.querySelector('.sr').textContent = 'Loaded';
    if (reduce) {   // no unzip: a quiet fade
      el.classList.add('fade', 'open'); reveal();
      return setTimeout(done, 450);
    }
    el.classList.add('go');
    logo.classList.remove('pulse'); logo.classList.add('out');
    var from = p, to = H + 90, t0 = performance.now();
    (function step(now) {
      var t = Math.min(1, (now - t0) / UNZIP), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      p = from + (to - from) * e; frame();
      if (t < 1) return requestAnimationFrame(step);
      el.classList.add('open');                      // halves slide apart
      setTimeout(reveal, 250);
      setTimeout(done, SLIDE + 80);
    })(t0);
  }
  function reveal() {   // the site's entrance animations play now
    root.classList.remove('ss-intro');
    window.dispatchEvent(new Event('ss:revealed'));
  }
  function done() {
    removeEventListener('resize', layout);
    el.remove();
    root.style.overflow = '';
  }
})();
