import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
const LoginPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const state = location.state ?? {};
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);
        const result = await login(username.trim(), password);
        setLoading(false);
        if (!result.ok) {
            setError(result.error ?? 'Invalid credentials.');
            return;
        }
        const redirectTo = state.from?.pathname ?? '/';
        navigate(redirectTo, { replace: true });
    };
    return (<div className="login-card">
      <div className="stack-lg">
        <div className="stack-sm">
          <h1 className="login-title">Welcome back</h1>
          <p className="login-subtitle">
            Sign in to track your workouts, activity, and health trends.
          </p>
        </div>

        {error && (<div className="alert alert-error" role="alert">
            {error}
          </div>)}

        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label" htmlFor="username">
                Username
              </label>
              <input id="username" className="form-input" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required/>
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <input id="password" className="form-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required/>
            </div>
          </div>

          <div className="justify-between">
            <button className="btn" type="submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
            <button className="btn-secondary btn" type="button" onClick={() => navigate('/register')}>
              Create account
            </button>
          </div>
        </form>

        <p className="text-xs text-muted">
          Having trouble? Make sure your account is created in the Django backend and your
          credentials are correct.
        </p>
      </div>
    </div>);
};
export default LoginPage;
