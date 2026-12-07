# 🚀 Ubuntu VPS Kurulum Rehberi

## 📋 Ön Gereksinimler
- ✅ Ubuntu VPS (18.04+)
- ✅ Root erişimi
- ✅ Domain (örn: uniteknik.com)

---

## 🔧 1. Sunucu Hazırlığı

### SSH ile bağlanın:
```bash
ssh root@YOUR_VPS_IP
```

### Sistem güncellemesi:
```bash
apt update && apt upgrade -y
apt install curl wget git ufw -y
```

### Firewall ayarları:
```bash
ufw allow ssh
ufw allow 80
ufw allow 443
ufw enable
```

---

## 📦 2. Node.js Kurulumu

```bash
# Node.js 20.x yükle
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# Versiyonları kontrol et
node --version    # v20.x.x
npm --version     # 10.x.x
```

---

## ⚙️ 3. PM2 Process Manager

```bash
# PM2 yükle
npm install -g pm2

# PM2 auto-start ayarla
pm2 startup systemd
# Çıkan komutu çalıştır (pm2 save komutu verecek)
```

---

## 🌐 4. Nginx Web Server

```bash
# Nginx yükle
apt install nginx -y

# Nginx servisini başlat
systemctl start nginx
systemctl enable nginx

# Test et
curl localhost    # Nginx welcome page görmeli
```

---

## 📁 5. Proje Transfer İşlemi

### Seçenek A: Git Clone (Önerilen)
```bash
# Proje klasörü oluştur
mkdir -p /var/www
cd /var/www

# GitHub'dan clone et (eğer repo varsa)
git clone https://github.com/YOUR_USERNAME/uniteknik.git
cd uniteknik
```

### Seçenek B: Manuel Upload
```bash
# Bilgisayarınızda proje klasöründe
tar -czf uniteknik.tar.gz .

# VPS'e upload et
scp uniteknik.tar.gz root@YOUR_VPS_IP:/var/www/

# VPS'te extract et
cd /var/www
tar -xzf uniteknik.tar.gz
mv uniteknik uniteknik-site
cd uniteknik-site
```

---

## 🔨 6. Proje Build İşlemi

```bash
# Proje klasöründe
cd /var/www/uniteknik

# Dependencies yükle
npm install

# Production build (out klasörünü oluşturur)
npm run build

# Build başarılı mı kontrol et
ls -la out/
```

**Not:** Static export kullandığımız için PM2'ye gerek yok. Nginx doğrudan `out` klasöründeki dosyaları serve edecek.

---

## ⚡ 7. Nginx Yapılandırması

### Site config dosyası oluştur:
```bash
nano /etc/nginx/sites-available/uniteknik
```

### Config içeriği (Static Export için):
```nginx
server {
    listen 80;
    server_name uniteknik.com www.uniteknik.com;
    
    root /var/www/uniteknik/out;
    index index.html;
    
    # Try files, fallback to index.html for SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Static assets caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
}
```

**Not:** Bu konfigürasyon static export için. Nginx doğrudan `out` klasöründeki dosyaları serve eder. PM2'ye gerek yoktur.

### Site'ı aktif et:
```bash
# Site'ı enable et
ln -s /etc/nginx/sites-available/uniteknik /etc/nginx/sites-enabled/

# Default site'ı disable et
rm /etc/nginx/sites-enabled/default

# Nginx config test et
nginx -t

# Nginx'i restart et
systemctl restart nginx
```

---

## 🔒 8. SSL Sertifikası (Let's Encrypt)

```bash
# Certbot yükle
apt install snapd -y
snap install core; snap refresh core
snap install --classic certbot

# Certbot'u PATH'e ekle
ln -s /snap/bin/certbot /usr/bin/certbot

# SSL sertifikası al
certbot --nginx -d uniteknik.com -d www.uniteknik.com

# Auto-renewal test et
certbot renew --dry-run
```

---

## 🌍 9. Domain DNS Ayarları

Domain sağlayıcınızda (GoDaddy, Namecheap vs.) şu DNS kayıtlarını ekleyin:

```
A     @            YOUR_VPS_IP
A     www          YOUR_VPS_IP
```

---

## ✅ 10. Test ve Doğrulama

```bash
# PM2 status kontrol
pm2 status

# Site erişimi test et
curl -I uniteknik.com
curl -I https://uniteknik.com

# Nginx error logları
tail -f /var/log/nginx/error.log

# PM2 logs
pm2 logs uniteknik
```

---

## 🔄 11. Güncelleme İşlemi

Proje güncellerken:

```bash
cd /var/www/uniteknik

# Git ile güncelle
git pull origin main

# Dependencies güncelle
npm install

# Yeniden build et (out klasörünü günceller)
npm run build

# Nginx reload (yeni static dosyaları serve etmek için)
systemctl reload nginx
```

**Not:** Static export kullandığımız için PM2 restart'a gerek yok. Sadece build yapıp nginx reload yeterli.

---

## 🆘 Sorun Giderme

### Nginx 404 Error:
```bash
# out klasörü var mı kontrol et
ls -la /var/www/uniteknik/out

# Build yapılmış mı kontrol et
cd /var/www/uniteknik
npm run build

# Nginx config test
nginx -t

# Nginx error logları kontrol et
tail -f /var/log/nginx/error.log
```

### Nginx 502 Error:
```bash
# Nginx config test
nginx -t

# Nginx error logları
tail -f /var/log/nginx/error.log

# out klasörü izinleri kontrol et
ls -la /var/www/uniteknik/out
chown -R www-data:www-data /var/www/uniteknik/out
```

### Domain erişim sorunu:
```bash
# DNS propagation kontrol
nslookup uniteknik.com
dig uniteknik.com
```

---

## 📊 Monitoring (Opsiyonel)

```bash
# PM2 monitoring
pm2 install pm2-logrotate
pm2 monit

# Sistem kaynak kullanımı
htop
df -h
free -h
```

---

**🎉 Kurulum tamamlandı! Siteniz şimdi https://uniteknik.com adresinde canlı!**

**Not:** DNS propagation 24 saate kadar sürebilir. Sabırlı olun! 🌐 