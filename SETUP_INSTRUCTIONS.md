# PPT Voice Assistant Setup Instructions

## Overview
This PowerPoint Voice Assistant consists of two main components:
1. **Backend**: Python-based voice recognition and PowerPoint control server
2. **Frontend**: React-based web interface for file upload and chat interaction

## Prerequisites

### System Requirements
- Windows 10/11 (required for PowerPoint COM automation)
- Microsoft PowerPoint installed
- Node.js (version 16 or higher)
- Python 3.8 or higher
- Microphone for voice commands

### Python Dependencies
Navigate to the `tejas 3.0` directory and install Python requirements:

```bash
cd "C:\Users\pk913\OneDrive\Desktop\ppt voice assist\tejas 3.0"
pip install -r requirements.txt
```

### Frontend Dependencies
Navigate to the frontend directory and install Node.js dependencies:

```bash
cd "C:\Users\pk913\OneDrive\Desktop\ppt voice assist\tejas 3.0\voice-magic-present-main"
npm install
```

## Starting the Application

### Step 1: Start the Python Backend Server
1. Open a Command Prompt or PowerShell window
2. Navigate to the backend directory:
   ```bash
   cd "C:\Users\pk913\OneDrive\Desktop\ppt voice assist\tejas 3.0"
   ```
3. Start the backend server:
   ```bash
   python backend_server.py
   ```
4. You should see:
   ```
   Starting PPT Voice Assistant Backend Server...
   Backend API will be available at: http://localhost:8001
   Press CTRL+C to stop the server
   ```

### Step 2: Start the React Frontend
1. Open a NEW Command Prompt or PowerShell window
2. Navigate to the frontend directory:
   ```bash
   cd "C:\Users\pk913\OneDrive\Desktop\ppt voice assist\tejas 3.0\voice-magic-present-main"
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
4. You should see output similar to:
   ```
   Local:   http://localhost:5173/
   Network: use --host to expose
   ```

### Step 3: Access the Application
1. Open your web browser
2. Go to: `http://localhost:5173/`
3. You should see the PresentAI Pro landing page

## How to Use the Voice Assistant

### Step 1: Upload Your PowerPoint File
1. Click on "Get Started" or navigate to the Dashboard
2. In the "Upload Your Presentation" section, click "Choose File"
3. Select your `.ppt` or `.pptx` file
4. Click "Upload Now"
5. Your file will appear in the "Your Files" section

### Step 2: Start the Voice Assistant
1. Click the green "Start" button next to your uploaded file
2. The system will open your PowerPoint file
3. You'll see "Voice assistant is running!" notification
4. The chat area will show connection status

### Step 3: Use Voice Commands
You can now use voice commands or type in the chat box:

#### Navigation Commands:
- "next slide" / "move forward"
- "previous slide" / "go back" 
- "go to slide 5" / "jump to slide 3"
- "start slideshow" / "begin presentation"
- "exit slideshow" / "end presentation"

#### Reading Commands:
- "read title" / "what's the title"
- "read slide" / "tell me the slide content"

#### Highlighting Commands:
- "highlight title"
- "highlight word budget" (replace 'budget' with any word)
- "highlight line 2" (replace '2' with line number)

#### Mode Commands:
- "active mode" / "voice on" (enables voice feedback)
- "silent mode" / "voice off" (text-only mode)

## Troubleshooting

### Backend Issues
- **"ModuleNotFoundError"**: Install missing Python packages with `pip install [package-name]`
- **"Port already in use"**: Close other applications using port 8001 or change the port in `backend_server.py`
- **PowerPoint errors**: Ensure PowerPoint is installed and you have permission to control it

### Frontend Issues
- **"npm: command not found"**: Install Node.js from https://nodejs.org/
- **Port 5173 in use**: The frontend will automatically use the next available port
- **Connection failed**: Ensure the backend server is running on port 8001

### Voice Recognition Issues
- **Microphone not working**: Check Windows microphone permissions
- **Commands not recognized**: Speak clearly and ensure you're using the correct command phrases
- **Background noise**: Use the application in a quiet environment

## Enhanced Features

### All Supported Voice Commands
The system now supports many variations of each command:

**Navigation:**
- Next: "next slide", "move forward", "go forward", "forward slide"
- Previous: "previous slide", "move back", "go back", "back slide"
- Go to slide: "go to slide", "jump to slide", "navigate to slide"

**Presentation Control:**
- Start: "start presentation", "start slideshow", "begin slideshow", "run presentation"
- Stop: "end presentation", "stop presentation", "exit slideshow", "stop slideshow", "close slideshow"

**Reading:**
- Title: "read title", "read heading", "what's the title", "tell me the title"
- Content: "read slide", "speak slide", "narrate slide", "tell me the slide", "what's on the slide"

**Highlighting:**
- Title: "highlight title", "mark title", "emphasize title", "highlight heading"
- Word: "highlight word", "mark word", "select word", "emphasize word"
- Line: "highlight line", "mark line", "select line"

**Modes:**
- Active: "active mode", "voice mode", "speaking mode", "sound on", "voice on"
- Silent: "silent mode", "quiet mode", "mute mode", "sound off", "voice off"

## File Structure
```
ppt voice assist/
├── tejas 3.0/                          # Python backend
│   ├── Main.py                         # Original standalone voice assistant
│   ├── backend_server.py              # FastAPI web server
│   ├── PPT_Controls.py                # PowerPoint COM controls
│   ├── PPT_Highlighters.py           # Text highlighting functions
│   ├── PPTReaderSimplified.py        # Slide reading functions
│   ├── Command_Manager.py             # Voice command management
│   ├── Command_Categories.py          # Command variations
│   ├── Accessing_Project.py           # Text-to-speech engine
│   ├── Noise_Cancellation.py         # Audio noise reduction
│   ├── requirements.txt               # Python dependencies
│   └── voice-magic-present-main/      # React frontend
│       ├── src/                       # React source code
│       ├── package.json               # Node.js dependencies
│       └── ...
└── SETUP_INSTRUCTIONS.md             # This file
```

## Support
If you encounter issues:
1. Check the console/terminal output for error messages
2. Ensure all dependencies are installed correctly
3. Verify that PowerPoint is installed and accessible
4. Make sure both backend and frontend servers are running
5. Check that your microphone has proper permissions in Windows

## Advanced Usage
- The backend server provides a REST API at `http://localhost:8001/docs` (FastAPI Swagger UI)
- WebSocket connection provides real-time communication between frontend and backend
- All voice commands are also available as text commands through the web interface
- The system supports both voice recognition and manual text input for maximum accessibility