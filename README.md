# ⚖️ Saçma Mahkeme (online)

İki anonim oyuncu eşleşir, abuk bir dava için savunma yazar, hâkim karar verir.
Giriş yok, kayıt yok, hiçbir şey saklanmaz.

## Ücretsiz yayına alma (Render, alan adı gerekmez)

1. github.com'da ücretsiz hesap aç, **New repository** de ve bu klasördeki dosyaları yükle
   (`server.js`, `package.json`, `public/index.html`). `node_modules` klasörünü yükleme.
2. render.com'da hesap aç, **New → Web Service** de ve o repoyu seç.
3. Ayarlar:
   - Runtime: **Node**
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: **Free**
4. **Create Web Service** de. Birkaç dakika sonra `https://isim.onrender.com` gibi
   bedava bir adres alırsın. Bu bağlantıyı paylaş, herkes girişsiz oynar.

Not: Ücretsiz planda site bir süre kimse girmezse uyur, ilk açılış yaklaşık 30-60 sn sürebilir.

## İsteğe bağlı: gerçek yapay zekâ hâkim

Varsayılan olarak hâkim hazır espri havuzundan rastgele karar verir.
Gerçek bir yapay zekâ hâkim istersen Render'da **Environment** bölümüne şunu ekle:

- `ANTHROPIC_API_KEY` = console.anthropic.com'dan aldığın API anahtarı (ücretli kullanım, anahtarı kimseyle paylaşma)

İstersen `JUDGE_MODEL` ile model de seçebilirsin.

## Bilgisayarında denemek

    npm install
    npm start

Sonra iki sekmede http://localhost:3000 aç, ikisinde de "Rastgele eşleş"e bas.
