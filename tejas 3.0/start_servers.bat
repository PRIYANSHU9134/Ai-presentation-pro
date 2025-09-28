@echo off
echo Starting PPT Voice Assistant...
echo ================================

:: Start backend server in a new window
echo Starting Backend Server...
start "PPT Voice Assistant - Backend" cmd /k "cd /d \"%~dp0\" && python backend_server.py"

:: Wait a few seconds for backend to start
timeout /t 3 /nobreak > nul

:: Start frontend server in a new window
echo Starting Frontend Server...
start "PPT Voice Assistant - Frontend" cmd /k "cd /d \"%~dp0voice-magic-present-main\" && npm run dev"

echo.
echo ================================
echo Both servers are starting!
echo.
echo Backend: http://localhost:8001
echo Frontend: http://localhost:5173 (or next available port)
echo.
echo Two command windows will open:
echo 1. Backend Server (Python)
echo 2. Frontend Server (React)
echo.
echo Open your browser and go to the frontend URL shown in the React window.
echo To stop the servers, close both command windows or press Ctrl+C in each.
echo.
pause