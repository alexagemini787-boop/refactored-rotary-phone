@echo off
echo ========================================
echo Sweet Bonanza Simulator - Cloudflare Tunnel
echo ========================================
echo.
echo Yerel sunucu başlatılıyor (Port 8000)...
start /B python -m http.server 8000
echo.
echo Sunucu başlatıldı!
echo.
echo Cloudflare Tunnel başlatılıyor...
echo.
echo ⚠️  LUTFEN BIR SONRAKI SATIRDA GORUNEN URL'YI KOPYALAYIN!
echo ⚠️  Bu URL projenizin canlı halini gosterir.
echo.
cloudflared tunnel --url http://localhost:8000
pause

