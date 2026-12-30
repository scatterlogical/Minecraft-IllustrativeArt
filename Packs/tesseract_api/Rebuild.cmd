@echo off
call "%~dp0..\..\Workshop\Run.cmd" tesseract_api
exit /b %errorlevel%
