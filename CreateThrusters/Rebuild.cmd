@echo off
setlocal
pushd "%~dp0" || exit /b 1
if /i "%~1"=="--regenerate" goto generate
if exist "catalog.json" goto render
if exist "svg" (
  echo Missing catalog. Back up SVG edits before running Rebuild.cmd --regenerate.
  goto failed
)
:generate
node build.cjs || goto failed
:render
if exist "%ProgramFiles%\Inkscape\bin\inkscape.exe" set "PATH=%ProgramFiles%\Inkscape\bin;%PATH%"
node render.cjs || goto failed
node gallery.cjs || goto failed
where py.exe >nul 2>&1
if errorlevel 1 goto python
py -3 package.py || goto failed
goto done
:python
python package.py || goto failed
:done
echo Verified packs are in the dist folder.
popd
exit /b 0
:failed
popd
echo Build failed.
pause
exit /b 1
