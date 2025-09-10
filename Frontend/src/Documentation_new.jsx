import React, { useState } from 'react';
import './Documentation.css';

export default function Documentation({ onClose }) {
  const [downloadStatus, setDownloadStatus] = useState('');

  const downloadDocumentation = () => {
    setDownloadStatus('Generating PDF...');
    
    // Create a new window with the documentation content
    const printWindow = window.open('', '_blank');
    
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ChatEase - AI Chat Application Documentation</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.7;
            color: #1e293b;
            background: linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #f1f5f9 100%);
            background-attachment: fixed;
            font-size: 15px;
            margin: 0;
            padding: 20px;
            min-height: 100vh;
        }
        
        .container {
            max-width: 1000px;
            margin: 0 auto;
            padding: 40px;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 15px;
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
            border: 1px solid rgba(67, 56, 202, 0.2);
        }
        
        .header {
            text-align: center;
            padding: 60px 40px;
            margin-bottom: 40px;
            background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
            color: #1e293b;
            border-radius: 20px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
            border: 1px solid rgba(226, 232, 240, 0.8);
        }
        
        .header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #3b82f6 0%, #06b6d4 25%, #10b981 50%, #f59e0b 75%, #ef4444 100%);
            border-radius: 20px 20px 0 0;
        }
        
        .header h1 {
            font-size: 48px;
            font-weight: 800;
            margin-bottom: 16px;
            letter-spacing: -1px;
            background: linear-gradient(135deg, #1e293b 0%, #3b82f6 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            line-height: 1.2;
        }
        
        .header .subtitle {
            font-size: 20px;
            font-weight: 500;
            color: #64748b;
            letter-spacing: 0.2px;
            margin-top: 8px;
            line-height: 1.4;
        }
        
        .section {
            margin-bottom: 50px;
            page-break-inside: avoid;
            padding: 30px;
            background: rgba(255, 255, 255, 0.8);
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            backdrop-filter: blur(5px);
            border: 1px solid rgba(255, 255, 255, 0.3);
        }
        
        .section h2 {
            color: #334155;
            font-size: 34px;
            font-weight: 800;
            margin-bottom: 35px;
            padding: 25px 0 25px 60px;
            border-bottom: 2px solid #e2e8f0;
            display: flex;
            align-items: center;
            position: relative;
            letter-spacing: -0.8px;
        }
        
        .section h2::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 0;
            transform: translateY(-50%);
            width: 3px;
            height: 40px;
            background: linear-gradient(180deg, #3b82f6 0%, #1e40af 100%);
            border-radius: 2px;
            opacity: 0.8;
        }
        
        .feature-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 25px;
            margin: 30px 0;
        }
        
        .feature-item {
            background: linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.95) 100%);
            padding: 25px;
            border-radius: 12px;
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            box-shadow: 0 4px 20px rgba(0,0,0,0.08);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(226, 232, 240, 0.6);
            color: #334155;
            cursor: pointer;
        }
        
        .feature-item::after {
            content: '';
            position: absolute;
            top: 25px;
            bottom: 25px;
            left: 0;
            width: 4px;
            background: linear-gradient(180deg, #dc2626 0%, #ef4444 50%, #f97316 100%);
            transform: scaleY(0);
            transform-origin: top;
            transition: transform 0.4s ease;
        }
        
        .feature-item:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 12px 40px rgba(59, 130, 246, 0.15), 0 4px 20px rgba(0,0,0,0.1);
            background: linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(248,250,252,0.98) 100%);
            border-color: rgba(59, 130, 246, 0.3);
        }
        
        .feature-item:hover::after {
            transform: scaleY(1);
        }
        
        .feature-item strong {
            display: block;
            font-weight: 600;
            margin-bottom: 8px;
            color: #1e293b;
            transition: all 0.3s ease;
        }
        
        .feature-item:hover strong {
            color: #1e40af;
            transform: translateX(5px);
        }
        
        .tech-stack {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 30px;
            margin: 40px 0;
        }
        
        .tech-card {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 35px;
            border-radius: 16px;
            box-shadow: 0 15px 40px rgba(102, 126, 234, 0.2);
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
        }
        
        .tech-card:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 25px 50px rgba(102, 126, 234, 0.3);
        }
        
        .tech-card h4 {
            font-size: 22px;
            font-weight: 700;
            margin-bottom: 25px;
            border-bottom: 2px solid rgba(255,255,255,0.2);
            padding-bottom: 15px;
        }
        
        .tech-card ul {
            list-style: none;
        }
        
        .tech-card li {
            padding: 8px 0;
            position: relative;
            padding-left: 25px;
            font-size: 15px;
            line-height: 1.6;
        }
        
        .tech-card li:before {
            content: '▶';
            position: absolute;
            left: 0;
            color: #ffd700;
            font-size: 12px;
            top: 10px;
        }
        
        .architecture {
            background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
            color: #ecf0f1;
            padding: 35px;
            border-radius: 16px;
            font-family: 'Fira Code', 'Courier New', monospace;
            font-size: 14px;
            overflow-x: auto;
            margin: 30px 0;
            white-space: pre;
            box-shadow: 0 15px 40px rgba(44, 62, 80, 0.2);
            border: 1px solid #34495e;
        }
        
        .metrics-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 25px;
            margin: 40px 0;
        }
        
        .metric-card {
            background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
            color: white;
            padding: 35px 25px;
            border-radius: 16px;
            text-align: center;
            box-shadow: 0 15px 40px rgba(40, 167, 69, 0.2);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .metric-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 50px rgba(40, 167, 69, 0.3);
        }
        
        .metric-card .number {
            font-size: 36px;
            font-weight: 800;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
        }
        
        .metric-card .label {
            font-size: 14px;
            opacity: 0.9;
            font-weight: 500;
            letter-spacing: 0.5px;
        }
        
        .skills-section {
            background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
            padding: 40px;
            border-radius: 16px;
            margin: 40px 0;
            border: 1px solid #ffcc02;
        }
        
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
            margin-top: 30px;
        }
        
        .skill-card {
            background: white;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(255, 152, 0, 0.1);
            border-top: 5px solid #ff9800;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .skill-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(255, 152, 0, 0.2);
        }
        
        .skill-card h4 {
            color: #f57c00;
            font-size: 20px;
            font-weight: 700;
            margin-bottom: 20px;
        }
        
        .skill-card ul {
            list-style-type: none;
        }
        
        .skill-card li {
            padding: 6px 0;
            position: relative;
            padding-left: 25px;
            font-size: 15px;
            line-height: 1.6;
        }
        
        .skill-card li:before {
            content: '✓';
            position: absolute;
            left: 0;
            color: #4caf50;
            font-weight: bold;
            font-size: 16px;
        }
        
        .contact-section {
            background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
            color: #f8fafc;
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            margin: 50px auto;
            max-width: 700px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.15);
            position: relative;
            overflow: hidden;
        }
        
        .contact-section::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 5px;
            background: linear-gradient(90deg, #3b82f6 0%, #06b6d4 25%, #10b981 50%, #f59e0b 75%, #ef4444 100%);
        }
        
        .contact-section h3 {
            font-size: 28px;
            margin-bottom: 25px;
            font-weight: 700;
            color: #f8fafc;
            text-align: center;
            padding-bottom: 20px;
            border-bottom: 2px solid rgba(255,255,255,0.1);
            position: relative;
        }
        
        .developer-profile {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 30px;
            padding: 20px;
            background: rgba(255,255,255,0.05);
            border-radius: 15px;
            backdrop-filter: blur(10px);
        }
        
        .profile-avatar {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 32px;
            font-weight: bold;
            color: white;
            margin-right: 20px;
            box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
        }
        
        .profile-info h4 {
            font-size: 24px;
            font-weight: 700;
            color: #f8fafc;
            margin: 0 0 5px 0;
        }
        
        .profile-info p {
            font-size: 16px;
            color: #94a3b8;
            margin: 0;
        }
        
        .contact-links {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-top: 25px;
        }
        
        .contact-link {
            background: rgba(255,255,255,0.08);
            padding: 20px;
            border-radius: 12px;
            border: 1px solid rgba(255,255,255,0.1);
            transition: all 0.3s ease;
            text-align: left;
        }
        
        .contact-link:hover {
            transform: translateY(-5px);
            background: rgba(255,255,255,0.12);
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            border-color: rgba(59, 130, 246, 0.5);
        }
        
        .contact-link-icon {
            font-size: 24px;
            margin-bottom: 10px;
            display: block;
        }
        
        .contact-link strong {
            color: #e2e8f0;
            font-weight: 600;
            display: block;
            margin-bottom: 8px;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .contact-link a {
            color: #60a5fa;
            font-weight: 500;
            text-decoration: none;
            font-size: 16px;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
        }
        
        .contact-link a:hover {
            color: #93c5fd;
            transform: translateX(5px);
        }
        
        .footer {
            text-align: center;
            margin-top: 40px;
            padding: 30px;
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            border-radius: 12px;
            color: #475569;
            border: 1px solid #e2e8f0;
            box-shadow: 0 4px 15px rgba(0,0,0,0.05);
        }
        
        .footer-main {
            font-size: 18px;
            font-weight: 600;
            color: #1e293b;
            margin-bottom: 20px;
            line-height: 1.6;
        }
        
        .footer-secondary {
            font-size: 16px;
            font-weight: 500;
            color: #374151;
            margin-bottom: 18px;
            line-height: 1.5;
        }
        
        @media print {
            * { animation: none !important; }
            body { margin: 0; font-size: 12px; background: white !important; color: #000 !important; }
            .container { box-shadow: none; max-width: none; margin: 0; padding: 20px; background: white !important; }
            .section { page-break-inside: avoid; background: white !important; box-shadow: none; border: 1px solid #ddd; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>ChatEase - AI Chat Application</h1>
            <div class="subtitle">Professional Full-Stack MERN Project Documentation</div>
        </div>

        <div class="section">
            <h2>📋 Project Overview</h2>
            <p>A sophisticated full-stack ChatGPT-like application built with the MERN stack, providing seamless AI conversations, user authentication, and modern interface design similar to professional AI platforms like OpenAI's ChatGPT.</p>
            
            <h3>🎯 Project Highlights</h3>
            <div class="feature-grid">
                <div class="feature-item">
                    <strong>🤖 Advanced AI Integration</strong>
                    <p>Real-time conversations using OpenAI GPT models with streaming responses and context-aware interactions for natural dialogue flow.</p>
                </div>
                <div class="feature-item">
                    <strong>🔐 Enterprise Security</strong>
                    <p>JWT-based authentication with bcrypt password hashing, secure session management, and protected API routes.</p>
                </div>
                <div class="feature-item">
                    <strong>💬 Smart Thread Management</strong>
                    <p>Thread-based conversation organization, persistent chat history, and intuitive conversation management system.</p>
                </div>
                <div class="feature-item">
                    <strong>🎨 Modern User Interface</strong>
                    <p>ChatGPT-inspired responsive design with smooth animations, mobile optimization, and professional styling.</p>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>🛠️ Technology Stack</h2>
            <div class="tech-stack">
                <div class="tech-card">
                    <h4>Frontend Technologies</h4>
                    <ul>
                        <li><strong>React 19:</strong> Modern component-based UI library</li>
                        <li><strong>Vite:</strong> Fast development build tool</li>
                        <li><strong>Context API:</strong> Global state management</li>
                        <li><strong>CSS3:</strong> Modern responsive styling</li>
                        <li><strong>Font Awesome:</strong> Professional icons</li>
                    </ul>
                </div>
                <div class="tech-card">
                    <h4>Backend Technologies</h4>
                    <ul>
                        <li><strong>Node.js:</strong> JavaScript runtime environment</li>
                        <li><strong>Express.js:</strong> Web application framework</li>
                        <li><strong>MongoDB:</strong> NoSQL document database</li>
                        <li><strong>Mongoose:</strong> MongoDB object modeling</li>
                        <li><strong>OpenAI API:</strong> Advanced AI integration</li>
                        <li><strong>JWT:</strong> Secure authentication tokens</li>
                        <li><strong>bcrypt:</strong> Password encryption</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>🏗️ System Architecture</h2>
            <div class="architecture">ChatEase/
├── Backend/                     # Server-side application
│   ├── server.js               # Main Express server
│   ├── models/                 # Database schemas  
│   │   ├── User.js            # User data model
│   │   └── Thread.js          # Chat thread model
│   ├── routes/                 # API endpoints
│   │   └── chat.js            # Chat API routes  
│   └── utils/                  # Helper functions
│       └── openai.js          # OpenAI integration
├── Frontend/                   # Client-side application
│   ├── src/
│   │   ├── App.jsx            # Main React component
│   │   ├── components/        # React components
│   │   │   ├── ChatWindow.jsx # Chat interface
│   │   │   ├── Sidebar.jsx    # Navigation sidebar
│   │   │   ├── Chat.jsx       # Message display
│   │   │   └── UnifiedAuth.jsx # Authentication
│   │   ├── contexts/          # State management
│   │   │   └── MyContext.jsx  # Global state
│   │   └── assets/            # Static resources
│   └── public/                # Static assets</div>

            <h3>🔄 Data Flow Architecture</h3>
            <p><strong>1. User Input:</strong> React captures user message and validates input</p>
            <p><strong>2. API Request:</strong> Express.js processes request with JWT validation</p>
            <p><strong>3. AI Processing:</strong> OpenAI API generates intelligent responses</p>
            <p><strong>4. Data Storage:</strong> MongoDB persists conversation threads</p>
            <p><strong>5. Real-time Updates:</strong> React updates UI with streaming responses</p>
        </div>

        <div class="section">
            <h2>📊 Performance Metrics & Achievements</h2>
            <div class="metrics-grid">
                <div class="metric-card">
                    <div class="number">1,200+</div>
                    <div class="label">Lines of Code</div>
                </div>
                <div class="metric-card">
                    <div class="number">15+</div>
                    <div class="label">Technologies Used</div>
                </div>
                <div class="metric-card">
                    <div class="number">8</div>
                    <div class="label">API Endpoints</div>
                </div>
                <div class="metric-card">
                    <div class="number">100%</div>
                    <div class="label">Mobile Responsive</div>
                </div>
            </div>

            <h3>🏆 Technical Accomplishments</h3>
            <div class="feature-grid">
                <div class="feature-item">
                    <strong>⚡ Real-time Communication</strong>
                    <p>Implemented streaming AI responses with sub-2 second latency for seamless user experience and natural conversation flow.</p>
                </div>
                <div class="feature-item">
                    <strong>🚀 Scalable Architecture</strong>
                    <p>Modular MERN stack design supporting horizontal scaling, efficient database queries, and optimized API performance.</p>
                </div>
                <div class="feature-item">
                    <strong>🔒 Security Standards</strong>
                    <p>Industry-standard authentication with JWT tokens, bcrypt encryption, and comprehensive input validation systems.</p>
                </div>
                <div class="feature-item">
                    <strong>📱 Cross-platform Support</strong>
                    <p>Fully responsive design delivering consistent experience across desktop, tablet, and mobile devices with touch optimization.</p>
                </div>
                <div class="feature-item">
                    <strong>🤖 Advanced AI Integration</strong>
                    <p>Seamless OpenAI GPT model integration with context preservation, conversation threading, and intelligent response handling.</p>
                </div>
                <div class="feature-item">
                    <strong>🎨 Professional UI/UX</strong>
                    <p>Modern interface design inspired by ChatGPT with smooth animations, intuitive navigation, and accessibility features.</p>
                </div>
            </div>
        </div>

        <div class="skills-section">
            <h2>🎓 Skills Demonstrated</h2>
            <div class="skills-grid">
                <div class="skill-card">
                    <h4>Frontend Development</h4>
                    <ul>
                        <li>React 19 with Hooks and Context API</li>
                        <li>Responsive CSS3 with Grid and Flexbox</li>
                        <li>Component-based architecture</li>
                        <li>State management patterns</li>
                        <li>Performance optimization</li>
                        <li>Mobile-first design principles</li>
                    </ul>
                </div>
                <div class="skill-card">
                    <h4>Backend Engineering</h4>
                    <ul>
                        <li>Node.js and Express.js development</li>
                        <li>RESTful API design and implementation</li>
                        <li>MongoDB database design and optimization</li>
                        <li>JWT authentication and security</li>
                        <li>Middleware development and integration</li>
                        <li>External API integration (OpenAI)</li>
                    </ul>
                </div>
                <div class="skill-card">
                    <h4>Modern Development Practices</h4>
                    <ul>
                        <li>Full-stack MERN development</li>
                        <li>Git version control and collaboration</li>
                        <li>Environment configuration and deployment</li>
                        <li>Error handling and debugging</li>
                        <li>Code organization and modularity</li>
                        <li>Documentation and best practices</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>🔮 Future Enhancements</h2>
            <div class="feature-grid">
                <div class="feature-item">
                    <strong>🌍 Multi-language Support</strong>
                    <p>Implement internationalization with support for multiple languages and localized AI responses for global user base.</p>
                </div>
                <div class="feature-item">
                    <strong>🎨 Theme Customization</strong>
                    <p>Add dark/light mode toggle with custom theme options, user preferences, and personalized interface settings.</p>
                </div>
                <div class="feature-item">
                    <strong>📁 File Upload Support</strong>
                    <p>Enable document and image uploads with AI analysis capabilities for enhanced conversation context and productivity.</p>
                </div>
                <div class="feature-item">
                    <strong>🔍 Advanced Search</strong>
                    <p>Implement conversation search functionality with filtering, tagging, and intelligent content discovery features.</p>
                </div>
                <div class="feature-item">
                    <strong>👥 Collaboration Features</strong>
                    <p>Add shared conversations, team workspaces, and collaborative AI assistance for group productivity and teamwork.</p>
                </div>
                <div class="feature-item">
                    <strong>📊 Analytics Dashboard</strong>
                    <p>Develop usage analytics, conversation insights, and performance metrics for users and administrators.</p>
                </div>
            </div>
        </div>

        <div class="contact-section">
            <h3>👨‍💻 Developer Information</h3>
            
            <div class="developer-profile">
                <div class="profile-avatar">RK</div>
                <div class="profile-info">
                    <h4>Ritesh Kumar</h4>
                    <p>Full-Stack Developer & Software Engineer</p>
                </div>
            </div>
            
            <div class="contact-links">
                <div class="contact-link">
                    <span class="contact-link-icon">📧</span>
                    <strong>Email</strong>
                    <a href="mailto:2200030320@kluniversity.in">2200030320@kluniversity.in</a>
                </div>
                <div class="contact-link">
                    <span class="contact-link-icon">🐙</span>
                    <strong>GitHub</strong>
                    <a href="https://github.com/Ritesh0829" target="_blank">github.com/Ritesh0829</a>
                </div>
                <div class="contact-link">
                    <span class="contact-link-icon">💼</span>
                    <strong>LinkedIn</strong>
                    <a href="https://linkedin.com/in/ritesh0829" target="_blank">linkedin.com/in/ritesh0829</a>
                </div>
                <div class="contact-link">
                    <span class="contact-link-icon">🔗</span>
                    <strong>Project Repository</strong>
                    <a href="https://github.com/Ritesh0829/ChatEase" target="_blank">ChatEase Repository</a>
                </div>
            </div>
        </div>

        <div class="footer">
            <p class="footer-main">📈 This project demonstrates mastery of modern full-stack development, AI integration, and contemporary software engineering practices.</p>

            <p class="footer-secondary">🚀 Built with cutting-edge technologies including React, Node.js, OpenAI API, and MongoDB, this application showcases advanced real-time communication capabilities and secure user authentication systems.</p>
            
            <p><strong>© 2025 Ritesh Kumar • Full-Stack Developer • ChatEase Portfolio Project</strong></p>
        </div>
    </div>
</body>
</html>
    `;
    
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    
    // Trigger print dialog after content loads
    printWindow.onload = function() {
      setTimeout(() => {
        printWindow.print();
        setDownloadStatus('PDF download ready!');
        setTimeout(() => setDownloadStatus(''), 3000);
      }, 1000);
    };
  };

  return (
    <div className="documentation-overlay">
      <div className="documentation-container">
        <div className="documentation-header">
          <div className="header-content">
            <h1>🤖 ChatEase Documentation</h1>
            <p className="header-subtitle">Professional AI Chat Application - Technical Documentation</p>
            <div className="header-actions">
              <button 
                className="download-btn" 
                onClick={downloadDocumentation}
                disabled={downloadStatus.includes('Generating')}
              >
                {downloadStatus || '📄 Download PDF'}
              </button>
              <button className="close-btn" onClick={onClose}>✕ Close</button>
            </div>
          </div>
        </div>

        <div className="documentation-content">
          <div className="doc-section">
            <h2>📋 Project Overview</h2>
            <div className="overview-grid">
              <div className="overview-card">
                <div className="card-icon">🤖</div>
                <h3>ChatEase - AI Chat Application</h3>
                <p>A sophisticated full-stack ChatGPT-like application built with the MERN stack, providing seamless AI conversations, user authentication, and modern interface design.</p>
              </div>
            </div>
            
            <div className="project-stats">
              <div className="stat">
                <div className="stat-number">1,200+</div>
                <div className="stat-label">Lines of Code</div>
              </div>
              <div className="stat">
                <div className="stat-number">15+</div>
                <div className="stat-label">Technologies Used</div>
              </div>
              <div className="stat">
                <div className="stat-number">8</div>
                <div className="stat-label">API Endpoints</div>
              </div>
              <div className="stat">
                <div className="stat-number">100%</div>
                <div className="stat-label">Mobile Responsive</div>
              </div>
            </div>
          </div>

          <div className="doc-section">
            <h2>🛠️ Technology Stack</h2>
            <div className="tech-stack-grid">
              <div className="tech-category">
                <h3>Frontend Technologies</h3>
                <div className="tech-badges">
                  <span className="tech-badge">React 19</span>
                  <span className="tech-badge">Vite</span>
                  <span className="tech-badge">Context API</span>
                  <span className="tech-badge">CSS3</span>
                  <span className="tech-badge">Font Awesome</span>
                </div>
              </div>
              <div className="tech-category">
                <h3>Backend Technologies</h3>
                <div className="tech-badges">
                  <span className="tech-badge">Node.js</span>
                  <span className="tech-badge">Express.js</span>
                  <span className="tech-badge">MongoDB</span>
                  <span className="tech-badge">Mongoose</span>
                  <span className="tech-badge">JWT</span>
                  <span className="tech-badge">bcrypt</span>
                </div>
              </div>
              <div className="tech-category">
                <h3>AI Integration</h3>
                <div className="tech-badges">
                  <span className="tech-badge">OpenAI API</span>
                  <span className="tech-badge">GPT Models</span>
                  <span className="tech-badge">Real-time Streaming</span>
                </div>
              </div>
            </div>
          </div>

          <div className="doc-section">
            <h2>🏗️ System Architecture</h2>
            <div className="architecture-diagram">
              <div className="architecture-code">
                <pre>{`ChatEase/
├── Backend/                     # Server-side application
│   ├── server.js               # Main Express server
│   ├── models/                 # Database schemas  
│   │   ├── User.js            # User data model
│   │   └── Thread.js          # Chat thread model
│   ├── routes/                 # API endpoints
│   │   └── chat.js            # Chat API routes  
│   └── utils/                  # Helper functions
│       └── openai.js          # OpenAI integration
├── Frontend/                   # Client-side application
│   ├── src/
│   │   ├── App.jsx            # Main React component
│   │   ├── components/        # React components
│   │   │   ├── ChatWindow.jsx # Chat interface
│   │   │   ├── Sidebar.jsx    # Navigation sidebar
│   │   │   ├── Chat.jsx       # Message display
│   │   │   └── UnifiedAuth.jsx # Authentication
│   │   ├── contexts/          # State management
│   │   │   └── MyContext.jsx  # Global state
│   │   └── assets/            # Static resources
│   └── public/                # Static assets`}</pre>
              </div>
            </div>
          </div>

          <div className="doc-section">
            <h2>✨ Key Features</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🤖</div>
                <h3>Advanced AI Integration</h3>
                <p>Real-time conversations using OpenAI GPT models with streaming responses and context-aware interactions.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🔐</div>
                <h3>Enterprise Security</h3>
                <p>JWT-based authentication with bcrypt password hashing and secure session management.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">💬</div>
                <h3>Smart Thread Management</h3>
                <p>Thread-based conversation organization with persistent chat history and intuitive management.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🎨</div>
                <h3>Modern User Interface</h3>
                <p>ChatGPT-inspired responsive design with smooth animations and mobile optimization.</p>
              </div>
            </div>
          </div>

          <div className="doc-section">
            <h2>🏆 Technical Achievements</h2>
            <div className="achievements-grid">
              <div className="achievement-item">
                <div className="achievement-icon">⚡</div>
                <h3>Real-time Communication</h3>
                <p>Implemented streaming AI responses with sub-2 second latency for seamless user experience.</p>
              </div>
              <div className="achievement-item">
                <div className="achievement-icon">🚀</div>
                <h3>Scalable Architecture</h3>
                <p>Modular MERN stack design supporting horizontal scaling and optimized performance.</p>
              </div>
              <div className="achievement-item">
                <div className="achievement-icon">🔒</div>
                <h3>Security Standards</h3>
                <p>Industry-standard authentication with comprehensive security measures and data protection.</p>
              </div>
              <div className="achievement-item">
                <div className="achievement-icon">📱</div>
                <h3>Cross-platform Support</h3>
                <p>Fully responsive design delivering consistent experience across all device types.</p>
              </div>
            </div>
          </div>

          <div className="doc-section">
            <h2>👨‍💻 Developer Contact</h2>
            <div className="contact-info">
              <div className="developer-card">
                <div className="developer-avatar">RK</div>
                <div className="developer-details">
                  <h3>Ritesh Kumar</h3>
                  <p>Full-Stack Developer & Software Engineer</p>
                  <div className="contact-links">
                    <a href="mailto:2200030320@kluniversity.in">📧 Email</a>
                    <a href="https://github.com/Ritesh0829" target="_blank">🐙 GitHub</a>
                    <a href="https://linkedin.com/in/ritesh0829" target="_blank">💼 LinkedIn</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="documentation-footer">
          <p>© 2025 Ritesh Kumar • ChatEase - AI Chat Application • Built with ❤️ using MERN Stack</p>
        </div>
      </div>
    </div>
  );
}
