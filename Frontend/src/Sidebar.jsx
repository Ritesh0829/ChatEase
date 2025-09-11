import "./Sidebar.css";
import { useContext, useEffect, useState } from "react";
import { MyContext } from "./MyContext.jsx";
import {v1 as uuidv1} from "uuid";

function Sidebar() {
    const {allThreads, setAllThreads, currThreadId, setNewChat, setPrompt, setReply, setCurrThreadId, setPrevChats, sidebarOpen, setSidebarOpen} = useContext(MyContext);
    const [editingThreadId, setEditingThreadId] = useState(null);
    const [editingTitle, setEditingTitle] = useState("");

    const getAllThreads = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch("http://localhost:8080/api/thread", {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const res = await response.json();
            const filteredData = res.map(thread => ({threadId: thread.threadId, title: thread.title}));
            setAllThreads(filteredData);
        } catch(err) {
            console.log(err);
        }
    };

    useEffect(() => {
        getAllThreads();
    }, [currThreadId])


    const createNewChat = () => {
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv1());
        setPrevChats([]);
        
        // Close sidebar on mobile after action
        if (window.innerWidth <= 768) {
            setSidebarOpen(false);
        }
    }

    const changeThread = async (newThreadId) => {
        setCurrThreadId(newThreadId);

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8080/api/thread/${newThreadId}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const res = await response.json();
            console.log(res);
            setPrevChats(res);
            setNewChat(false);
            setReply(null);
            
            // Close sidebar on mobile after action
            if (window.innerWidth <= 768) {
                setSidebarOpen(false);
            }
        } catch(err) {
            console.log(err);
        }
    }   

    const deleteThread = async (threadId) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8080/api/thread/${threadId}`, {
                method: "DELETE",
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const res = await response.json();
            console.log(res);

            //updated threads re-render
            setAllThreads(prev => prev.filter(thread => thread.threadId !== threadId));

            if(threadId === currThreadId) {
                createNewChat();
            }

        } catch(err) {
            console.log(err);
        }
    }

    const startEditing = (thread) => {
        setEditingThreadId(thread.threadId);
        setEditingTitle(thread.title);
    }

    const cancelEditing = () => {
        setEditingThreadId(null);
        setEditingTitle("");
    }

    const saveTitle = async (threadId) => {
        console.log('saveTitle called with:', { threadId, editingTitle });
        
        if (!editingTitle.trim()) {
            console.log('Empty title, canceling edit');
            cancelEditing();
            return;
        }

        try {
            const token = localStorage.getItem('token');
            console.log('Sending PUT request to update title');
            
            const response = await fetch(`http://localhost:8080/api/thread/${threadId}`, {
                method: "PUT",
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify({ title: editingTitle.trim() })
            });

            console.log('Response status:', response.status);
            
            if (response.ok) {
                const result = await response.json();
                console.log('Update successful:', result);
                
                // Optimistic UI update
                setAllThreads(prev => 
                    prev.map(thread => 
                        thread.threadId === threadId 
                            ? { ...thread, title: editingTitle.trim() }
                            : thread
                    )
                );
                cancelEditing();
            } else {
                const errorData = await response.json();
                console.error('Failed to update thread title:', errorData);
            }
        } catch(err) {
            console.log('Error updating thread title:', err);
        }
    }

    const handleKeyPress = (e, threadId) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            saveTitle(threadId);
        } else if (e.key === 'Escape') {
            cancelEditing();
        }
    }

    return (
        <section className="sidebar">
            <div className="new-chat-section">
                <button className="new-chat-box" onClick={createNewChat}>
                    <span className="new-chat-icon">✨</span>
                    <span className="new-chat-label">New Chat</span>
                </button>
            </div>

            <div className="history-section">
                <h3 className="history-title">Recent Chats</h3>
                <ul className="history">
                    {
                        allThreads?.length > 0 ? (
                            allThreads.map((thread, idx) => (
                                <li key={idx} 
                                    className={thread.threadId === currThreadId ? "highlighted": ""}
                                    title={thread.title}
                                >
                                    <div className="thread-content"
                                         onClick={(e) => !editingThreadId && changeThread(thread.threadId)}>
                                        <span className="thread-icon">💬</span>
                                        {editingThreadId === thread.threadId ? (
                                            <input
                                                type="text"
                                                value={editingTitle}
                                                onChange={(e) => setEditingTitle(e.target.value)}
                                                onKeyDown={(e) => handleKeyPress(e, thread.threadId)}
                                                onBlur={() => saveTitle(thread.threadId)}
                                                className="edit-input"
                                                autoFocus
                                                maxLength={100}
                                            />
                                        ) : (
                                            <span className="thread-title">{thread.title}</span>
                                        )}
                                        {thread.threadId === currThreadId && !editingThreadId && (
                                            <span className="current-indicator">•</span>
                                        )}
                                    </div>
                                    <div className="thread-actions">
                                        {editingThreadId === thread.threadId ? (
                                            <>
                                                <button 
                                                    className="save-btn"
                                                    onClick={() => saveTitle(thread.threadId)}
                                                    title="Save"
                                                >
                                                    ✓
                                                </button>
                                                <button 
                                                    className="cancel-btn"
                                                    onClick={cancelEditing}
                                                    title="Cancel"
                                                >
                                                    ✕
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button 
                                                    className="edit-btn"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        startEditing(thread);
                                                    }}
                                                    title="Edit title"
                                                >
                                                    ✏️
                                                </button>
                                                <i className="fa-solid fa-trash"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        deleteThread(thread.threadId);
                                                    }}
                                                    title="Delete chat"
                                                ></i>
                                            </>
                                        )}
                                    </div>
                                </li>
                            ))
                        ) : (
                            <li className="no-history">
                                <span className="no-history-text">No chat history yet</span>
                                <span className="no-history-subtitle">Start a new conversation!</span>
                            </li>
                        )
                    }
                </ul>
            </div>
 
            <div className="sign">
                <button className="logo-button" onClick={createNewChat}>
                    <div className="chat-logo">
                        <span className="logo-text">CE</span>
                    </div>
                </button>
                <p><b>By ChatEase AI</b></p>
            </div>
        </section>
    )
}

export default Sidebar;