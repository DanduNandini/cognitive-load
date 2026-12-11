@echo off
REM Cognitive Load Analysis Dashboard - Startup Script for Windows
REM This script installs dependencies and runs the Streamlit application

echo ==================================
echo Cognitive Load Analysis Dashboard
echo ==================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo [X] Python is not installed.
    echo Please install Python 3.8 or higher from https://www.python.org
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('python --version') do set PYTHON_VERSION=%%i
echo [OK] %PYTHON_VERSION%
echo.

REM Check if requirements.txt exists
if not exist "requirements.txt" (
    echo [X] requirements.txt not found!
    echo Make sure you're in the project directory.
    pause
    exit /b 1
)

echo [*] Installing dependencies...
echo This may take a few minutes on first run...
echo.

REM Install dependencies
python -m pip install -q --upgrade pip
python -m pip install -q -r requirements.txt

if errorlevel 1 (
    echo [X] Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [OK] Dependencies installed successfully!
echo.

REM Check if app.py exists
if not exist "app.py" (
    echo [X] app.py not found!
    echo Make sure you're in the project directory.
    pause
    exit /b 1
)

echo [*] Starting Cognitive Load Analysis Dashboard...
echo.
echo The app will open in your browser at: http://localhost:8501
echo If it doesn't open automatically, navigate there manually.
echo.
echo To stop the server, press Ctrl+C
echo.

REM Run Streamlit
streamlit run app.py

pause
