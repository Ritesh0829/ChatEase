import './App.css';
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import {MyContext} from "./MyContext.jsx";
import { useState, useContext, useEffect } from 'react';
import {v1 as uuidv1} from "uuid";
import AuthProvider, { AuthContext } from './AuthProvider';
import ProtectedRoute from './ProtectedRoute';
import UnifiedAuth from './UnifiedAuth';

function MainApp() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv1());
  const [prevChats, setPrevChats] = useState([]); //stores all chats of curr threads
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setAllThreads] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const providerValues = {
    prompt, setPrompt,
    reply, setReply,
    currThreadId, setCurrThreadId,
    newChat, setNewChat,
    prevChats, setPrevChats,
    allThreads, setAllThreads,
    sidebarOpen, setSidebarOpen
  }; 

  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  // Manage body scroll when sidebar is open on mobile
  useEffect(() => {
    if (window.innerWidth <= 768) {
      if (sidebarOpen) {
        document.body.classList.add('sidebar-open');
      } else {
        document.body.classList.remove('sidebar-open');
      }
    }
    
    // Cleanup function
    return () => {
      document.body.classList.remove('sidebar-open');
    };
  }, [sidebarOpen]);

  const { user, setUser, signOut } = useContext(AuthContext);

  if (!user) {
    return <UnifiedAuth onSignIn={setUser} />;
  }

  return (
    <div className={`app theme-${theme}`}>
      <MyContext.Provider value={providerValues}>
        <div className={`sidebar-container ${sidebarOpen ? 'sidebar-open' : ''}`}>
          <Sidebar theme={theme} />
        </div>
        <ProtectedRoute>
          <ChatWindow theme={theme} toggleTheme={toggleTheme} signOut={signOut} />
        </ProtectedRoute>
        <div 
          className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`} 
          onClick={() => setSidebarOpen(false)}
        ></div>
      </MyContext.Provider>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
