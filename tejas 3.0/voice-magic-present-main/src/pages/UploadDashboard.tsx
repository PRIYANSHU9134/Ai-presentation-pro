import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Upload, FileText, Play, MessageCircle, Square, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

// Backend API configuration
const API_BASE_URL = 'http://localhost:8001';
const WS_URL = 'ws://localhost:8001/ws';

interface ChatMessage {
  id: string;
  type: 'info' | 'error' | 'success' | 'warning' | 'command' | 'action' | 'connection';
  message: string;
  timestamp: number;
}

interface UploadedFile {
  id: string;
  name: string;
  filePath: string;
}

const UploadDashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isVoiceStarted, setIsVoiceStarted] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [websocket, setWebsocket] = useState<WebSocket | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const chatAreaRef = useRef<HTMLDivElement>(null);

  // WebSocket connection management
  useEffect(() => {
    connectWebSocket();
    return () => {
      if (websocket) {
        websocket.close();
      }
    };
  }, []);

  // Auto-scroll chat to bottom when new messages arrive
  useEffect(() => {
    if (chatAreaRef.current) {
      chatAreaRef.current.scrollTop = chatAreaRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const connectWebSocket = () => {
    setConnectionStatus('connecting');
    const ws = new WebSocket(WS_URL);

    ws.onopen = () => {
      setConnectionStatus('connected');
      setWebsocket(ws);
      toast({
        title: "Connected",
        description: "Connected to voice assistant backend",
      });
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const newMessage: ChatMessage = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        type: data.type,
        message: data.message,
        timestamp: data.timestamp || Date.now()
      };
      setChatMessages(prev => [...prev, newMessage]);
    };

    ws.onclose = () => {
      setConnectionStatus('disconnected');
      setWebsocket(null);
      toast({
        title: "Disconnected",
        description: "Connection to backend lost. Attempting to reconnect...",
        variant: "destructive"
      });
      // Attempt to reconnect after 3 seconds
      setTimeout(connectWebSocket, 3000);
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      setConnectionStatus('disconnected');
    };
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const result = await response.json();
      
      const uploadedFile: UploadedFile = {
        id: result.file_id,
        name: result.filename,
        filePath: result.file_path
      };

      setUploadedFiles(prev => [...prev, uploadedFile]);
      setFile(null); // Clear the selected file
      
      toast({
        title: "Upload Successful",
        description: `${result.filename} has been uploaded successfully`,
      });
      
      // Clear the file input
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleStartAssistant = async (filePath: string) => {
    setIsStarting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/start-assistant`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ file_path: filePath }),
      });

      if (!response.ok) {
        throw new Error(`Failed to start assistant: ${response.statusText}`);
      }

      const result = await response.json();
      setIsVoiceStarted(true);
      
      toast({
        title: "Voice Assistant Started",
        description: "Voice assistant is now listening for commands",
      });
      
    } catch (error) {
      console.error('Start assistant error:', error);
      toast({
        title: "Failed to Start",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive"
      });
    } finally {
      setIsStarting(false);
    }
  };

  const handleStopAssistant = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/stop-assistant`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error(`Failed to stop assistant: ${response.statusText}`);
      }

      setIsVoiceStarted(false);
      toast({
        title: "Voice Assistant Stopped",
        description: "Voice assistant has been stopped",
      });
      
    } catch (error) {
      console.error('Stop assistant error:', error);
      toast({
        title: "Failed to Stop",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive"
      });
    }
  };

  const handleSendMessage = () => {
    if (chatMessage.trim() && websocket && connectionStatus === 'connected') {
      const message = {
        type: 'command',
        message: chatMessage.trim()
      };
      websocket.send(JSON.stringify(message));
      setChatMessage('');
    }
  };

  const getMessageColor = (type: ChatMessage['type']) => {
    switch (type) {
      case 'error': return 'text-red-400';
      case 'success': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'command': return 'text-blue-400';
      case 'action': return 'text-purple-400';
      case 'connection': return 'text-teal-400';
      default: return 'text-white/80';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="glass-card border-b border-white/10 mb-8">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold gradient-text">PresentAI Pro Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white/60">Welcome, {user?.email}</span>
              <Link to="/">
                <Button variant="outline" className="bg-white/5 border-white/10 text-white hover:bg-white/10">
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6">
        {/* Steps Header */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-teal-400 mb-2">1. Upload</div>
            <p className="text-white/60">
              Upload your .ppt or .pptx file in the "Get Started" section below.
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-teal-400 mb-2">2. Start</div>
            <p className="text-white/60">
              Click the "Start" button next to your file to launch the voice assistant.
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-teal-400 mb-2">3. Command</div>
            <p className="text-white/60">
              Use voice commands like "next slide," "highlight title," or "read slide" to control your presentation.
            </p>
          </div>
        </div>

        {/* Connection Status */}
        <div className="mb-4 text-center">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
            connectionStatus === 'connected' ? 'bg-green-500/20 text-green-400' :
            connectionStatus === 'connecting' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-red-500/20 text-red-400'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              connectionStatus === 'connected' ? 'bg-green-400' :
              connectionStatus === 'connecting' ? 'bg-yellow-400' :
              'bg-red-400'
            }`} />
            Backend {connectionStatus === 'connected' ? 'Connected' : 
                    connectionStatus === 'connecting' ? 'Connecting...' : 'Disconnected'}
          </div>
        </div>

        {/* Main Content */}
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Get Started</h2>
          {isVoiceStarted && (
            <div className="bg-teal-100 text-teal-800 p-4 rounded-lg mb-6 flex items-center justify-between">
              <span>Voice assistant is running! Use voice commands or type in the chat below.</span>
              <Button 
                onClick={handleStopAssistant}
                variant="outline"
                size="sm"
                className="ml-4 bg-red-500/20 border-red-500/30 text-red-400 hover:bg-red-500/30"
              >
                <Square className="h-4 w-4 mr-1" />
                Stop
              </Button>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-3">
                <Upload className="h-6 w-6 text-purple-400" />
                Upload Your Presentation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-white/80 mb-2">PowerPoint File</label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".ppt,.pptx"
                    onChange={handleFileChange}
                    className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-500 file:text-white hover:file:bg-purple-600"
                  />
                </div>
                {file && (
                  <div className="mt-2 text-green-400 text-sm">
                    Selected: {file.name}
                  </div>
                )}
              </div>
              <Button 
                onClick={handleUpload}
                disabled={!file || isUploading}
                className="w-full bg-teal-500 hover:bg-teal-600 text-white disabled:opacity-50"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  'Upload Now'
                )}
              </Button>
              
              {/* Your Files Section */}
              <div className="mt-8">
                <h3 className="text-white font-semibold mb-4">Your Files</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {uploadedFiles.map((uploadedFile) => (
                    <div key={uploadedFile.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-purple-400" />
                        <span className="text-white text-sm">{uploadedFile.name}</span>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="bg-green-500/20 border-green-500/30 text-green-400 hover:bg-green-500/30 disabled:opacity-50"
                        onClick={() => handleStartAssistant(uploadedFile.filePath)}
                        disabled={isVoiceStarted || isStarting || connectionStatus !== 'connected'}
                      >
                        {isStarting ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                            Starting...
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4 mr-1" />
                            Start
                          </>
                        )}
                      </Button>
                    </div>
                  ))}
                  {uploadedFiles.length === 0 && (
                    <div className="text-center py-8 text-white/40">
                      No files uploaded yet
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Voice Assistant Chat */}
          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-3">
                <MessageCircle className="h-6 w-6 text-purple-400" />
                Voice Assistant Chat
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div 
                ref={chatAreaRef}
                className="h-64 bg-white/5 rounded-lg p-4 border border-white/10 overflow-y-auto">
                {chatMessages.length > 0 ? (
                  <div className="space-y-2">
                    {chatMessages.map((message) => (
                      <div key={message.id} className="text-sm">
                        <span className={`${getMessageColor(message.type)} font-medium`}>
                          {message.type.charAt(0).toUpperCase() + message.type.slice(1)}:
                        </span>
                        <span className="text-white/80 ml-2">{message.message}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-white/40 text-center py-8">
                    {connectionStatus === 'connected' ? (
                      <div>
                        <p className="mb-4">Connected! Upload and start a presentation to begin.</p>
                        <div className="text-left">
                          <p className="text-white/60 mb-2">Voice commands you can try:</p>
                          <ul className="text-white/50 space-y-1">
                            <li>• "Next slide" / "Previous slide"</li>
                            <li>• "Go to slide [number]"</li>
                            <li>• "Start slideshow" / "End presentation"</li>
                            <li>• "Read slide" / "Read title"</li>
                            <li>• "Highlight title" / "Highlight word [word]"</li>
                          </ul>
                        </div>
                      </div>
                    ) : (
                      'Connecting to voice assistant backend...'
                    )}
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <Textarea
                  placeholder={connectionStatus === 'connected' ? "Type a voice command (e.g., 'next slide', 'read title')..." : "Connecting to backend..."}
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  disabled={connectionStatus !== 'connected'}
                  className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-white/40 disabled:opacity-50"
                  rows={2}
                />
                <Button 
                  onClick={handleSendMessage}
                  disabled={!chatMessage.trim() || connectionStatus !== 'connected'}
                  className="self-end bg-purple-500 hover:bg-purple-600 disabled:opacity-50"
                >
                  Send
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UploadDashboard;