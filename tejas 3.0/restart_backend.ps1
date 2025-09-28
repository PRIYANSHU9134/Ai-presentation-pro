Write-Host "🔄 Restarting PPT Voice Assistant Backend..." -ForegroundColor Green

# Stop any existing backend processes
Get-Process | Where-Object {$_.ProcessName -eq "python" -and $_.MainWindowTitle -like "*backend*"} | Stop-Process -Force -ErrorAction SilentlyContinue

# Wait for processes to stop
Start-Sleep -Seconds 2

# Kill any process using port 8001
$proc = netstat -ano | Select-String ":8001.*LISTENING" | ForEach-Object { ($_ -split '\s+')[-1] }
if ($proc) {
    Write-Host "Stopping process using port 8001..." -ForegroundColor Yellow
    Stop-Process -Id $proc -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

# Start new backend server
Write-Host "🚀 Starting Enhanced Backend Server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\pk913\OneDrive\Desktop\ppt voice assist\tejas 3.0'; Write-Host '🎤 Starting Enhanced Voice Assistant Backend...' -ForegroundColor Green; python backend_server.py" -WindowStyle Normal

# Wait and verify
Start-Sleep -Seconds 5

try {
    $response = Invoke-RestMethod -Uri "http://localhost:8001/" -Method GET -TimeoutSec 10
    Write-Host "✅ Backend Started: $($response.message)" -ForegroundColor Green
    Write-Host "🎤 Enhanced voice recognition with active/silent modes is now ready!" -ForegroundColor Magenta
} catch {
    Write-Host "❌ Backend failed to start: $($_.Exception.Message)" -ForegroundColor Red
}