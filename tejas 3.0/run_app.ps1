# PPT Voice Assistant Startup Script
Write-Host "🚀 Starting PPT Voice Assistant..." -ForegroundColor Green
Write-Host "=================================" -ForegroundColor Yellow

# Check if backend is already running
$backendRunning = Get-NetTCPConnection -LocalPort 8001 -ErrorAction SilentlyContinue
if ($backendRunning) {
    Write-Host "⚠️ Backend already running on port 8001" -ForegroundColor Yellow
} else {
    Write-Host "📡 Starting Backend Server..." -ForegroundColor Cyan
    Start-Job -ScriptBlock { 
        Set-Location "C:\Users\pk913\OneDrive\Desktop\ppt voice assist\tejas 3.0"
        python backend_server.py 
    } -Name "PPTBackend"
    
    # Wait for backend to start
    Write-Host "⏳ Waiting for backend to start..." -ForegroundColor Yellow
    Start-Sleep -Seconds 5
    
    # Verify backend is running
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:8001/" -Method GET -TimeoutSec 10
        Write-Host "✅ Backend Started: $($response.message)" -ForegroundColor Green
    } catch {
        Write-Host "❌ Backend failed to start: $($_.Exception.Message)" -ForegroundColor Red
        exit 1
    }
}

Write-Host "🌐 Starting Frontend Server..." -ForegroundColor Cyan
Write-Host "📱 Open your browser to: http://localhost:5173" -ForegroundColor Magenta
Write-Host "=================================" -ForegroundColor Yellow

# Change to frontend directory and start
Set-Location "C:\Users\pk913\OneDrive\Desktop\ppt voice assist\tejas 3.0\voice-magic-present-main"
npm run dev