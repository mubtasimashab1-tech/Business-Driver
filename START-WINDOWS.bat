@echo off
title Business Driver
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Please install the LTS version from https://nodejs.org then run this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing everything for the first time. This takes a few minutes...
  call npm install
  if errorlevel 1 (
    echo Install failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)
echo Starting Business Driver. The browser will open in a few seconds...
start "" cmd /c "timeout /t 10 /nobreak >nul & start http://localhost:5173"
call npm run dev
pause
