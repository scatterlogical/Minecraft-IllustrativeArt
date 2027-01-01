@echo off
setlocal
pushd "%~dp0" || exit /b 1
where py >nul 2>nul
if errorlevel 1 (
  python Workshop\block_register.py %*
) else (
  py -3 Workshop\block_register.py %*
)
set "result=%errorlevel%"
popd
exit /b %result%
