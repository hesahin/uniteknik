# 🚀 Otomatik VPS Kurulum Scripti

Bu script, VPS sunucusuna Uniteknik Next.js uygulamasını otomatik olarak kurar.

## 📋 Ön Gereksinimler

### Local Makinede (Script'i çalıştıracağın bilgisayar):
- macOS/Linux işletim sistemi
- `sshpass` paketi kurulu olmalı

**macOS için sshpass kurulumu:**
```bash
brew install hudochenkov/sshpass/sshpass
```

**Linux için sshpass kurulumu:**
```bash
# Ubuntu/Debian
sudo apt install sshpass

# CentOS/RHEL
sudo yum install sshpass
```

### VPS Sunucusunda:
- Ubuntu 18.04+ (veya Debian tabanlı)
- Root erişimi
- İnternet bağlantısı

## 🎯 Kullanım

### 1. Script'i çalıştırılabilir yap:
```bash
chmod +x deploy.sh
```

### 2. Script'i çalıştır:
```bash
./deploy.sh
```

### 3. İstenen bilgileri gir:
- **VPS IP Adresi**: Sunucunun IP adresi (örn: 37.148.210.168)
- **VPS Root Şifresi**: Root kullanıcısının şifresi
- **Domain Adı**: Site domain'i (örn: uniteknik.com)
- **GitHub Repository URL**: Projenin GitHub URL'i (varsayılan: https://github.com/hesahin/uniteknik.git)
- **SSL Sertifikası**: Let's Encrypt SSL kurulsun mu? (y/n)

## 📝 Script Ne Yapıyor?

1. ✅ Sistem güncellemesi yapar
2. ✅ Firewall kurallarını ayarlar (SSH, HTTP, HTTPS)
3. ✅ Node.js 20.x kurar
4. ✅ Nginx web server kurar
5. ✅ GitHub'dan projeyi klonlar
6. ✅ Dependencies yükler ve build yapar
7. ✅ Nginx konfigürasyonunu oluşturur ve aktif eder
8. ✅ (Opsiyonel) SSL sertifikası kurar

## ⚠️ Önemli Notlar

### DNS Ayarları
Script çalıştıktan sonra domain sağlayıcında DNS kayıtlarını eklemelisin:

```
A     @            YOUR_VPS_IP
A     www          YOUR_VPS_IP
```

### SSL Sertifikası
SSL kurulumu için:
- Domain'in DNS kayıtları yapılmış olmalı
- Domain VPS IP'sine yönlendirilmiş olmalı
- DNS propagation tamamlanmış olmalı (24 saate kadar sürebilir)

### Güvenlik
- Script çalıştıktan sonra root şifresini değiştirmeyi unutma
- SSH key authentication kullanman önerilir

## 🔄 Güncelleme

Siteyi güncellemek için VPS'te şu komutları çalıştır:

```bash
cd /var/www/uniteknik
git pull origin main
npm install
npm run build
systemctl reload nginx
```

## 🆘 Sorun Giderme

### SSH Bağlantı Hatası
- IP adresini kontrol et
- Root şifresini kontrol et
- VPS'in çalıştığından emin ol

### Build Hatası
- GitHub repository URL'ini kontrol et
- Repository'nin public olduğundan emin ol
- VPS'te yeterli disk alanı olduğunu kontrol et

### Nginx Hatası
```bash
# VPS'te kontrol et
nginx -t
tail -f /var/log/nginx/error.log
```

### SSL Kurulum Hatası
- DNS kayıtlarının yapıldığından emin ol
- DNS propagation'in tamamlandığını kontrol et
- Domain'in VPS IP'sine yönlendirildiğini kontrol et

## 📞 Destek

Sorun yaşarsan:
1. Script çıktısını kontrol et
2. VPS loglarını kontrol et: `/var/log/nginx/error.log`
3. Build çıktısını kontrol et: `/var/www/uniteknik/out`

