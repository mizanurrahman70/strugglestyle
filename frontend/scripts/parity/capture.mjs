// Puts a page into a stable, comparable state and takes a full-page screenshot.
const SETTLE_CSS = `*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}`;

export async function newParityContext(browser, width) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce', // stops autoplay in both sites (spec: reduced-motion support)
  });
  // Skip the zipper intro, as a returning visitor would.
  await context.addInitScript(() => {
    try {
      sessionStorage.setItem('ss-intro-seen', '1');
    } catch {}
    // The capture scrolls the whole page to load lazy images. Scroll-driven widgets (the About CEO letter reveals
    // one paragraph per scroll) would end in a timing-dependent state, so page scroll handlers are muted
    // while `__parityMuteScroll` is set. Real scrolling is checked separately.
    const add = window.addEventListener.bind(window);
    window.addEventListener = (type, fn, opts) =>
      type === 'scroll' && typeof fn === 'function'
        ? add(type, (e) => (window.__parityMuteScroll ? undefined : fn.call(window, e)), opts)
        : add(type, fn, opts);
  });
  return context;
}

export async function capture(context, url, file) {
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  // Video downloads can keep "load" pending for a long time; never wait past 15 s.
  await page.waitForLoadState('load', { timeout: 15000 }).catch(() => {});
  await page.addStyleTag({ content: SETTLE_CSS });
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    // `html{scroll-behavior:smooth}` would leave scrollTo(0, 0) mid-flight when the screenshot is taken.
    document.documentElement.style.scrollBehavior = 'auto';
    document.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
    document.querySelectorAll('video').forEach((v) => v.pause());
    // Load every image now, so lazy loading timing never leaves a blank area in one capture only.
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = 'eager'));
    // Let the page's scripts attach first (the Next app hydrates after load), so scroll-driven widgets such
    // as the About CEO letter see the same scroll events in both captures.
    await sleep(800);
    window.__parityMuteScroll = true;
    // Scroll through so lazy images start loading, then return to the top.
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await sleep(40);
    }
    window.scrollTo(0, 0);
    await sleep(100);
    window.__parityMuteScroll = false;
    await document.fonts.ready;
    // Wait for pending images, but never past 15 s (an image that never loads must not hang the run).
    const pending = [...document.images].filter((i) => !i.complete);
    await Promise.race([
      Promise.all(
        pending.map(
          (i) =>
            new Promise((r) => {
              i.addEventListener('load', r);
              i.addEventListener('error', r);
            }),
        ),
      ),
      sleep(15000),
    ]);
  });
  await page.waitForTimeout(150);
  // Crop to the viewport width: off-screen carousel clones would otherwise widen the capture,
  // even though the pages clip horizontal overflow and never scroll sideways.
  const { width, height } = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    height: document.documentElement.scrollHeight,
  }));
  await page.screenshot({ path: file, fullPage: true, clip: { x: 0, y: 0, width, height } });
  await page.close();
}
