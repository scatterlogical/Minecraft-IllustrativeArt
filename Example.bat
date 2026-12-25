@echo off
cd /d "%~dp0"
call npm install && call npm run example
if errorlevel 1 pause
