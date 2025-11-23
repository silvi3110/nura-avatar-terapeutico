# Script de inicio para el Avatar Terapéutico NURA
Write-Host "============================================" -ForegroundColor Cyan
Write-Host " Avatar Terapéutico NURA - Iniciando" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Detener procesos Node.js anteriores
Write-Host "Deteniendo procesos Node.js anteriores..." -ForegroundColor Yellow
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 1

Write-Host ""
Write-Host "Iniciando servidor en http://localhost:3000 ..." -ForegroundColor Green
Write-Host ""
Write-Host "Presiona Ctrl+C para detener el servidor" -ForegroundColor Yellow
Write-Host ""

# Ejecutar servidor
node src/server.js
