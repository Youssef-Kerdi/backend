import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import LoginForm from './LoginForm';

function Login() {
  const { user, logout } = useAuth();

  return (
    <div className="page login">
      {user ? (
        <div>
          <h2>Welcome, {user.username}!</h2>
          <button className="btn" onClick={logout}>
            Logout
          </button>
        </div>
      ) : (
        <LoginForm />
      )}
    </div>
  );
}

export default Login;
