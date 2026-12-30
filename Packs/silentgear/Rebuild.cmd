@echo off
setlocal
pushd "%~dp0" || exit /b 1
node build.cjs || goto failed
node render.cjs --inkscape || goto failed
node gallery.cjs || goto failed
where py.exe >nul 2>&1
if errorlevel 1 goto python
py -3 package.py || goto failed
goto done
:python
python package.py || goto failed
:done
popd
exit /b 0
:failed
popd
echo Build failed.
pause
exit /b 1
