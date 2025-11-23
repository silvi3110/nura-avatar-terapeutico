@echo off
echo ============================================
echo  Avatar Terapeutico NURA - Iniciando
echo ============================================
echo.
echo Deteniendo procesos Node.js anteriores...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 1 /nobreak >nul
echo.
echo Iniciando servidor...
echo.
node src/server.js
pause
