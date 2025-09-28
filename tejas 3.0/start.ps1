# PPT Voice Assistant Startup Script
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "   PPT Voice Assistant Integration   " -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Check if Python is installed
Write-Host "Checking Python installation..." -ForegroundColor Yellow
try {
    $pythonVersion = python --version 2>&1
    Write-Host "✓ Python found: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Python not found. Please install Python and try again." -ForegroundColor Red
    exit 1
}

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version 2>&1
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js and try again." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow

# Install Python dependencies
Write-Host "Installing Python backend dependencies..." -ForegroundColor Cyan
pip install -r requirements.txt
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to install Python dependencies" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Python dependencies installed" -ForegroundColor Green

# Install Node.js dependencies
Write-Host "Installing Node.js frontend dependencies..." -ForegroundColor Cyan
Set-Location "voice-magic-present-main"
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to install Node.js dependencies" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Node.js dependencies installed" -ForegroundColor Green
Set-Location ".."

Write-Host ""
Write-Host "Starting servers..." -ForegroundColor Yellow

# Create log directory
if (!(Test-Path "logs")) {
    New-Item -ItemType Directory -Path "logs" | Out-Null
}

# Start backend server in background
Write-Host "Starting FastAPI backend server on http://localhost:8000..." -ForegroundColor Cyan
$backendJob = Start-Job -ScriptBlock {
    Set-Location $args[0]
    python backend_server.py
} -ArgumentList (Get-Location).Path

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start frontend server in background
Write-Host "Starting React frontend server on http://localhost:5173..." -ForegroundColor Cyan
$frontendJob = Start-Job -ScriptBlock {
    Set-Location "$($args[0])\voice-magic-present-main"
    npm run dev
} -ArgumentList (Get-Location).Path

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "   Servers Starting Successfully!   " -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "Backend API:  http://localhost:8000" -ForegroundColor Cyan
Write-Host "Frontend App: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press CTRL+C to stop both servers" -ForegroundColor Yellow
Write-Host ""

# Monitor jobs and show their output
try {
    while ($true) {
        # Check if jobs are still running
        if ($backendJob.State -eq "Completed" -or $backendJob.State -eq "Failed") {
            Write-Host "Backend server stopped unexpectedly" -ForegroundColor Red
            Receive-Job $backendJob
            break
        }
        
        if ($frontendJob.State -eq "Completed" -or $frontendJob.State -eq "Failed") {
            Write-Host "Frontend server stopped unexpectedly" -ForegroundColor Red
            Receive-Job $frontendJob
            break
        }
        
        Start-Sleep -Seconds 2
    }
} catch {
    Write-Host "Stopping servers..." -ForegroundColor Yellow
    Stop-Job $backendJob -Force
    Stop-Job $frontendJob -Force
    Remove-Job $backendJob -Force
    Remove-Job $frontendJob -Force
    Write-Host "Servers stopped." -ForegroundColor Green
}