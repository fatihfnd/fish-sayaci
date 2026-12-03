// Depo kökündeki web uygulamasını (PWA) Android projesinin www klasörüne kopyalar.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..', '..'), www = path.resolve(__dirname, '..', 'www');
fs.mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'zxing.min.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) {
  fs.copyFileSync(path.join(root, f), path.join(www, f));
}
console.log('web dosyaları kopyalandı ->', www);
