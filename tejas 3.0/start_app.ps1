Write-Host "Starting PPT Voice Assistant..." -ForegroundColor Green

# Check if backend is running
$backendTest = try { Invoke-RestMethod -Uri "http://localhost:8001/" -Method GET -TimeoutSec 2 } catch { $null }

if ($backendTest) {
    Write-Host "Backend already running!" -ForegroundColor Yellow
} else {
    Write-Host "Starting Backend Server..." -ForegroundColor Cyan
    Start-Job -ScriptBlock { 
        Set-Location "C:\Users\pk913\OneDrive\Desktop\ppt voice assist\tejas 3.0"
        python backend_server.py 
    } -Name "PPTBackend"
    
    Start-Sleep -Seconds 5
    
    $response = try { Invoke-RestMethod -Uri "http://localhost:8001/" -Method GET -TimeoutSec 10 } catch { $null }
    if ($response) {
        Write-Host "Backend Started Successfully!" -ForegroundColor Green
    } else {
        Write-Host "Backend failed to start!" -ForegroundColor Red
        exit 1
    }
}

Write-Host "Starting Frontend Server..." -ForegroundColor Cyan
Write-Host "Open your browser to the URL shown below!" -ForegroundColor Magenta

Set-Location "voice-magic-present-main"
npm run dev