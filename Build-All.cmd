@echo off
setlocal
pushd "%~dp0" || exit /b 1
if exist "%ProgramFiles%\Inkscape\bin\inkscape.exe" set "PATH=%ProgramFiles%\Inkscape\bin;%PATH%"
where node.exe >nul 2>&1 || goto missing
where inkscape.exe >nul 2>&1 || goto missing
node -e "require('sharp')" >nul 2>&1
if errorlevel 1 call npm.cmd install --no-package-lock --no-audit --no-fund
if errorlevel 1 goto failed
where py.exe >nul 2>&1
if errorlevel 1 goto python
py -3 Workshop\build_all.py
goto result
:python
python Workshop\build_all.py
:result
if errorlevel 1 goto failed
echo Verified resource packs are in out\all
popd
exit /b 0
:missing
echo Install Node.js 22.12 or newer, Python 3.10 or newer and Inkscape 1.4.
:failed
popd
echo Build failed.
exit /b 1
