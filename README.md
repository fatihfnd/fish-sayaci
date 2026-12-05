# FISHtap — FISH/CISH sinyal sayacı

Mikroskop başında FISH / CISH sinyal sayımı için çevrimdışı çalışan web uygulaması (PWA).

**Adres:** https://fatihfnd.github.io/fish-sayaci/

## Telefona kurulum
- **iPhone (Safari):** Paylaş > Ana Ekrana Ekle
- **Android (Chrome):** ⋮ menü > Uygulamayı yükle / Ana ekrana ekle

## Kullanıcılar
Açılışta "Kim sayıyor?" ekranı gelir; her kullanıcı yalnızca kendi olgularını görür. Tek kullanıcı için "Açılışta sorma" seçilebilir. Açılışta olguya bağlı olmayan boş bir sayım başlar.

## Sayım
- **Dokunmatik:** sol yarı = kanal 1 (yeşil / CISH'te siyah), sağ yarı = kanal 2 (kırmızı), iki parmak = yeni hücre, aşağı kaydır = geri al. Break-apart'ta sol = normal, sağ = ayrık, iki parmak = izole 3′, uzun bas = diğer.
- **Sesli (mikrofon düğmesi — telefonda sağ altta büyük düğme):** "2 yeşil 3 kırmızı yeni hücre", "geri al", "iki geri al", "duraklat / devam"; break-apart'ta "on normal", "ayrık", "izole", "diğer". Ses tanıma için internet gerekir.
- **Klavye / fare:** masaüstündeki gibi (Ayarlar'dan atanabilir).

## Barkod
Menü > **Barkod okut** (ya da Olgu bilgileri > Barkod okut): arka kamera açılır; QR, DataMatrix, Code128, Code39, EAN okunur.
Okunan kod rapor no, blok veya protokol alanına yazılır; "26-B-1234 A3" gibi iki parçalı kodlar rapor no + blok olarak ayrılabilir.
Aynı numarayla kayıtlı bir olgu varsa doğrudan açılabilir. Android'de tarayıcının yerleşik barkod tanıyıcısı, iPhone'da ZXing kullanılır.

## Veri
Kayıtlar yalnızca bu cihazın tarayıcısında saklanır; sunucuya hiçbir veri gönderilmez.
Kayıtlar > "Yedek al" ile .json yedeği alınır; Windows programında "Yedek yükle" ile aktarılır.
Kayıtlar > "Excel dosyası (özet)" tüm olguları .xlsx olarak verir.

Yorum eşikleri: HER2 meme ASCO/CAP 2018, HER2 mide CAP/ASCP/ASCO, ALK Vysis; diğer problar laboratuvar eşiği (olgu bilgilerinden düzenlenebilir).


Barkod çözümleme: [ZXing (MIT)](https://github.com/zxing-js/library) — `zxing.min.js`.
