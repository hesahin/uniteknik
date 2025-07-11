# 🚀 Uniteknik Website Deployment Rehberi

## Hızlı Başlangıç

Bu Next.js projesi static export olarak ayarlandı ve herhangi bir web hosting'e upload edilebilir.

## 📦 Projeyi Build Alma

```bash
# Dependencies yükle
npm install

# Production build al
npm run export
```

Bu komut `out` klasörü oluşturacak. Bu klasördeki tüm dosyalar hosting'e upload edilecek.

## 🌐 Hosting Seçenekleri

### 1. **Vercel (ÖNERİLEN - Ücretsiz)**

En kolay ve hızlı seçenek:

```bash
# Vercel CLI yükle
npm install -g vercel

# Login ol
vercel login

# Deploy et
vercel --prod
```

**Avantajları:**
- ✅ Otomatik SSL
- ✅ CDN dahil  
- ✅ Git entegrasyonu
- ✅ Custom domain ücretsiz
- ✅ Otomatik backup

### 2. **Netlify (Ücretsiz)**

Drag & drop ile kolay:

```bash
npm run export
```

- `out` klasörünü [netlify.com](https://netlify.com)'da "Sites" bölümüne sürükleyip bırak
- Custom domain ekleyebilirsin

### 3. **Shared Hosting (cPanel)**

Türk hosting firmaları için:

```bash
npm run export
```

- `out` klasöründeki tüm dosyaları `public_html` veya `www` klasörüne upload et
- FTP veya cPanel File Manager kullan

**Önerilen Hosting Firmaları:**
- Turhost
- Hostinger  
- Hosting.com.tr

### 4. **VPS/Cloud Server**

Daha gelişmiş kullanım için:

```bash
# Sunucuda
npm install
npm run export

# Nginx/Apache yapılandır
# SSL sertifikası ekle (Let's Encrypt)
```

## 🔧 Önemli Notlar

### SSL Sertifikası
- **Ücretsiz:** Let's Encrypt
- **Hosting:** Çoğu hosting SSL dahil
- **CDN:** Cloudflare ücretsiz SSL

### Domain Ayarları
- DNS A kaydı: hosting IP'sine
- CNAME: www subdomain için
- TTL: 3600 (1 saat)

### Performance Optimizasyonu
- ✅ Tailwind CSS optimize edildi
- ✅ Images unoptimized (static export için)
- ✅ Tüm sayfalar pre-rendered

## 📱 Test Etme

Deploy sonrası kontrol et:
- ✅ Responsive tasarım (mobil/tablet)
- ✅ Telefon numarası linklerini
- ✅ WhatsApp butonunu
- ✅ Contact form'u
- ✅ Smooth scroll navigation

## 🆘 Sorun Giderme

### Build Error
```bash
# Node modules temizle
rm -rf node_modules package-lock.json
npm install
npm run export
```

### Image Hataları
Images Unsplash'ten geliyor, internet bağlantısı gerekli.

### 404 Errors
Hosting'de index.html'in root'ta olduğundan emin ol.

## 📧 Destek

Sorun yaşarsan:
1. Console hatalarını kontrol et (F12)
2. Network tab'inde failed requests'leri kontrol et
3. Hosting support'a danış

---

**🎉 Başarılar! Siteniz artık canlıda!** 