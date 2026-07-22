# Installation Guide - FaceGuard AI Backend

This guide will help you install the backend dependencies without errors.

## Prerequisites

- **Python 3.10 or higher** (Python 3.11 or 3.12 recommended)
- **pip** (Python package manager)
- **MongoDB** (local installation or Docker)

## Step-by-Step Installation

### 1. Create Virtual Environment (Recommended)

**Why?** Virtual environments prevent package conflicts with other Python projects.

```bash
# Create virtual environment
python -m venv venv

# Activate it
# On Windows:
venv\Scripts\activate

# On Linux/Mac:
source venv/bin/activate
```

You should see `(venv)` in your terminal prompt.

### 2. Upgrade pip

```bash
pip install --upgrade pip setuptools wheel
```

### 3. Install Dependencies

#### Option A: Full Installation (Recommended)
```bash
pip install -r requirements.txt
```

#### Option B: Minimal Installation (If you get errors)
If you encounter issues with OpenCV or MediaPipe:
```bash
pip install -r requirements-minimal.txt
```
**Note:** Face recognition features will be disabled with minimal installation.

### 4. Install Optional Dependencies (Optional)
For advanced AI features:
```bash
pip install -r requirements-optional.txt
```

## Common Installation Issues & Solutions

### Issue 1: "Microsoft Visual C++ 14.0 is required" (Windows)

**Solution:**
1. Download and install [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
2. Or install [Visual Studio Community](https://visualstudio.microsoft.com/) with C++ development tools
3. Restart your computer
4. Try installation again

### Issue 2: OpenCV Installation Fails

**Solution:**
- **Windows:** Use pre-built wheel: `pip install opencv-python==4.10.0.84`
- **Linux:** Install system dependencies first:
  ```bash
  sudo apt-get update
  sudo apt-get install libgl1-mesa-glx libglib2.0-0
  ```
- **Mac:** Usually works without issues

### Issue 3: MediaPipe Installation Fails

**Solution:**
- MediaPipe requires specific Python versions (3.8-3.11)
- If you have Python 3.12+, use minimal requirements or skip MediaPipe
- The system will work without MediaPipe (uses OpenCV fallback)

### Issue 4: NumPy Version Conflicts

**Solution:**
```bash
pip uninstall numpy
pip install numpy==1.26.4
```

### Issue 5: Pydantic/Beanie Compatibility Issues

**Solution:**
The requirements.txt uses tested compatible versions. If issues persist:
```bash
pip uninstall pydantic pydantic-settings beanie
pip install pydantic==2.9.0 pydantic-settings==2.5.0 beanie==1.24.0
```

### Issue 6: MongoDB Connection Errors

**Solution:**
- Ensure MongoDB is running: `mongod` or `brew services start mongodb-community` (Mac)
- Check connection string in `.env` file
- Default: `mongodb://localhost:27017`

## Verification

After installation, verify everything works:

```bash
# Check Python version
python --version  # Should be 3.10+

# Check if packages are installed
python -c "import fastapi; import beanie; import cv2; print('All packages installed!')"
```

## Quick Test

```bash
# Start the server
uvicorn app.main:app --reload

# If no errors, installation was successful!
# Access API docs at: http://localhost:8000/docs
```

## System-Specific Notes

### Windows
- May need Visual C++ Build Tools for some packages
- Use PowerShell or Command Prompt (not Git Bash for virtual environment)

### Linux (Ubuntu/Debian)
```bash
# Install system dependencies
sudo apt-get update
sudo apt-get install python3-pip python3-venv libgl1-mesa-glx libglib2.0-0
```

### Mac
```bash
# Install via Homebrew (if needed)
brew install python3
```

## Still Having Issues?

1. **Check Python version:** Must be 3.10 or higher
2. **Use virtual environment:** Prevents conflicts
3. **Try minimal requirements:** `pip install -r requirements-minimal.txt`
4. **Check error messages:** They usually indicate missing system dependencies
5. **Install packages one by one:** Identify which package is causing issues

## Package Versions

All versions in `requirements.txt` are tested and compatible:
- FastAPI 0.115.0 with Pydantic 2.9.0
- Beanie 1.24.0 with Pydantic 2.9.0
- NumPy 1.26.4 with OpenCV 4.10.0.84
- MediaPipe 0.10.11 (compatible with Python 3.8-3.11)

These versions work together without conflicts.

