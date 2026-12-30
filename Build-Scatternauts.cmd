@echo off
setlocal
pushd "%~dp0" || exit /b 1
if /i "%~1"=="--rebuild" goto rebuild
if not "%~1"=="" goto usage
if not exist "out\all\Illustrated-All-64x.zip" goto rebuild
if not exist "out\all\Illustrated-All-128x.zip" goto rebuild
echo Reusing out\all. Use --rebuild after changing the artwork.
goto package
:rebuild
call "%~dp0Build-All.cmd"
if errorlevel 1 goto failed
:package
where py.exe >nul 2>&1
if errorlevel 1 goto python
py -3 -B Workshop\qa\scatternauts.py
goto result
:python
python -B Workshop\qa\scatternauts.py
:result
if errorlevel 1 goto failed
echo Ready in out\scatternauts. Enable one ZIP per client. Full uses 128x and Lite uses 64x.
popd
exit /b 0
:usage
echo Usage: Build-Scatternauts.cmd [--rebuild]
:failed
popd
exit /b 1
