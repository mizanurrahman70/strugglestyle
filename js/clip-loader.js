/* Loading state for the category carousel clips (index + products pages).
   While a card's clip is still loading, the active card shows a small version of the home preloader
   (gold logo + gold shimmer line) over its photo. A card marked data-hold also keeps the full-screen
   preloader (js/preloader.js) up until its clip can play. */
(function () {
  var s = document.currentScript;
  var LOGO = (s ? s.src.replace(/js\/clip-loader\.js.*$/, '') : '') + 'images/logo-gold-dark.svg';
  var MAX_WAIT = 8000;   // never wait longer than this for a clip

  var css =
    '.cat .clip-load{position:absolute;left:50%;top:50%;z-index:3;display:flex;flex-direction:column;align-items:center;gap:12px;padding:16px 20px 18px;border-radius:12px;background:rgba(14,14,14,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);transform:translate(-50%,-50%);pointer-events:none;opacity:0;visibility:hidden;transition:opacity .35s ease,visibility 0s linear .35s}' +
    '.cat .media .clip-load img{position:static;inset:auto;width:auto;height:30px;object-fit:contain;opacity:1;transform:none!important;transition:none}' +
    '.cat .clip-load i{position:relative;display:block;width:48px;height:1px;background:rgba(240,208,137,.18);overflow:hidden}' +
    '.cat .clip-load i::after{content:"";position:absolute;top:0;bottom:0;left:0;width:45%;background:linear-gradient(90deg,transparent,#F0D089,transparent);transform:translateX(-100%)}' +
    // only the active card shows it, and only if loading takes a moment (no flash for cached clips)
    '.cat.active.clip-wait .clip-load{opacity:1;visibility:visible;transition-delay:.25s,0s}' +
    '.cat.active.clip-wait .media .clip-load img{animation:ssPulse 1.6s ease-in-out infinite}' +
    '.cat.active.clip-wait .clip-load i::after{animation:ssSweep 1.4s ease-in-out infinite}' +
    '@keyframes ssPulse{0%,100%{opacity:1}50%{opacity:.6}}' +
    '@keyframes ssSweep{from{transform:translateX(-100%)}to{transform:translateX(225%)}}' +
    '@media (prefers-reduced-motion:reduce){.cat .media .clip-load img,.cat .clip-load i::after{animation:none!important}.cat .clip-load i{background:rgba(240,208,137,.55)}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // Resolves true once the clip can play through, false on an error or after MAX_WAIT.
  // loadeddata is the fallback: some mobile browsers never fire canplaythrough, so a short grace follows it.
  function whenReady(v) {
    return new Promise(function (done) {
      var cap, grace, ev = {canplaythrough: function () { end(true); }, loadeddata: soon, error: function () { end(false); }};
      function soon() { if (!grace) grace = setTimeout(function () { end(true); }, 1200); }
      function end(ok) {
        clearTimeout(cap); clearTimeout(grace);
        for (var k in ev) v.removeEventListener(k, ev[k]);
        done(ok);
      }
      for (var k in ev) v.addEventListener(k, ev[k]);
      cap = setTimeout(function () { end(false); }, MAX_WAIT);
      if (v.error) end(false);
      else if (v.readyState >= 4) end(true);   // already cached: no loader at all
      else if (v.readyState >= 2) soon();
    });
  }

  window.ssClipLoader = function (card, v) {
    var media = card.querySelector('.media'), photo = media && media.querySelector('img');
    if (!media) return;
    // Poster = the card's own photo, so a slow or failed clip falls back to the still image
    if (photo && !v.poster) v.poster = photo.currentSrc || photo.src;

    var box = document.createElement('span');
    box.className = 'clip-load'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<img src="' + LOGO + '" alt=""><i></i>';
    media.appendChild(box);
    card.classList.add('clip-wait');

    var ready = whenReady(v).then(function (ok) {
      card.classList.remove('clip-wait');
      setTimeout(function () { box.remove(); }, 400);
      return ok;
    });
    // The marked card (not its hidden carousel copies) holds the full-screen preloader, where there is one
    if (card.hasAttribute('data-hold') && card.getAttribute('aria-hidden') !== 'true' && window.ssPreloader) window.ssPreloader.hold(ready);
  };
})();
