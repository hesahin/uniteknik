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

# Production build
npm run build

# PM2 ile çalıştır
pm2 start npm --name "uniteknik" -- start
pm2 save

# Kontrol et
pm2 status
pm2 logs uniteknik
```

---

## ⚡ 7. Nginx Yapılandırması

### Site config dosyası oluştur:
```bash
nano /etc/nginx/sites-available/uniteknik
```

### Config içeriği:
```nginx
server {
    listen 80;
    server_name uniteknik.com www.uniteknik.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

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

# Git ile güncelle (eğer git kullanıyorsanız)
git pull origin main

# Veya yeni dosyaları upload edin

# Dependencies güncelle
npm install

# Yeniden build et
npm run build

# PM2'yi restart et
pm2 restart uniteknik

# Nginx reload (gerekirse)
systemctl reload nginx
```

---

## 🆘 Sorun Giderme

### PM2 çalışmıyor:
```bash
pm2 delete uniteknik
pm2 start npm --name "uniteknik" -- start
pm2 save
```

### Nginx 502 Error:
```bash
# PM2 çalışıyor mu kontrol et
pm2 status

# Port 3000 kullanımda mı
netstat -tlnp | grep :3000

# Nginx config test
nginx -t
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