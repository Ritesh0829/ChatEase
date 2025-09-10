import React, { useState } from 'react';
import './UnifiedAuth.css';
import Documentation from './Documentation';

export default function UnifiedAuth({ onSignIn }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showDocumentation, setShowDocumentation] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (isSignUp) {
        // Validation for sign up
        if (!formData.name || !formData.email || !formData.password) {
          setError('All fields are required');
          setLoading(false);
          return;
        }
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters');
          setLoading(false);
          return;
        }

        const res = await fetch('http://localhost:8080/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password
          })
        });
        
        const data = await res.json();
        if (res.ok) {
          setSuccess('Account created successfully! Please sign in.');
          setFormData({ name: '', email: '', password: '', confirmPassword: '' });
          setTimeout(() => {
            setIsSignUp(false);
            setSuccess('');
          }, 2000);
        } else {
          setError(data.error || 'Sign up failed');
        }
      } else {
        // Sign In
        if (!formData.email || !formData.password) {
          setError('Email and password are required');
          setLoading(false);
          return;
        }

        const res = await fetch('http://localhost:8080/api/auth/signin', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        });
        
        const data = await res.json();
        if (res.ok) {
          localStorage.setItem('token', data.token);
          onSignIn(data.user);
        } else {
          setError(data.error || 'Sign in failed');
        }
      }
    } catch (err) {
      setError('Server error. Please try again.');
    }
    setLoading(false);
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    setError('');
    setSuccess('');
  };

  if (showDocumentation) {
    return <Documentation onClose={() => setShowDocumentation(false)} />;
  }

  return (
    <div className="auth-container">
      <div className="auth-background">
        <div className="auth-card">
          <div className="auth-header">
            <div className="logo">
              <h1>ChatEase</h1>
              <span className="logo-icon">🤖</span>
            </div>
            <p className="welcome-text">
              {isSignUp ? 'Create your account' : 'Welcome back'}
            </p>
          </div>

          <div className="auth-tabs">
            <button 
              className={`tab ${!isSignUp ? 'active' : ''}`}
              onClick={() => !isSignUp || toggleMode()}
              type="button"
            >
              Sign In
            </button>
            <button 
              className={`tab ${isSignUp ? 'active' : ''}`}
              onClick={() => isSignUp || toggleMode()}
              type="button"
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {isSignUp && (
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  required={isSignUp}
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                required
              />
            </div>

            {isSignUp && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm your password"
                  required={isSignUp}
                />
              </div>
            )}

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading}
            >
              {loading ? (
                <span className="loading-spinner">⏳</span>
              ) : (
                isSignUp ? 'Create Account' : 'Sign In'
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button 
                className="link-btn" 
                onClick={toggleMode}
                type="button"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
            
            <div className="documentation-link">
              <button 
                className="doc-btn" 
                onClick={() => setShowDocumentation(true)}
                type="button"
              >
                <i className="fa-solid fa-book"></i>
                View Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
