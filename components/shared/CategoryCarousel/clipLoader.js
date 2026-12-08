// In-card clip loader (legacy js/clip-loader.js). While a card's clip loads, the card shows its photo
// as the poster and, after a short delay, a small gold logo with a shimmer line. A card marked
// data-hold also keeps the full-screen intro up until its clip can play.
import { holdIntro } from '@/utils/intro';
import { CLIP_GRACE, CLIP_MAX_WAIT } from './utils';

const LOGO = '/images/logo-gold-dark.svg';

// Resolves true once the clip can play through, false on an error or after CLIP_MAX_WAIT.
// loadeddata is the fallback: some phones never fire canplaythrough, so a short grace follows it.
export function whenReady(video) {
  return new Promise((done) => {
    let cap;
    let grace;
    const end = (ok) => {
      clearTimeout(cap);
      clearTimeout(grace);
      Object.entries(events).forEach(([name, fn]) => video.removeEventListener(name, fn));
      done(ok);
    };
    const events = {
      canplaythrough: () => end(true),
      loadeddata: () => {
        grace ||= setTimeout(() => end(true), CLIP_GRACE);
      },
      error: () => end(false),
    };
    Object.entries(events).forEach(([name, fn]) => video.addEventListener(name, fn));
    cap = setTimeout(() => end(false), CLIP_MAX_WAIT);
    if (video.error) end(false);
    else if (video.readyState >= 4)
      end(true); // already cached: no loader at all
    else if (video.readyState >= 2) events.loadeddata();
  });
}

// Attach the loader to a card. Returns a cleanup that removes everything it added.
export function attachClipLoader(card, video) {
  const media = card.querySelector('.media');
  if (!media) return () => {};
  const photo = media.querySelector('img');
  // The poster is the size the browser picked for the photo (currentSrc). Not `src`: next/image puts
  // its largest variant there, so a photo that is still loading waits for its own pick instead.
  const setPoster = () => {
    if (!video.poster && photo.currentSrc) video.poster = photo.currentSrc;
  };
  if (photo && photo.currentSrc) setPoster();
  else photo?.addEventListener('load', setPoster, { once: true });

  const box = document.createElement('span');
  box.className = 'clip-load';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `<img src="${LOGO}" alt=""><i></i>`;
  media.appendChild(box);
  card.classList.add('clip-wait');

  let timer;
  const ready = whenReady(video).then((ok) => {
    card.classList.remove('clip-wait');
    timer = setTimeout(() => box.remove(), 400);
    return ok;
  });
  // The marked card (not its hidden carousel copies) holds the intro.
  if (card.hasAttribute('data-hold') && card.getAttribute('aria-hidden') !== 'true') holdIntro(ready);

  return () => {
    clearTimeout(timer);
    photo?.removeEventListener('load', setPoster);
    box.remove();
    card.classList.remove('clip-wait');
  };
}
