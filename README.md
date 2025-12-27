# Portfolio Website

Discord temalı modern portfolyo web sitesi.

## Özellikler

- 🎨 Modern ve responsive tasarım
- 💜 Discord temalı renk paleti
- 📱 Mobil uyumlu
- ⚡ Hızlı yükleme animasyonları
- 🎯 Özelleştirilebilir profil bilgileri
- 🔄 Discord durumu göstergesi

## Kullanım

1. `index.html` dosyasını bir web tarayıcısında açın
2. Kendi bilgilerinizi `script.js` dosyasındaki `profileData` objesinde düzenleyin

## Özelleştirme

### Profil Bilgilerini Değiştirme

`script.js` dosyasındaki `profileData` objesini düzenleyin:

```javascript
const profileData = {
    name: "Kendi Adınız",
    location: "Şehir, Ülke",
    quote: "Kendi alıntınız",
    quoteAuthor: "Yazar",
    discordStatus: "online", // "online", "idle", "dnd", "offline"
    profileImage: "profil-resmi-url",
    bannerImage: "banner-resmi-url", // Opsiyonel
    discordServer: {
        name: "Sunucu Adı",
        invite: "davet-linki"
    }
};
```

### Renkleri Değiştirme

`styles.css` dosyasındaki CSS değişkenlerini düzenleyin:

```css
:root {
    --discord-blurple: #5865F2;
    --discord-dark: #2C2F33;
    /* ... diğer renkler */
}
```

## Dosya Yapısı

```
site test/
├── index.html      # Ana HTML dosyası
├── styles.css      # Stil dosyası
├── script.js       # JavaScript dosyası
└── README.md       # Bu dosya
```

## Tarayıcı Desteği

- Chrome (son 2 versiyon)
- Firefox (son 2 versiyon)
- Safari (son 2 versiyon)
- Edge (son 2 versiyon)

## Notlar

- Profil resmi ve banner resmi için URL kullanabilir veya yerel dosya yolu ekleyebilirsiniz
- Discord durumu şu anda statik olarak ayarlanmıştır. Gerçek zamanlı durum için Discord API entegrasyonu gerekir

