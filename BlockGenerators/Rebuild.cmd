@echo off
setlocal
pushd "%~dp0" || exit /b 1
node -e "require('sharp')" >nul 2>nul
if errorlevel 1 (
  call npm install
  if errorlevel 1 exit /b 1
)
call npm run build
set "result=%errorlevel%"
popd
exit /b %result%
