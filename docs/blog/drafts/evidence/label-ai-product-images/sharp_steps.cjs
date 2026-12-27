// The sharp half of export_test.py, which calls it: node sharp_steps.cjs <work folder> <first | keep | last>
// Uses the copy of sharp that Next.js installs in this repo.
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');

const web = createRequire(path.join(__dirname, '../../../../../apps/web/package.json'));
const sharp = createRequire(web.resolve('next/package.json'))('sharp');
const [dir, step] = process.argv.slice(2);
const at = (name) => path.join(dir, name);
const xmp = fs.readFileSync(at('packet.xmp'), 'utf8');

// A plain table drawn with rectangles: nobody's photo and no generator.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1600">
<rect width="1600" height="1600" fill="#ffffff"/>
<rect x="300" y="620" width="1000" height="90" fill="#8a5a33"/>
<rect x="360" y="710" width="880" height="110" fill="#6f4627"/>
<rect x="370" y="820" width="80" height="460" fill="#7b4f2d"/>
<rect x="1150" y="820" width="80" height="460" fill="#7b4f2d"/>
</svg>`;

const steps = {
  first: async () => {
    await sharp(Buffer.from(svg)).withXmp(xmp).jpeg({ quality: 90 }).toFile(at('test.jpg'));
  },
  keep: async () => {
    for (const type of ['jpg', 'webp', 'avif', 'png']) {
      await sharp(at('test.jpg'))
        .resize(800)
        .toFile(at(`sharp-default.${type}`));
      await sharp(at('test.jpg'))
        .resize(800)
        .keepMetadata()
        .toFile(at(`sharp-keep.${type}`));
    }
  },
  // The finished files carry no value: write it on them, as the last thing that touches them.
  last: async () => {
    await sharp(at('finished.webp'))
      .withXmp(xmp)
      .webp({ quality: 85 })
      .toFile(at('last-sharp.webp'));
    await sharp(at('finished.jpg')).withXmp(xmp).jpeg({ quality: 85 }).toFile(at('last-sharp.jpg'));
  },
};
steps[step]().then(() => {
  console.log(
    JSON.stringify({
      sharp: sharp.versions.sharp,
      libvips: sharp.versions.vips,
      node: process.versions.node,
    }),
  );
});
