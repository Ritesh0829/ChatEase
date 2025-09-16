import "./Chat.css";
import React, { useContext, useState, useEffect } from "react";
import { MyContext } from "./MyContext";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

function Chat() {
    const {newChat, prevChats, reply} = useContext(MyContext);
    const [latestReply, setLatestReply] = useState(null);
    const [showSplash, setShowSplash] = useState(true);

    // Show splash screen for 4 seconds on component mount
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, 4000);

        return () => clearTimeout(timer);
    }, []);

    // Format timestamp function
    const formatTimestamp = (timestamp) => {
        if (!timestamp) {
            return 'now';
        }
        const date = new Date(timestamp);
        const now = new Date();
        const diffInHours = (now - date) / (1000 * 60 * 60);
        
        if (diffInHours < 24) {
            // Show time for messages within 24 hours
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else if (diffInHours < 24 * 7) {
            // Show day and time for messages within a week
            return date.toLocaleDateString([], { weekday: 'short', hour: '2-digit', minute: '2-digit' });
        } else {
            // Show full date for older messages
            return date.toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        }
    };

    useEffect(() => {
        if(reply === null) {
            setLatestReply(null); //prevchat load
            return;
        }

        if(!prevChats?.length) return;

        const content = reply.split(" "); //individual words

        let idx = 0;
        const interval = setInterval(() => {
            setLatestReply(content.slice(0, idx+1).join(" "));

            idx++;
            if(idx >= content.length) clearInterval(interval);
        }, 40);

        return () => clearInterval(interval);

    }, [prevChats, reply])

    return (
        <>
            {showSplash && (
                <div className="splash-screen">
                    <div className="splash-logo">
                        <div className="splash-chat-logo">
                            <span className="splash-logo-text">CE</span>
                        </div>
                        <div className="splash-title">ChatEase AI</div>
                        <div className="splash-subtitle">AI-Powered Conversations</div>
                    </div>
                </div>
            )}
            
            <div className={`chat-content ${showSplash ? 'hidden' : ''}`}>
                {newChat && <h1>Start a New Chat!</h1>}
            <div className="chats">
                {
                    prevChats?.slice(0, -1).map((chat, idx) => 
                        <div className={chat.role === "user"? "userDiv" : "gptDiv"} key={idx}>
                            {
                                chat.role === "user"? 
                                <div className="userMessage">
                                    <div className="messageContent">
                                        {chat.content.split('\n').map((line, lineIdx) => (
                                            <div key={lineIdx}>
                                                {line.startsWith('[File uploaded:') || line.startsWith('[Voice message:') ? 
                                                    <span className="attachmentIndicator">{line}</span> : 
                                                    line
                                                }
                                            </div>
                                        ))}
                                    </div>
                                    <div className="timestamp">{formatTimestamp(chat.timestamp)}</div>
                                </div> : 
                                <div className="aiMessage">
                                    <ReactMarkdown rehypePlugins={[rehypeHighlight]}>{chat.content}</ReactMarkdown>
                                </div>
                            }
                        </div>
                    )
                }

                {
                    prevChats.length > 0  && (
                        <div className="gptDiv" key={"latest-reply"} >
                            <div className="aiMessage">
                                <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                                    {latestReply || prevChats[prevChats.length-1].content}
                                </ReactMarkdown>
                            </div>
                        </div>
                    )
                }

            </div>
            </div>
        </>
    )
}

export default Chat;