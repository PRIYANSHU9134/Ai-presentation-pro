import asyncio
import os
import shutil
import threading
import time
from pathlib import Path
from typing import Optional, Dict, Any
import uuid
import json

from fastapi import FastAPI, File, UploadFile, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import uvicorn

# Import your existing modules
try:
    from Main import *
except ImportError as e:
    print(f"Warning: Could not import Main.py: {e}")
    
from PPT_Controls import PPTControl
from PPTReaderSimplified import PPTReaderSimplified
from PPT_Highlighters import PPTHighlighter
from Accessing_Project import Engine
from Command_Manager import match_command

app = FastAPI(title="PPT Voice Assistant API", version="1.0.0")

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://localhost:8080"],  # Add your frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables to manage voice assistant state
voice_assistant_thread: Optional[threading.Thread] = None
voice_assistant_running = False
current_ppt_file: Optional[str] = None
ppt_control: Optional[PPTControl] = None
ppt_highlighter: Optional[PPTHighlighter] = None
ppt_reader: Optional[PPTReaderSimplified] = None
engine: Optional[Engine] = None
websocket_connections: Dict[str, WebSocket] = {}

# Create uploads directory
UPLOADS_DIR = Path("uploads")
UPLOADS_DIR.mkdir(exist_ok=True)

class VoiceAssistantManager:
    def __init__(self):
        self.is_running = False
        self.ppt_control = None
        self.ppt_highlighter = None
        self.ppt_reader = None
        self.engine = None
        self.current_file = None
        self.voice_mode = 1  # 1 = Active mode, 0 = Silent mode
        self._first_listen = False  # Flag for first microphone adjustment
        
    def _voice_output(self, message: str):
        """Output voice message based on current mode"""
        try:
            if self.voice_mode == 1 and self.engine:  # Active mode
                self.engine.output(message, self.voice_mode)
            # In silent mode (0), no voice output - only text/web interface
        except Exception as e:
            print(f"Voice output error: {e}")
        
    async def broadcast_message(self, message: str, message_type: str = "info"):
        """Broadcast message to all connected WebSocket clients"""
        if websocket_connections:
            disconnected = []
            for client_id, websocket in websocket_connections.items():
                try:
                    await websocket.send_text(json.dumps({
                        "type": message_type,
                        "message": message,
                        "timestamp": time.time()
                    }))
                except:
                    disconnected.append(client_id)
            
            # Remove disconnected clients
            for client_id in disconnected:
                websocket_connections.pop(client_id, None)
    
    def initialize_components(self, file_path: str):
        """Initialize all voice assistant components"""
        try:
            self.ppt_control = PPTControl()
            self.ppt_highlighter = PPTHighlighter(self.ppt_control)
            self.ppt_reader = PPTReaderSimplified(self.ppt_control)
            self.engine = Engine()
            self.current_file = file_path
            return True
        except Exception as e:
            print(f"Error initializing components: {e}")
            return False
    
    async def start_voice_assistant(self, file_path: str):
        """Start the voice assistant with the specified PowerPoint file"""
        if self.is_running:
            await self.broadcast_message("Voice assistant is already running", "warning")
            return False
        
        if not self.initialize_components(file_path):
            await self.broadcast_message("Failed to initialize voice assistant components", "error")
            return False
        
        try:
            # Open the PowerPoint file
            await self.broadcast_message(f"Opening PowerPoint presentation: {os.path.basename(file_path)}", "info")
            self.ppt_control.open_ppt(file_path)
            
            self.is_running = True
            await self.broadcast_message("Voice assistant started successfully! You can now use voice commands.", "success")
            
            # Start the voice recognition loop in a separate thread
            self.voice_thread = threading.Thread(target=self._voice_recognition_loop, daemon=True)
            self.voice_thread.start()
            
            return True
            
        except Exception as e:
            await self.broadcast_message(f"Error starting voice assistant: {str(e)}", "error")
            return False
    
    def _voice_recognition_loop(self):
        """Main voice recognition loop with continuous listening"""
        import speech_recognition as sr
        from Noise_Cancellation import reduce_noise
        
        recognizer = sr.Recognizer()
        recognizer.energy_threshold = 300  # Adjust microphone sensitivity
        recognizer.dynamic_energy_threshold = True
        recognizer.pause_threshold = 0.8  # Seconds of silence before considering phrase complete
        
        # Announce that voice assistant is ready
        asyncio.run(self.broadcast_message("🎤 Voice assistant is now listening for commands...", "info"))
        self._voice_output("Voice assistant is ready. You can now speak your commands.")
        
        while self.is_running:
            try:
                with sr.Microphone() as source:
                    # Adjust for ambient noise
                    if hasattr(self, '_first_listen') and not self._first_listen:
                        recognizer.adjust_for_ambient_noise(source, duration=0.2)
                        self._first_listen = True
                    
                    # Show listening status
                    print("🎤 Listening for voice commands...")
                    asyncio.run(self.broadcast_message("🎤 Listening...", "info"))
                    
                    # Listen for audio with a reasonable timeout
                    audio = recognizer.listen(source, timeout=None, phrase_time_limit=5)
                    
                    try:
                        # Show processing status
                        asyncio.run(self.broadcast_message("🔄 Processing voice command...", "info"))
                        
                        # Reduce noise and recognize the command
                        cleaned_audio = reduce_noise(audio.get_wav_data())
                        command = recognizer.recognize_google(
                            sr.AudioData(cleaned_audio, source.SAMPLE_RATE, source.SAMPLE_WIDTH)
                        ).lower()
                        
                        print(f"🗣️ Voice command detected: {command}")
                        
                        # Process the command
                        asyncio.run(self.process_voice_command(command))
                        
                    except sr.UnknownValueError:
                        # No speech detected - continue listening silently
                        continue
                    except sr.RequestError as e:
                        print(f"❌ Speech recognition service error: {e}")
                        asyncio.run(self.broadcast_message(f"Speech recognition error: {e}", "error"))
                        time.sleep(2)  # Wait before retrying
                        continue
                        
            except Exception as e:
                if self.is_running:  # Only log if we're supposed to be running
                    print(f"❌ Voice recognition loop error: {e}")
                    asyncio.run(self.broadcast_message(f"Voice recognition error: {e}", "error"))
                time.sleep(1)  # Wait before retrying
        
        # Assistant stopped
        print("🔇 Voice assistant stopped listening.")
        asyncio.run(self.broadcast_message("🔇 Voice assistant stopped listening.", "info"))
    
    async def process_voice_command(self, command: str):
        """Process a voice command"""
        await self.broadcast_message(f"Command received: {command}", "command")
        
        try:
            # Exit command
            if "exit" in command:
                await self.broadcast_message("Exiting the voice assistant. Goodbye!", "info")
                await self.stop_voice_assistant()
                return
            
            # Command management commands
            if "add command" in command:
                parts = command.split("add command ")
                if len(parts) > 1:
                    command_to_add = parts[1]
                    from Command_Manager import add_command, match_command
                    category = match_command(command_to_add)
                    if category:
                        add_command(command_to_add, category)
                        await self.broadcast_message(f"Added command '{command_to_add}' to category '{category}'", "success")
                    else:
                        await self.broadcast_message(f"Command '{command_to_add}' not recognized.", "warning")
                return
            
            elif "delete command" in command:
                parts = command.split("delete command ")
                if len(parts) > 1:
                    command_to_delete = parts[1]
                    from Command_Manager import delete_command, match_command
                    category = match_command(command_to_delete)
                    if category:
                        delete_command(command_to_delete, category)
                        await self.broadcast_message(f"Deleted command '{command_to_delete}' from category '{category}'", "success")
                    else:
                        await self.broadcast_message(f"Command '{command_to_delete}' not recognized.", "warning")
                return
            
            elif "clear all commands" in command:
                from Command_Manager import clear_all_commands
                clear_all_commands()
                await self.broadcast_message("All custom commands cleared", "success")
                return
            
            # Match command to action
            command_action = None
            if "read title" in command:
                command_action = "read_title"
            elif "read slide" in command:
                command_action = "read_slide"
            else:
                from Command_Manager import match_command
                command_action = match_command(command)
            
            if command_action:
                await self._execute_command(command_action, command)
            else:
                await self.broadcast_message(f"Command '{command}' not recognized", "warning")
                
        except Exception as e:
            await self.broadcast_message(f"Error processing command: {str(e)}", "error")
    
    async def _execute_command(self, action: str, original_command: str):
        """Execute a specific command action"""
        try:
            if action == "next_slide":
                message = "Moving to next slide"
                await self.broadcast_message(message, "action")
                self._voice_output(message)
                try:
                    self.ppt_control.next_slide()
                except Exception as e:
                    error_msg = "Cannot move to next slide. Make sure presentation is running."
                    await self.broadcast_message(error_msg, "error")
                    self._voice_output(error_msg)
                
            elif action == "previous_slide":
                message = "Moving to previous slide"
                await self.broadcast_message(message, "action")
                self._voice_output(message)
                try:
                    self.ppt_control.previous_slide()
                except Exception as e:
                    error_msg = "Cannot move to previous slide. Make sure presentation is running."
                    await self.broadcast_message(error_msg, "error")
                    self._voice_output(error_msg)
                
            elif action == "start_presentation":
                message = "Starting slideshow"
                await self.broadcast_message(message, "action")
                self._voice_output(message)
                try:
                    self.ppt_control.start_presentation()
                    success_msg = "Slideshow started successfully"
                    await self.broadcast_message(success_msg, "success")
                    self._voice_output(success_msg)
                except Exception as e:
                    error_msg = f"Error starting slideshow: {str(e)}"
                    await self.broadcast_message(error_msg, "error")
                    self._voice_output("Could not start slideshow")
                
            elif action == "end_presentation":
                message = "Ending presentation"
                await self.broadcast_message(message, "action")
                self._voice_output(message)
                try:
                    self.ppt_control.close_presentation()
                    success_msg = "Presentation ended successfully"
                    await self.broadcast_message(success_msg, "success")
                    self._voice_output(success_msg)
                except Exception as e:
                    info_msg = "Presentation ended or already closed."
                    await self.broadcast_message(info_msg, "info")
                    self._voice_output(info_msg)
                
            elif action == "go_to_slide":
                try:
                    slide_number = int(original_command.split()[-1])
                    message = f"Going to slide {slide_number}"
                    await self.broadcast_message(message, "action")
                    self._voice_output(message)
                    self.ppt_control.go_to_slide(slide_number)
                    success_msg = f"Now on slide {slide_number}"
                    await self.broadcast_message(success_msg, "success")
                    self._voice_output(success_msg)
                except ValueError:
                    error_msg = "Invalid slide number. Please provide a valid number."
                    await self.broadcast_message(error_msg, "error")
                    self._voice_output(error_msg)
                except Exception as e:
                    error_msg = "Cannot navigate to slide. Make sure presentation is running."
                    await self.broadcast_message(error_msg, "error")
                    self._voice_output(error_msg)
                    
            elif "highlight title" in original_command:
                message = "Highlighting title"
                await self.broadcast_message(message, "action")
                self._voice_output(message)
                try:
                    self.ppt_highlighter.highlight_title()
                    success_msg = "Title highlighted successfully"
                    await self.broadcast_message(success_msg, "success")
                    self._voice_output(success_msg)
                except Exception as e:
                    error_msg = f"Error highlighting title: {str(e)}"
                    await self.broadcast_message(error_msg, "error")
                    self._voice_output("Could not highlight title")
                
            elif "highlight line" in original_command:
                parts = original_command.split("highlight line ")
                if len(parts) > 1:
                    try:
                        line_number = int(parts[1])
                        message = f"Highlighting line {line_number}"
                        await self.broadcast_message(message, "action")
                        self._voice_output(message)
                        self.ppt_highlighter.highlight_lines(line_number)
                        success_msg = f"Line {line_number} highlighted successfully"
                        await self.broadcast_message(success_msg, "success")
                        self._voice_output(success_msg)
                    except ValueError:
                        error_msg = "Invalid line number. Please provide a valid number."
                        await self.broadcast_message(error_msg, "error")
                        self._voice_output(error_msg)
                    except Exception as e:
                        error_msg = f"Error highlighting line: {str(e)}"
                        await self.broadcast_message(error_msg, "error")
                        self._voice_output(f"Could not highlight line {parts[1]}")
                else:
                    error_msg = "Please specify a line number to highlight"
                    await self.broadcast_message(error_msg, "warning")
                    self._voice_output(error_msg)
                        
            elif "highlight word" in original_command:
                parts = original_command.split("highlight word ")
                if len(parts) > 1:
                    word = parts[1].strip()
                    message = f"Highlighting word '{word}'"
                    await self.broadcast_message(message, "action")
                    self._voice_output(message)
                    try:
                        self.ppt_highlighter.highlight_word(word)
                        success_msg = f"Word '{word}' highlighted successfully"
                        await self.broadcast_message(success_msg, "success")
                        self._voice_output(success_msg)
                    except Exception as e:
                        error_msg = f"Error highlighting word: {str(e)}"
                        await self.broadcast_message(error_msg, "error")
                        self._voice_output(f"Could not highlight word {word}")
                else:
                    error_msg = "Please specify a word to highlight"
                    await self.broadcast_message(error_msg, "warning")
                    self._voice_output(error_msg)
                    
            elif action == "read_title":
                try:
                    title = self.ppt_reader.read_slide_title()
                    if title and title != "No title found.":
                        message = f"Title: {title}"
                        await self.broadcast_message(message, "info")
                        self._voice_output(f"The slide title is: {title}")
                    else:
                        message = "No title found on current slide."
                        await self.broadcast_message(message, "warning")
                        self._voice_output(message)
                except Exception as e:
                    error_msg = "Cannot read title. Make sure presentation is running in slideshow mode."
                    await self.broadcast_message(error_msg, "error")
                    self._voice_output(error_msg)
                
            elif action == "read_slide":
                try:
                    content = self.ppt_reader.read_slide_content()
                    if isinstance(content, list) and content:
                        content_str = ' '.join(content)
                    elif isinstance(content, str) and content != "No additional content found on this slide.":
                        content_str = content
                    else:
                        content_str = "No content found on current slide."
                    
                    await self.broadcast_message(f"Slide content: {content_str}", "info")
                    self._voice_output(f"The slide content is: {content_str}")
                    
                except Exception as e:
                    error_msg = "Cannot read slide content. Make sure presentation is running in slideshow mode."
                    await self.broadcast_message(error_msg, "error")
                    self._voice_output(error_msg)
                
            elif action == "active_mode":
                self.voice_mode = 1
                message = "Switching to active mode. Voice feedback is now enabled."
                await self.broadcast_message(message, "success")
                self._voice_output(message)  # This will now work since we just enabled voice mode
                
            elif action == "silent_mode":
                message = "Switching to silent mode. Voice feedback is now disabled."
                self._voice_output(message)  # Say this before switching to silent mode
                self.voice_mode = 0
                await self.broadcast_message(message, "success")
                
            else:
                await self.broadcast_message(f"Action '{action}' not implemented yet", "warning")
                
        except Exception as e:
            await self.broadcast_message(f"Error executing command: {str(e)}", "error")
    
    async def stop_voice_assistant(self):
        """Stop the voice assistant"""
        self.is_running = False
        
        if self.ppt_control:
            try:
                self.ppt_control.close_ppt()
            except:
                pass
        
        await self.broadcast_message("Voice assistant stopped", "info")
        
        # Reset components
        self.ppt_control = None
        self.ppt_highlighter = None
        self.ppt_reader = None
        self.engine = None
        self.current_file = None

# Create global voice assistant manager
voice_manager = VoiceAssistantManager()

@app.get("/")
async def root():
    return {"message": "PPT Voice Assistant API is running"}

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    """Upload a PowerPoint file"""
    if not file.filename.endswith(('.ppt', '.pptx')):
        raise HTTPException(status_code=400, detail="Only .ppt and .pptx files are allowed")
    
    try:
        # Generate unique filename
        file_id = str(uuid.uuid4())
        file_extension = Path(file.filename).suffix
        unique_filename = f"{file_id}{file_extension}"
        file_path = UPLOADS_DIR / unique_filename
        
        # Save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        return {
            "message": "File uploaded successfully",
            "file_id": file_id,
            "filename": file.filename,
            "file_path": str(file_path)
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error uploading file: {str(e)}")

class StartAssistantRequest(BaseModel):
    file_path: str

@app.post("/start-assistant")
async def start_assistant(request: StartAssistantRequest):
    """Start the voice assistant with a specific PowerPoint file"""
    try:
        if not os.path.exists(request.file_path):
            raise HTTPException(status_code=404, detail="PowerPoint file not found")
        
        success = await voice_manager.start_voice_assistant(request.file_path)
        
        if success:
            return {"message": "Voice assistant started successfully", "status": "running"}
        else:
            raise HTTPException(status_code=500, detail="Failed to start voice assistant")
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error starting voice assistant: {str(e)}")

@app.post("/stop-assistant")
async def stop_assistant():
    """Stop the voice assistant"""
    try:
        await voice_manager.stop_voice_assistant()
        return {"message": "Voice assistant stopped successfully", "status": "stopped"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error stopping voice assistant: {str(e)}")

@app.get("/status")
async def get_status():
    """Get the current status of the voice assistant"""
    return {
        "running": voice_manager.is_running,
        "current_file": voice_manager.current_file,
        "connected_clients": len(websocket_connections)
    }

@app.post("/command")
async def send_command(command: str):
    """Send a text command to the voice assistant"""
    if not voice_manager.is_running:
        raise HTTPException(status_code=400, detail="Voice assistant is not running")
    
    try:
        await voice_manager.process_voice_command(command)
        return {"message": f"Command '{command}' processed successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing command: {str(e)}")

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket endpoint for real-time communication"""
    await websocket.accept()
    client_id = str(uuid.uuid4())
    websocket_connections[client_id] = websocket
    
    try:
        await websocket.send_text(json.dumps({
            "type": "connection",
            "message": "Connected to PPT Voice Assistant",
            "client_id": client_id
        }))
        
        while True:
            # Keep the connection alive and handle incoming messages
            message = await websocket.receive_text()
            data = json.loads(message)
            
            if data.get("type") == "command":
                command = data.get("message", "")
                if voice_manager.is_running:
                    await voice_manager.process_voice_command(command)
                else:
                    await websocket.send_text(json.dumps({
                        "type": "error",
                        "message": "Voice assistant is not running"
                    }))
                    
    except WebSocketDisconnect:
        websocket_connections.pop(client_id, None)
        print(f"Client {client_id} disconnected")
    except Exception as e:
        print(f"WebSocket error: {e}")
        websocket_connections.pop(client_id, None)

if __name__ == "__main__":
    print("Starting PPT Voice Assistant Backend Server...")
    print("Backend API will be available at: http://localhost:8001")
    print("Press CTRL+C to stop the server")
    uvicorn.run("backend_server:app", host="0.0.0.0", port=8001, reload=False)
