# PPT Voice Assistant - Integrated Frontend & Backend

A comprehensive voice-controlled PowerPoint presentation assistant with a modern React frontend and Python backend integration.

## 🌟 Features

### Voice Commands
- **Navigation**: "Next slide", "Previous slide", "Go to slide [number]"
- **Presentation Control**: "Start slideshow", "End presentation"  
- **Content Reading**: "Read slide", "Read title"
- **Highlighting**: "Highlight title", "Highlight word [word]", "Highlight line [number]"
- **System Control**: "Exit" to stop the voice assistant

### Web Interface
- Modern React frontend with real-time chat interface
- File upload with drag-and-drop support
- Real-time WebSocket communication with backend
- Visual feedback for all voice commands and actions
- Connection status monitoring

### Backend Integration
- FastAPI-powered REST API
- WebSocket support for real-time communication
- File upload handling with unique file management
- Voice recognition with noise cancellation
- PowerPoint automation through COM interface

## 🏗️ Project Structure

```
tejas 3.0/
├── backend_server.py          # FastAPI backend server
├── requirements.txt           # Python dependencies
├── start.ps1                 # PowerShell startup script
├── start.bat                 # Windows batch launcher
├── uploads/                  # Directory for uploaded files
├── voice-magic-present-main/ # React frontend
│   ├── src/
│   │   ├── pages/
│   │   │   └── UploadDashboard.tsx  # Main dashboard
│   │   └── ...
│   ├── package.json
│   └── ...
└── Python modules/           # Your existing voice assistant modules
    ├── Main.py
    ├── PPT_Controls.py
    ├── PPTReaderSimplified.py
    ├── PPT_Highlighters.py
    ├── Accessing_Project.py
    ├── Command_Manager.py
    └── Noise_Cancellation.py
```

## 🚀 Quick Start

### Prerequisites
- **Python 3.8+** with pip
- **Node.js 16+** with npm
- **Microsoft PowerPoint** installed
- **Microphone** for voice commands

### 1. Clone/Download
Ensure you have all the files in the `tejas 3.0` directory.

### 2. Easy Launch (Recommended)
Double-click `start.bat` or run:
```batch
start.bat
```

### 3. Manual Launch
If you prefer to start services manually:

#### Backend:
```bash
cd "tejas 3.0"
pip install -r requirements.txt
python backend_server.py
```

#### Frontend:
```bash
cd "tejas 3.0/voice-magic-present-main"
npm install
npm run dev
```

## 🎯 How to Use

### 1. **Start the Application**
- Run `start.bat` to launch both frontend and backend
- Wait for both servers to start (usually takes 10-15 seconds)
- Open your browser to `http://localhost:5173`

### 2. **Upload a PowerPoint File**
- Click "Choose File" and select a `.ppt` or `.pptx` file
- Click "Upload Now" to upload to the backend
- The file will appear in the "Your Files" section

### 3. **Start Voice Assistant**
- Click the green "Start" button next to your uploaded file
- The system will open PowerPoint and load your presentation
- You'll see confirmation messages in the chat area

### 4. **Use Voice Commands**
- Speak clearly into your microphone
- Try commands like:
  - "Next slide" - Move to the next slide
  - "Go to slide 5" - Jump to slide number 5
  - "Start slideshow" - Begin presentation mode
  - "Read slide" - Have the content read aloud
  - "Highlight title" - Highlight the slide title
  - "Exit" - Stop the voice assistant

### 5. **Text Commands**
- You can also type commands in the chat box
- Press Enter or click "Send" to execute
- Useful when voice recognition isn't working optimally

## 🔧 API Endpoints

The backend provides the following REST API endpoints:

- `POST /upload` - Upload PowerPoint files
- `POST /start-assistant` - Start voice assistant with a specific file
- `POST /stop-assistant` - Stop the voice assistant
- `GET /status` - Get current assistant status
- `POST /command` - Send text commands programmatically
- `WebSocket /ws` - Real-time communication channel

## 🛠️ Troubleshooting

### Common Issues

**1. "Python not found" error**
- Install Python from https://python.org
- Ensure Python is added to your PATH environment variable

**2. "Node.js not found" error**
- Install Node.js from https://nodejs.org
- Restart your terminal after installation

**3. Voice recognition not working**
- Check your microphone permissions
- Ensure your microphone is set as the default recording device
- Try speaking more clearly and closer to the microphone

**4. PowerPoint not opening**
- Ensure Microsoft PowerPoint is installed
- Check that your PowerPoint file isn't corrupted
- Try with a different .pptx file

**5. Backend connection failed**
- Make sure port 8000 isn't being used by another application
- Check Windows Firewall settings
- Try restarting the application

**6. Frontend not loading**
- Check that port 5173 is available
- Clear your browser cache
- Try a different browser

### Debug Steps

1. **Check Server Logs**
   - Backend logs appear in the PowerShell window
   - Frontend logs appear in browser developer tools (F12)

2. **Verify File Uploads**
   - Check if files appear in the `uploads/` directory
   - Ensure file permissions are correct

3. **Test Individual Components**
   - Try running `python backend_server.py` alone
   - Try running `npm run dev` in the frontend directory alone

## 🔒 Security Notes

- The application runs locally on your machine
- Uploaded files are stored in the local `uploads/` directory
- No data is sent to external servers
- Voice recognition uses Google's Speech API (requires internet)

## 🚀 Advanced Usage

### Custom Commands
You can add custom voice commands by modifying:
- `Command_Manager.py` - Add new command patterns
- `backend_server.py` - Add new command handlers in `_execute_command()`

### Configuration
- Backend port: Modify `uvicorn.run()` in `backend_server.py`
- Frontend port: Modify `vite.config.ts` in the frontend directory
- WebSocket URL: Update `WS_URL` in `UploadDashboard.tsx`

## 📝 Development

### Adding New Features
1. **Backend**: Add new endpoints in `backend_server.py`
2. **Frontend**: Modify `UploadDashboard.tsx` or create new components
3. **Voice Commands**: Update `Command_Manager.py` and command handlers

### Building for Production
```bash
cd voice-magic-present-main
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for educational and personal use. Please respect Microsoft PowerPoint's licensing terms.

---

## 🆘 Need Help?

If you encounter issues:

1. Check this README thoroughly
2. Look at the troubleshooting section
3. Check the console/terminal for error messages
4. Ensure all prerequisites are installed correctly

**Happy Presenting! 🎤✨**