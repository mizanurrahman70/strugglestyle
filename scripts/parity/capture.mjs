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
    document.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
    document.querySelectorAll('video').forEach((v) => v.pause());
    // Load every image now, so lazy loading timing never leaves a blank area in one capture only.
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = 'eager'));
    // Scroll through so lazy images start loading, then return to the top.
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await sleep(40);
    }
    window.scrollTo(0, 0);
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
