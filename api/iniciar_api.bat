@echo off
echo Iniciando API Biblioteca...
"c:\Users\Lab\Documents\api_biblioteca\.venv\Scripts\python.exe" -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
pause
