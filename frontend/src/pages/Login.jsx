import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <img src="/logo.svg" alt="digi_attend" className="auth-logo" />
            <h1>Welcome Back</h1>
            <p>Login to digi_attend</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                disabled={loading}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                disabled={loading}
                className="form-input"
              />
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" disabled={loading} />
                Remember me
              </label>
              <a href="#forgot">Forgot password?</a>
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              className="btn-submit"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="demo-credentials">
            <p><strong>Demo Credentials:</strong></p>
            <p>Email: <code>admin@test.com</code></p>
            <p>Password: <code>admin@123</code></p>
          </div>

          <div className="auth-footer">
            <p>
              User? <Link to="/user-login">User login</Link>
            </p>
            <p>
              Admin? <Link to="/admin-login">Admin login</Link>
            </p>
            <p>Don't have an account? <Link to="/register">Register here</Link></p>
          </div>
        </div>

        <div className="auth-illustration">
          <div className="illustration-content">
            <h2>Smart Attendance</h2>
            <p>Track attendance efficiently with digi_attend</p>
            <div className="illustration-icon">
              📊
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
