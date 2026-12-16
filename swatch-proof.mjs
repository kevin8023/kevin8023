// node swatch-proof.mjs [RRGGBB ...]  (creates swatches.svg in the working directory)
import { writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const pairs = ['B9848C', 'B57975', '7A9994', '87987A', 'F0EEF0', 'EFE6D5'];
const colors = (args.length ? args : pairs).map(input => {
  if (!/^#?[\da-f]{6}$/i.test(input)) throw new Error('Expected six hexadecimal digits per color.');
  return input.replace('#', '').toUpperCase();
});
if (colors.length > 40) throw new Error('Use at most 40 colors per sheet.');

function labelFor(hex) {
  const [r, g, b] = hex.match(/../g).map(byte => {
    const x = parseInt(byte, 16) / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const black = (y + 0.05) / 0.05;
  const white = 1.05 / (y + 0.05);
  return { ink: black >= white ? '#000000' : '#FFFFFF', ratio: Math.max(black, white) };
}

const height = Math.ceil(colors.length / 2) * 164 + 118;
const cards = colors.map((hex, index) => {
  const { ink, ratio } = labelFor(hex);
  return `  <g transform="translate(${32 + index % 2 * 404} ${86 + Math.floor(index / 2) * 164})" fill="${ink}">
    <rect width="392" height="152" rx="14" fill="#${hex}"/>
    <text x="26" y="73" font-size="41" font-weight="700">#${hex}</text>
    <text x="28" y="112" font-size="20">${ink === '#000000' ? 'Black' : 'White'} label · ${ratio.toFixed(2)}:1</text>
  </g>`;
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="${height}" viewBox="0 0 860 ${height}" role="img" aria-labelledby="title desc" font-family="system-ui, sans-serif">
  <title id="title">Swatch proof · sRGB</title>
  <desc id="desc">Solid colors with black or white labels: ${colors.join(', ')}.</desc>
  <rect width="100%" height="100%" fill="#ffffff"/>
  <text x="32" y="53" font-size="30" fill="#202839" font-weight="700">Swatch proof</text>
  <text x="828" y="51" text-anchor="end" font-size="18" fill="#4b5563">sRGB  /  label contrast</text>
${cards.join('\n')}
</svg>\n`;
writeFileSync('swatches.svg', svg, { flag: 'wx' });
