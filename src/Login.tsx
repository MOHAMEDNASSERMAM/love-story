import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'YS' && password === '2522023') {
      navigate('/home');
    } else {
      setError('بيانات الدخول غير صحيحة، حاول مجدداً يا حبيبي');
    }
  };

  return (
    <div className="login-container">
      <div className="floating-hearts">
        <div className="heart">❤️</div>
        <div className="heart">💖</div>
        <div className="heart">💘</div>
        <div className="heart">💕</div>
        <div className="heart">💗</div>
        <div className="heart">💓</div>
      </div>
      <div className="login-box">
        <h1>قصة حبنا</h1>
        <p className="subtitle">سجل دخول لتبدأ حكايتنا</p>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="login-btn">
            دخول لقلبي
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
