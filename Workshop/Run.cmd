@echo off
setlocal
if exist "%ProgramFiles%\Inkscape\bin\inkscape.exe" set "PATH=%ProgramFiles%\Inkscape\bin;%PATH%"
where py.exe >nul 2>&1
if errorlevel 1 goto python
py -3 "%~dp0produce.py" %*
exit /b %errorlevel%
:python
python "%~dp0produce.py" %*
exit /b %errorlevel%
