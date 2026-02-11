@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist "node_modules" (
  echo Installing dependencies...
  call npm install --legacy-peer-deps
  if errorlevel 1 exit /b 1
)
echo Starting dev server...
call npm run dev
pause
