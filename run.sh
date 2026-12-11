#!/bin/bash
# Cognitive Load Analysis Dashboard - Startup Script
# This script installs dependencies and runs the Streamlit application

echo "=================================="
echo "Cognitive Load Analysis Dashboard"
echo "=================================="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed."
    echo "Please install Python 3.8 or higher from https://www.python.org"
    exit 1
fi

echo "✓ Python found: $(python3 --version)"
echo ""

# Check if requirements.txt exists
if [ ! -f "requirements.txt" ]; then
    echo "❌ requirements.txt not found!"
    echo "Make sure you're in the project directory."
    exit 1
fi

echo "📦 Installing dependencies..."
echo "This may take a few minutes on first run..."
echo ""

# Install dependencies
python3 -m pip install -q --upgrade pip
python3 -m pip install -q -r requirements.txt

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "✅ Dependencies installed successfully!"
echo ""

# Check if app.py exists
if [ ! -f "app.py" ]; then
    echo "❌ app.py not found!"
    echo "Make sure you're in the project directory."
    exit 1
fi

echo "🚀 Starting Cognitive Load Analysis Dashboard..."
echo ""
echo "The app will open in your browser at: http://localhost:8501"
echo "If it doesn't open automatically, navigate there manually."
echo ""
echo "To stop the server, press Ctrl+C"
echo ""

# Run Streamlit
streamlit run app.py
