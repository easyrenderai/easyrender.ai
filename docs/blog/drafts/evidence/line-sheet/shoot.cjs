const R = `${require('node:path').resolve(__dirname, '../../../../../apps/web/node_modules')}/`;
const { chromium } = require(`${R}@playwright/test`);
const QR = require(`${R}qrcode`);
const fs = require('node:fs');
const a = JSON.parse(fs.readFileSync(0, 'utf8')),
  cmd = process.argv[2];
(async () => {
  if (cmd === 'qr') {
    const q = QR.create(a.text, { errorCorrectionLevel: 'M' });
    if (q.modules.size !== 29) console.error('modules', q.modules.size);
    process.stdout.write(
      await QR.toString(a.text, { type: 'svg', errorCorrectionLevel: 'M', margin: 4 }),
    );
    return;
  }
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await p.goto(`file://${a.html}`);
  await p.evaluate(() => document.fonts.ready);
  if (cmd === 'page') {
    if (
      await p.evaluate(() => {
        if (document.documentElement.scrollHeight <= 1123) return false;
        document.body.classList.add('tight');
        return true;
      })
    )
      console.log('longer words: tighter row spacing used');
    console.log(
      JSON.stringify(
        await p.evaluate(() => ({
          h: document.documentElement.scrollHeight,
          over: [...document.querySelectorAll('h2,p,dt,dd,label,.sku,footer div,.mark')]
            .filter(
              (e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline',
            )
            .map((e) => e.textContent),
          qr: document.querySelector('.buy svg').getBoundingClientRect().width,
        })),
      ),
    );
    if (await p.evaluate(() => document.documentElement.scrollHeight > 1123))
      console.log('TOO TALL: shorten a string, the page no longer fits A4');
    await p.screenshot({ path: a.png, clip: { x: 0, y: 0, width: 794, height: 1123 } });
    await p.pdf({ path: a.pdf, preferCSSPageSize: true, printBackground: true });
    console.log('pdf', fs.statSync(a.pdf).size);
  } else {
    await p.setViewportSize({ width: 1400, height: 1000 });
    const s = p.locator('#s');
    console.log(JSON.stringify(await s.boundingBox()));
    await s.screenshot({ path: a.png });
  }
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
