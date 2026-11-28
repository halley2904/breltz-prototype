@echo off
setlocal
cd /d "%~dp0"
start "Breltz Return Intelligence server" cmd /k "cd /d ""%~dp0"" && python -m http.server 8001 --bind 127.0.0.1"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8001"
endlocal
