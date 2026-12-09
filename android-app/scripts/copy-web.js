// Depo kökündeki web uygulamasını (PWA) Android projesinin www klasörüne kopyalar.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..', '..'), www = path.resolve(__dirname, '..', 'www');
fs.mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'zxing.min.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) {
  fs.copyFileSync(path.join(root, f), path.join(www, f));
}
// Google Play sürümü: otomatik yorum kapalı (sayım + kılavuz eşikleri referans olarak).
const ix = path.join(www, 'index.html');
let html = fs.readFileSync(ix, 'utf8');
if (!html.includes('window.FISH_PLAY=1')) {
  html = html.replace('<script', '<script>window.FISH_PLAY=1;</script>\n<script');
  fs.writeFileSync(ix, html);
}
console.log('web dosyaları kopyalandı (Play kipi) ->', www);
