@echo off
setlocal
pushd "%~dp0" || exit /b 1
node build.cjs || goto failed
node render.cjs --inkscape || goto failed
node gallery.cjs || goto failed
python package.py || goto failed
popd
exit /b 0
:failed
popd
echo Build failed.
pause
exit /b 1
