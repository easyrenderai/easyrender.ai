// usage: node gen.cjs   (needs the npm package qrcode). Writes codes.json: 24 codes, 3 address lengths x 4 products x 2 levels.
const Q = require('qrcode');
const fs = require('fs');
const P = ['T-014', 'C-207', 'L-330', 'V-081'],
  out = {};
const F = {
  short: (p) => `https://example.com/p/${p}`,
  medium: (p) => `https://example.com/products/oak-side-table-${p}`,
  long: (p) =>
    `https://example.com/products/oak-side-table-${p}?utm_source=catalogue&utm_medium=print&utm_campaign=spring-2027`,
};
for (const [k, f] of Object.entries(F))
  for (const p of P)
    for (const l of ['M', 'H']) {
      const u = f(p),
        q = Q.create(u, { errorCorrectionLevel: l });
      out[`${k}-${p}-${l}`] = { url: u, n: q.modules.size, bits: Array.from(q.modules.data) };
      if (p === 'T-014') console.log(k, u.length, l, 'v' + q.version, q.modules.size);
    }
fs.writeFileSync(__dirname + '/codes.json', JSON.stringify(out));
