// Embeds pdf.js (gzipped + base64) into the reader's HTML between markers. Re-running replaces the old copy.
// usage: node embed-pdfjs.mjs <pdfjs package dir> <reader html>
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
const [pkg, html] = process.argv.slice(2);
const version = JSON.parse(readFileSync(pkg + '/package.json', 'utf8')).version;
const pack = f => gzipSync(readFileSync(pkg + '/build/' + f), { level: 9 }).toString('base64');
const lib = pack('pdf.min.mjs'), worker = pack('pdf.worker.min.mjs');
const block = `<!-- pdfjs:start -->
<!-- pdf.js ${version} by Mozilla (https://github.com/mozilla/pdf.js), Apache License 2.0
     (https://www.apache.org/licenses/LICENSE-2.0). Embedded unmodified, gzipped and base64-encoded,
     so this page stays a single file that can read PDFs offline. -->
<script type="application/octet-stream" id="pdfjs-lib">${lib}</script>
<script type="application/octet-stream" id="pdfjs-worker">${worker}</script>
<!-- pdfjs:end -->`;
let src = readFileSync(html, 'utf8');
src = /<!-- pdfjs:start -->[\s\S]*<!-- pdfjs:end -->/.test(src)
  ? src.replace(/<!-- pdfjs:start -->[\s\S]*<!-- pdfjs:end -->/, () => block)
  : src.replace(/<\/body>/, () => block + '\n</body>');
writeFileSync(html, src);
console.log(`pdf.js ${version}: lib ${lib.length} + worker ${worker.length} base64 chars; html now ${src.length} chars`);
