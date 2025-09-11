# ChatEase 🤖

A full-featured ChatGPT-like application built with the MERN stack, featuring user authentication, real-time chat, and a modern dark/light theme interface.

![MERN Stack](https://img.shields.io/badge/MERN-MongoDB%20%7C%20Express%20%7C%20React%20%7C%20Node.js-brightgreen)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-blue)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green)

## 🌟 Demo

Experience the power of AI-driven conversations with ChatEase! This application provides a seamless chat experience similar to ChatGPT, with added features like user authentication, chat history, and personalized sessions.

### 🎮 Live Features
- 💻 **Responsive Design** - Works perfectly on desktop and mobile
- 🔐 **Secure Authentication** - Sign up/login with encrypted passwords
- 🎨 **Theme Toggle** - Switch between beautiful dark and light modes
- 📎 **File and Voice Attachments** - Upload files and record voice messages directly in the chat
- � **Real-time Chat** - Instant AI responses powered by OpenAI
- 📚 **Chat History** - All your conversations saved and organized
- 👤 **User Profile** - Personalized experience with user management
 
## ✨ Features

### 🔐 Authentication System
- **User Registration** - New users can sign up with name, email, and password
- **User Login** - Secure login with email and password
- **JWT Authentication** - Token-based authentication for secure sessions
- **Password Encryption** - bcrypt hashing for password security
- **Protected Routes** - Route protection for authenticated users only
- **User Session Management** - Persistent login sessions

### 💬 Chat Features
- **Real-time AI Chat** - Powered by OpenAI GPT models
- **Chat History** - User-specific conversation threads
- **File and Voice Attachments** - Ability to upload various file types and record voice messages
- **Thread Management** - Create and manage multiple chat sessions
- **Message Persistence** - All conversations saved to database

### 🎨 User Interface
- **ChatGPT-like Design** - Modern, clean interface similar to ChatGPT
- **Dark/Light Theme** - Toggle between dark and light modes
- **Responsive Design** - Works on desktop and mobile devices
- **User Profile Dropdown** - Access settings and logout from user icon
- **Loading Indicators** - Visual feedback during API calls

## 🖥️ UI/UX Highlights
- **Mobile-Optimized Sidebar**: Hamburger menu (☰) for easy sidebar control on mobile
- **Centered Navbar Title**: "ChatEase" title is centered at the top on mobile
- **User Icon & Theme Toggle**: User icon and theme toggle button are always accessible at the top right, with improved spacing and alignment for both desktop and mobile
- **Consistent Spacing**: Input and output areas have improved spacing for readability

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React** - Frontend library
- **Vite** - Build tool and development server
- **CSS3** - Custom styling with theme support
- **Font Awesome** - Icons
- **React Context** - State management
- **UUID** - Unique ID generation

### AI Integration
- **OpenAI API** - GPT model integration
- **Chat Completions** - Advanced conversation handling

## 📁 Project Structure

```
ChatEase/
├── Backend/
│   ├── middleware/
│   │   └── auth.js              # Authentication middleware
│   ├── models/
│   │   ├── User.js              # User model with password hashing
│   │   └── Thread.js            # Chat thread model
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   └── chat.js              # Chat API routes
│   ├── utils/
│   │   └── openai.js            # OpenAI API integration
│   ├── .env                     # Environment variables
│   ├── server.js                # Main server file
│   └── package.json             # Backend dependencies
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── App.jsx          # Main application component
│   │   │   ├── AuthProvider.jsx # Authentication context
│   │   │   ├── UnifiedAuth.jsx  # Unified login/signup component
│   │   │   ├── ProtectedRoute.jsx # Route protection
│   │   │   ├── Sidebar.jsx      # Chat history sidebar
│   │   │   ├── ChatWindow.jsx   # Main chat interface
│   │   │   ├── Chat.jsx         # Chat messages display
│   │   │   ├── Documentation.jsx # Project documentation & presentation
│   │   │   └── MyContext.jsx    # Global state context
│   │   ├── styles/
│   │   │   ├── App.css          # Main application styles
│   │   │   ├── UnifiedAuth.css  # Authentication styles
│   │   │   ├── Chat.css         # Chat component styles
│   │   │   ├── ChatWindow.css   # Chat window styles
│   │   │   ├── Sidebar.css      # Sidebar styles
│   │   │   └── Documentation.css # Documentation & presentation styles
│   │   └── main.jsx             # React entry point
│   ├── public/
│   ├── package.json             # Frontend dependencies
│   └── vite.config.js           # Vite configuration
├── .gitignore                   # Git ignore rules
└── README.md                    # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ritesh0829/ChatEase.git
   cd ChatEase
   ```

2. **Backend Setup**
   ```bash
   cd Backend
   npm install
   ```

3. **Create Environment Variables**
   Create a `.env` file in the Backend directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/chatease
   OPENAI_API_KEY=your_openai_api_key_here
   JWT_SECRET=your_jwt_secret_here
   ```
   ```env
   PORT=8080
   ```

4. **Frontend Setup**
   ```bash
   cd ../Frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd Backend
   npm start
   # Server runs on http://localhost:8080
   ```

2. **Start the Frontend Development Server**
   ```bash
   cd Frontend
   npm run dev
   # Frontend runs on http://localhost:5173
   ```

3. **Access the Application**
   Open your browser and navigate to `http://localhost:5173`

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
JWT_SECRET=your_secret_key_for_jwt
PORT=8080
```

### API Endpoints

#### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `POST /api/auth/logout` - User logout

#### Chat
- `POST /api/chat` - Send message and get AI response
- `GET /api/thread` - Get user's chat threads

## 🎯 Usage

1. **Sign Up** - Create a new account with name, email, and password
2. **Sign In** - Login with your credentials
3. **Start Chatting** - Type your message and get AI responses
4. **Theme Toggle** - Switch between dark and light themes
5. **User Menu** - Access settings and logout from the user icon
6. **Chat History** - View and manage your conversation threads

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation and sanitization
- Secure session management

## 🐛 Troubleshooting

### Common Issues

1. **Server Connection Error**
   - Ensure MongoDB is running
   - Check your `.env` file configuration
   - Verify the correct ports (8080 for backend, 5173 for frontend)

2. **OpenAI API Issues**
   - Verify your OpenAI API key is correct
   - Check your OpenAI account has sufficient credits
   - Ensure API key has proper permissions

3. **Authentication Problems**
   - Clear browser localStorage and cookies
   - Check JWT_SECRET in environment variables
   - Verify backend server is running

4. **Build/Install Issues**
   - Delete `node_modules` and run `npm install` again
   - Ensure you're using Node.js v18 or higher
   - Check for any missing dependencies

### Quick Fixes
```bash
# Reset node_modules
rm -rf node_modules package-lock.json
npm install

# Clear browser storage
# Go to Developer Tools > Application > Storage > Clear All
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- OpenAI for providing the GPT API
- React team for the amazing framework
- MongoDB team for the database solution
- All contributors and the open-source community

## � Support & Contact

- **GitHub Issues**: [Create an Issue](https://github.com/Ritesh0829/ChatEase/issues)
- **Email**: 2200030320@kluniversity.in
- **LinkedIn**: [Ritesh Kumar](https://linkedin.com/in/ritesh0829)

### Found a Bug? 🐛
Please create an issue with:
- Description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)

### Want to Contribute? 🤝
We welcome contributions! See our [Contributing Guidelines](#-contributing) above.

---

⭐ **If you like this project, please give it a star on GitHub!** ⭐

**Built with ❤️ using the MERN Stack**
