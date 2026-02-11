@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ===== GitHub Upload =====
echo.

echo [1/6] Setting main branch...
git branch -M main
if errorlevel 1 (
  echo ERROR: git branch failed. Is Git installed?
  pause
  exit /b 1
)

echo [2/6] Setting remote...
git remote remove origin 2>nul
git remote add origin https://github.com/dochi1014/korean-medicine-chae.git

echo [3/6] Staging changes...
git add .

echo [4/6] Committing...
git status --short
git diff --staged --quiet 2>nul
if errorlevel 1 (
  git commit -m "Update chae clinic website"
) else (
  echo No changes to commit. Pushing existing commits...
)

echo [5/6] Pushing to GitHub...
git push -u origin main
if errorlevel 1 (
  echo.
  echo Push failed. Check: GitHub login, network, repository URL.
  pause
  exit /b 1
)

echo.
echo [6/6] Done.
echo Repository: https://github.com/dochi1014/korean-medicine-chae
pause
