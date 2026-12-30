@echo off
setlocal
if /i "%~1"=="--help" goto merge
if exist "%~dp0out\scatternauts\Scatternauts-Illustrated-64x.zip" goto merge
if exist "%~dp0out\scatternauts\Scatternauts-Illustrated-128x.zip" goto merge
call "%~dp0Build-Scatternauts.cmd"
if errorlevel 1 exit /b 1
:merge
where py.exe >nul 2>&1
if errorlevel 1 goto python
py -3 -B "%~dp0Workshop\qa\merge_scatternauts.py" %*
exit /b %errorlevel%
:python
python -B "%~dp0Workshop\qa\merge_scatternauts.py" %*
exit /b %errorlevel%
