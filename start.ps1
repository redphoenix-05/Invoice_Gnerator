# Start Script for Billing & Invoice Generator
# This script starts the frontend server

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Starting Billing & Invoice Generator" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Get the script directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$frontendPath = Join-Path $scriptPath "algoOasis_Billing_app\frontend"

Write-Host "Starting Frontend Server..." -ForegroundColor Green
Write-Host ""

# Start Frontend in new terminal
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; Write-Host 'Frontend Server Starting...' -ForegroundColor Green; npm run dev"

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Server Starting! ✓" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Open your browser to: http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "To stop server: Press Ctrl+C in the terminal window" -ForegroundColor Yellow
Write-Host ""
