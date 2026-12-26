const { chromium, webkit } = require('@playwright/test');
const N = [
  'index',
  'octet',
  'texthtml',
  'cors',
  'nocors',
  'missing',
  'previewpage',
  'jsplain',
  'nomodule',
  'nosize',
  'noposter',
  'file',
];
(async () => {
  await Promise.all(
    [
      ['chromium', chromium],
      ['webkit', webkit],
    ].map(async ([e, t]) => {
      let b;
      try {
        b = await t.launch();
      } catch (x) {
        console.log(e, 'LAUNCH', x.message.slice(0, 300));
        return;
      }
      console.log(e, b.version());
      for (const n of N) {
        const p = await b.newPage({ viewport: { width: 800, height: 700 } });
        const log = [];
        p.on(
          'console',
          (m) => ['error', 'warning'].includes(m.type()) && log.push(m.text().slice(0, 260)),
        );
        p.on('pageerror', (x) => log.push('PE ' + x.message.slice(0, 160)));
        await p
          .goto(
            n === 'file'
              ? 'file://' + __dirname + '/a/file.html'
              : `http://127.0.0.1:4601/${n}.html`,
          )
          .catch((x) => log.push('NAV ' + x.message));
        await p
          .waitForFunction(() => (window.ev || []).some((x) => x[0] !== 'model-visibility'), null, {
            timeout: 9000,
          })
          .catch(() => {});
        await p.waitForTimeout(700);
        const r = await p.evaluate(() => {
          const m = document.querySelector('model-viewer');
          const q = m.getBoundingClientRect();
          return {
            ev: window.ev,
            loaded: m.loaded,
            def: !!customElements.get('model-viewer'),
            box: [Math.round(q.width), Math.round(q.height)],
          };
        });
        await p.screenshot({ path: `${__dirname}/${e}-${n}.png` });
        console.log(e, n, JSON.stringify(r), log.join(' || '));
        await p.close();
      }
      await b.close();
    }),
  );
})();
