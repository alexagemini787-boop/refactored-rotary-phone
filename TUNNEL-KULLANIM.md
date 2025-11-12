# Cloudflare Tunnel ile Canlıya Alma

Bu projeyi Cloudflare Tunnel kullanarak geçici olarak canlıya alabilirsiniz.

## Hızlı Başlangıç

### Yöntem 1: PowerShell Script (Önerilen)

1. PowerShell'i yönetici olarak açın
2. Proje klasörüne gidin:
   ```powershell
   cd C:\Users\Administrator\Desktop\betSim
   ```
3. Script'i çalıştırın:
   ```powershell
   .\start-tunnel.ps1
   ```
4. Terminalde görünen URL'yi kopyalayın (örn: `https://xxxxx.trycloudflare.com`)
5. URL'yi tarayıcıda açın

### Yöntem 2: Batch Dosyası

1. `start-tunnel.bat` dosyasına çift tıklayın
2. Terminalde görünen URL'yi kopyalayın
3. URL'yi tarayıcıda açın

### Yöntem 3: Manuel

1. Terminal açın ve proje klasörüne gidin
2. Python HTTP sunucusunu başlatın:
   ```bash
   python -m http.server 8000
   ```
3. Yeni bir terminal açın ve Cloudflare Tunnel'ı başlatın:
   ```bash
   cloudflared tunnel --url http://localhost:8000
   ```
4. Terminalde görünen URL'yi kopyalayın

## Önemli Notlar

- ⚠️ **URL geçicidir**: Her tunnel başlatıldığında yeni bir URL oluşturulur
- ⚠️ **Tunnel durdurulduğunda URL çalışmaz**: Tunnel'ı açık tutmanız gerekir
- ⚠️ **Herkese açık**: Bu URL'yi paylaşırsanız herkes erişebilir
- ✅ **Ücretsiz**: Cloudflare Tunnel tamamen ücretsizdir
- ✅ **HTTPS**: URL otomatik olarak HTTPS ile çalışır

## Tunnel'ı Durdurma

- PowerShell/Terminal penceresinde `Ctrl+C` tuşlarına basın
- Veya terminal penceresini kapatın

## Sorun Giderme

### Port 8000 kullanımda
```powershell
# Port 8000'i kullanan process'i bulun
netstat -ano | findstr :8000

# Process'i durdurun (PID'yi yukarıdaki komuttan alın)
taskkill /PID <PID> /F
```

### Cloudflared bulunamadı
- Cloudflared'i [resmi siteden](https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/) indirin
- Sistem PATH'ine ekleyin

### Python bulunamadı
- Python'u [python.org](https://www.python.org/downloads/) adresinden indirin
- Kurulum sırasında "Add Python to PATH" seçeneğini işaretleyin

