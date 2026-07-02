import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginProps {
  onLogin: (user: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock Authentication Logic
    if (username === 'admin' && password === 'password') {
      onLogin({ id: 1, username: 'admin', role: 'PROGRAM_HEAD', name: 'Program Head' });
      navigate('/dashboard');
    } else if (username === 'teacher1' && password === 'password') {
      onLogin({ id: 2, username: 'teacher1', role: 'TEACHER', name: 'Alice Johnson' });
      navigate('/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="login-container">
      <div className="glass-panel login-box">
        <div className="login-logo">Class Scheduler</div>
        <p className="text-secondary mb-4">Please sign in to your account</p>
        
        {error && <div className="alert alert-danger p-2">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="mb-3 text-start">
            <label className="form-label text-secondary">Username</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. admin or teacher1" 
              value={username}
              onChange={e => setUsername(e.target.value)}
              required 
            />
          </div>
          <div className="mb-4 text-start">
            <label className="form-label text-secondary">Password</label>
            <input 
              type="password" 
              className="form-control" 
              placeholder="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 py-2">Sign In</button>
        </form>

        <div className="mt-4 text-secondary" style={{fontSize: '0.85rem'}}>
          <p>Demo Accounts:<br/>Program Head: <b>admin</b> / <b>password</b><br/>Teacher: <b>teacher1</b> / <b>password</b></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
