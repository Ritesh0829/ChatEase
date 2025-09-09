import './App.css';
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import {MyContext} from "./MyContext.jsx";
import { useState, useContext } from 'react';
import {v1 as uuidv1} from "uuid";
import AuthProvider, { AuthContext } from './AuthProvider';
import ProtectedRoute from './ProtectedRoute';
import SignIn from './SignIn';
import SignUp from './SignUp';

function MainApp() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv1());
  const [prevChats, setPrevChats] = useState([]); //stores all chats of curr threads
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setAllThreads] = useState([]);

  const providerValues = {
    prompt, setPrompt,
    reply, setReply,
    currThreadId, setCurrThreadId,
    newChat, setNewChat,
    prevChats, setPrevChats,
    allThreads, setAllThreads
  }; 

  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const { user, setUser, signOut } = useContext(AuthContext);
  const [showSignUp, setShowSignUp] = useState(false);

  if (!user) {
    return showSignUp ? (
      <SignUp 
        onSignUp={() => setShowSignUp(false)} 
        onSwitchToSignIn={() => setShowSignUp(false)}
      />
    ) : (
      <SignIn 
        onSignIn={setUser} 
        onSwitchToSignUp={() => setShowSignUp(true)}
      />
    );
  }

  return (
    <div className={`app theme-${theme}`}>
      <MyContext.Provider value={providerValues}>
        <Sidebar theme={theme} />
        <ProtectedRoute>
          <ChatWindow theme={theme} toggleTheme={toggleTheme} signOut={signOut} />
        </ProtectedRoute>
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
