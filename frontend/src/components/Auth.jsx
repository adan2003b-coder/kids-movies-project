import React, { useState } from 'react';
import axios from 'axios';
import '../css/Auth.css';
import { useNavigate } from 'react-router-dom';
import ResetPasswordModal from './ResetPassword'; // ✅ استدعاء المودال

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showResetModal, setShowResetModal] = useState(false); // ✅ إظهار المودال
  const navigate = useNavigate();

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const response = await axios.post('/auth/login', { email, password });

        localStorage.setItem('token', response.data.token);
        localStorage.setItem('role', response.data.role);
        localStorage.setItem("user", JSON.stringify({
          email: response.data.email,
          role: response.data.role,
          name: response.data.name,
          token: response.data.token
        }));

        onLogin(email);

        if (response.data.role === 'manager') {
          navigate('/HomeManager');
        } else {
          navigate('/HomeUser');
        }

      } else {
        await axios.post('/auth/signup', { name, email, password, role: 'user' });
        alert('Signup successful. Please log in.');
        setIsLogin(true);
      }

    } catch (err) {
      console.error('LOGIN ERROR:', err);

      if (
        err.response?.status === 403 &&
        err.response?.data?.toLowerCase().includes("reset")
      ) {
        setShowResetModal(true); // ✅ افتح المودال مباشرة
      } else {
        setError(err.response?.data || 'Something went wrong');
      }
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? 'Login' : 'Signup'}</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <>
            <label>Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </>
        )}
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{isLogin ? 'Login' : 'Signup'}</button>
      </form>

      <p
        onClick={toggleForm}
        style={{ cursor: 'pointer', color: 'blue', marginTop: '10px' }}
      >
        {isLogin ? "Don't have an account? Signup" : 'Already have an account? Login'}
      </p>

      {/* ✅ مودال Reset Password */}
      {showResetModal && (
        <ResetPasswordModal
          email={email}
          onClose={() => setShowResetModal(false)}
        />
      )}
    </div>
  );
}

export default Auth;
