Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Sweet Bonanza Simulator - Cloudflare Tunnel" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Python server is already running
$port8000 = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue
if (-not $port8000) {
    Write-Host "Yerel sunucu başlatılıyor (Port 8000)..." -ForegroundColor Yellow
    Start-Process python -ArgumentList "-m","http.server","8000" -WindowStyle Hidden
    Start-Sleep -Seconds 2
    Write-Host "Sunucu başlatıldı!" -ForegroundColor Green
    Write-Host ""
} else {
    Write-Host "Sunucu zaten çalışıyor (Port 8000)" -ForegroundColor Green
    Write-Host ""
}

Write-Host "Cloudflare Tunnel başlatılıyor..." -ForegroundColor Yellow
Write-Host ""
Write-Host "⚠️  LUTFEN BIR SONRAKI SATIRDA GORUNEN URL'YI KOPYALAYIN!" -ForegroundColor Red
Write-Host "⚠️  Bu URL projenizin canlı halini gösterir." -ForegroundColor Red
Write-Host ""
Write-Host "Tunnel'ı durdurmak için: Ctrl+C" -ForegroundColor Yellow
Write-Host ""

# Start Cloudflare Tunnel
cloudflared tunnel --url http://localhost:8000

Read-Host "`nPress Enter to exit"

