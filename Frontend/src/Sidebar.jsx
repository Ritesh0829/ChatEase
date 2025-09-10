import "./Sidebar.css";
import { useContext, useEffect } from "react";
import { MyContext } from "./MyContext.jsx";
import {v1 as uuidv1} from "uuid";

function Sidebar() {
    const {allThreads, setAllThreads, currThreadId, setNewChat, setPrompt, setReply, setCurrThreadId, setPrevChats} = useContext(MyContext);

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

    return (
        <section className="sidebar">
            <button className="new-chat" onClick={createNewChat}>
                <span className="logo">🤖</span>
                <svg className="snake-border" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                        <linearGradient id="snakeGradient" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#4f9dff">
                                <animate attributeName="stop-color" values="#4f9dff;#8f6fff;#35d1ff;#4f9dff" dur="8s" repeatCount="indefinite" />
                            </stop>
                            <stop offset="50%" stopColor="#8f6fff">
                                <animate attributeName="stop-color" values="#8f6fff;#35d1ff;#4f9dff;#8f6fff" dur="8s" repeatCount="indefinite" />
                            </stop>
                            <stop offset="100%" stopColor="#35d1ff">
                                <animate attributeName="stop-color" values="#35d1ff;#4f9dff;#8f6fff;#35d1ff" dur="8s" repeatCount="indefinite" />
                            </stop>
                        </linearGradient>
                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>
                    {/* Stroke uses animated gradient; filter adds subtle glow */}
                    <rect x="0.5" y="0.5" width="99" height="39" rx="8" ry="8" className="snake-path" stroke="url(#snakeGradient)" filter="url(#glow)" />
                </svg>
            </button>


            <ul className="history">
                {
                    allThreads?.map((thread, idx) => (
                        <li key={idx} 
                            onClick={(e) => changeThread(thread.threadId)}
                            className={thread.threadId === currThreadId ? "highlighted": " "}
                        >
                            {thread.title}
                            <i className="fa-solid fa-trash"
                                onClick={(e) => {
                                    e.stopPropagation(); //stop event bubbling
                                    deleteThread(thread.threadId);
                                }}
                            ></i>
                        </li>
                    ))
                }
            </ul>
 
            <div className="sign">
                <p>By ChatEase &hearts;</p>
            </div>
        </section>
    )
}

export default Sidebar;