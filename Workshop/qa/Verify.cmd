@echo off
setlocal
pushd "%~dp0..\.." || exit /b 1
if exist "%ProgramFiles%\Inkscape\bin\inkscape.exe" set "PATH=%ProgramFiles%\Inkscape\bin;%PATH%"
set "DEST=out\verification"
if not "%~1"=="" set "DEST=%~1"
where py.exe >nul 2>&1
if errorlevel 1 goto python
py -3 Workshop\qa\verify.py probe-client "%DEST%"
goto done
:python
python Workshop\qa\verify.py probe-client "%DEST%"
:done
set "RESULT=%ERRORLEVEL%"
popd
exit /b %RESULT%
