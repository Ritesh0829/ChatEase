import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect, useRef } from "react";
import {ScaleLoader} from "react-spinners";

function ChatWindow({ theme, toggleTheme, signOut }) {
    const {prompt, setPrompt, reply, setReply, currThreadId, setPrevChats, setNewChat, newChat, allThreads, sidebarOpen, setSidebarOpen} = useContext(MyContext);
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [isRecording, setIsRecording] = useState(false);
    const [audioBlob, setAudioBlob] = useState(null);
    const fileInputRef = useRef(null);
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);

    const getReply = async () => {
        setLoading(true);
        setNewChat(false);

        console.log("message ", prompt, " threadId ", currThreadId);
        const token = localStorage.getItem('token');
        
        // Create FormData for file uploads
        const formData = new FormData();
        formData.append('message', prompt);
        formData.append('threadId', currThreadId);
        
        if (selectedFile) {
            formData.append('file', selectedFile);
        }
        
        if (audioBlob) {
            formData.append('audio', audioBlob, 'voice_message.wav');
        }

        const options = {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`
                // Don't set Content-Type for FormData, let browser set it
            },
            body: formData
        };

        try {
            const response = await fetch("http://localhost:8080/api/chat", options);
            const res = await response.json();
            console.log(res);
            setReply(res.reply);
        } catch(err) {
            console.log(err);
        }
        
        // Clear file and audio after sending
        setSelectedFile(null);
        setAudioBlob(null);
        setLoading(false);
    }

    //Append new chat to prevChats
    useEffect(() => {
        if(prompt && reply) {
            setPrevChats(prevChats => (
                [...prevChats, {
                    role: "user",
                    content: prompt
                },{
                    role: "assistant",
                    content: reply
                }]
            ));
        }

        setPrompt("");
    }, [reply]);


    // Only open/close dropdown when user icon is clicked
    const handleProfileClick = () => {
        setIsOpen(!isOpen);
    }

    // File upload handler
    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPrompt(prev => prev + ` [File: ${file.name}]`);
        }
    };

    const triggerFileUpload = () => {
        fileInputRef.current?.click();
    };

    // Voice recording handlers
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };

            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
                setAudioBlob(audioBlob);
                setPrompt(prev => prev + ' [Voice message recorded]');
                
                // Stop all tracks to release microphone
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();
            setIsRecording(true);
        } catch (error) {
            console.error('Error accessing microphone:', error);
            alert('Could not access microphone. Please check permissions.');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const toggleRecording = () => {
        if (isRecording) {
            stopRecording();
        } else {
            startRecording();
        }
    };

    return (
        <div className={`chatWindow ${sidebarOpen ? 'sidebar-open' : ''}`}>
            <div className="navbar">
                <div className="navbar-left">
                    <button 
                        className={`hamburger-menu ${sidebarOpen ? 'active' : ''}`} 
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                    <span className="app-name">ChatEase-AI</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.5rem', position: 'relative'}}>
                    <div className="userIconDiv" onClick={handleProfileClick} title="Toggle dark/light mode & profile">
                        <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                    </div>
                </div>
            </div>
            {
                isOpen && 
                <div className="dropDown">
                    <div className="dropDownItem"><i className="fa-solid fa-gear"></i> Settings</div>
                    <div className="dropDownItem"><i className="fa-solid fa-cloud-arrow-up"></i> Upgrade plan</div>
                    <div className="dropDownItem" onClick={signOut}><i className="fa-solid fa-arrow-right-from-bracket"></i> Log out</div>
                </div>
            }
            <Chat></Chat>

            <ScaleLoader color="#fff" loading={loading}>
            </ScaleLoader>

            {/* Move theme toggle to bottom right */}
            <button className="theme-toggle-bottom" onClick={toggleTheme} title="Toggle dark/light mode"
                style={{position: 'fixed', right: '2rem', bottom: '2rem', zIndex: 1000, fontSize: '2.2rem', padding: 0, border: 'none', cursor: 'pointer', background: 'none', boxShadow: 'none'}}>
                {theme === 'dark' ? '🔆' : '🌙'}
            </button>

            <div className="chatInput">
                <div className="inputBox">
                    {/* Hidden file input */}
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        style={{ display: 'none' }}
                        accept=".txt,.pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.mp3,.wav,.mp4"
                    />
                    
                    {/* File upload button */}
                    <div className="attachmentBtn" onClick={triggerFileUpload} title="Upload file">
                        <i className="fa-solid fa-paperclip"></i>
                    </div>
                    
                    {/* Voice recording button */}
                    <div 
                        className={`voiceBtn ${isRecording ? 'recording' : ''}`} 
                        onClick={toggleRecording} 
                        title={isRecording ? "Stop recording" : "Start voice recording"}
                    >
                        <i className={`fa-solid ${isRecording ? 'fa-stop' : 'fa-microphone'}`}></i>
                    </div>
                    
                    <input placeholder="Ask anything"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter'? getReply() : ''}
                    >
                           
                    </input>
                    <div id="submit" onClick={getReply}><i className="fa-solid fa-paper-plane"></i></div>
                </div>
                
                {/* Display selected file or recording status */}
                {(selectedFile || audioBlob || isRecording) && (
                    <div className="attachmentStatus">
                        {selectedFile && (
                            <span className="fileStatus">
                                <i className="fa-solid fa-file"></i> {selectedFile.name}
                                <button onClick={() => setSelectedFile(null)} className="removeBtn">×</button>
                            </span>
                        )}
                        {audioBlob && !isRecording && (
                            <span className="audioStatus">
                                <i className="fa-solid fa-volume-high"></i> Voice message ready
                                <button onClick={() => setAudioBlob(null)} className="removeBtn">×</button>
                            </span>
                        )}
                        {isRecording && (
                            <span className="recordingStatus">
                                <i className="fa-solid fa-circle recording-dot"></i> Recording...
                            </span>
                        )}
                    </div>
                )}
                
                <p className="chat-disclaimer info">
                    ChatEase AI can make mistakes. Check important info. See Cookie Preferences.
                </p>
            </div>
        </div>
    )
}

export default ChatWindow;