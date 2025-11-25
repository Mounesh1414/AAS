import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useNotification } from '../hooks/useNotification';
import '../styles/auth.css';

const AdminLogin = () => {
  const [email, setEmail] = useState('admin@test.com');
  const [password, setPassword] = useState('admin@123');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const { showError, showSuccess } = useNotification();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      showError('Please fill in all fields');
      return;
    }

    try {
      const response = await login(email, password);
      
      // Check if user is admin
      if (response?.user?.role?.toLowerCase() !== 'admin') {
        setError('Only administrators can access this portal');
        showError('Only administrators can access this portal');
        return;
      }

      showSuccess('Admin login successful!');
      navigate('/admin/dashboard');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Login failed. Please try again.';
      setError(errorMsg);
      showError(errorMsg);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <img src="/logo.svg" alt="digi_attend" className="auth-logo" />
            <h1>Admin Portal</h1>
            <p>Login as Administrator</p>
          </div>

          {error && (
            <div className="alert alert-error">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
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
              {loading ? 'Signing in...' : 'Sign In as Admin'}
            </button>
          </form>

          <div className="demo-credentials">
            <p><strong>Demo Admin Credentials:</strong></p>
            <p>Email: <code>admin@test.com</code></p>
            <p>Password: <code>admin@123</code></p>
          </div>

          <div className="auth-footer">
            <p>
              Are you an employee? <Link to="/user-login">Login here</Link>
            </p>
            <p>
              New admin? <Link to="/login">Back to Login</Link>
            </p>
          </div>
        </div>

        <div className="auth-illustration">
          <div className="illustration-content">
            <h2>Admin Control Panel</h2>
            <p>Manage attendance system efficiently</p>
            <div className="illustration-icon">
              🛡️
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
