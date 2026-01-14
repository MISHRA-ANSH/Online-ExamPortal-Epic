import React, { useState } from 'react';
import './LoginPage.css';

const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.username === 'admin' && formData.password === '12345') {
      onLogin(formData.username);
    } else {
      setError('Invalid username or password! (Try admin/12345)');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="ls-logo-big">EWT</div>
          <h2>Exam Portal Login</h2>
          <p>Enter your credentials to access the test</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Username</label>
            <input 
              type="text" 
              placeholder="Enter username"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              required 
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Enter password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required 
            />
          </div>

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="login-btn">Login Now</button>
        </form>
        
        <div className="login-footer">
          <p>Forgot password? Contact Administrator</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;