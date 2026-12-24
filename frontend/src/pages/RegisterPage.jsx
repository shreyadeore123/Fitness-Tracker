import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
const RegisterPage = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState(null);
    const [fieldErrors, setFieldErrors] = useState(null);
    const [success, setSuccess] = useState(null);
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setFieldErrors(null);
        setSuccess(null);
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        setLoading(true);
        const result = await register({
            username: username.trim(),
            email: email.trim(),
            password,
        });
        setLoading(false);
        if (!result.ok) {
            setError(result.error ?? 'Unable to create account.');
            if (result.fieldErrors) {
                setFieldErrors(result.fieldErrors);
            }
            return;
        }
        setSuccess('Account created successfully. You can now sign in.');
        setTimeout(() => {
            navigate('/login', { replace: true });
        }, 1000);
    };
    const renderFieldError = (field) => {
        if (!fieldErrors || !fieldErrors[field]?.length)
            return null;
        return <div className="form-error">{fieldErrors[field].join(' ')}</div>;
    };
    return (<div className="login-card">
      <div className="stack-lg">
        <div className="stack-sm">
          <h1 className="login-title">Create your account</h1>
          <p className="login-subtitle">
            Set up a profile so we can personalize your fitness insights.
          </p>
        </div>

        {error && (<div className="alert alert-error" role="alert">
            {error}
          </div>)}
        {success && (<div className="alert alert-success" role="status">
            {success}
          </div>)}

        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-field">
              <label className="form-label" htmlFor="username">
                Username
              </label>
              <input id="username" className="form-input" value={username} onChange={(e) => setUsername(e.target.value)} required/>
              {renderFieldError('username')}
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="email">
                Email
              </label>
              <input id="email" className="form-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
              {renderFieldError('email')}
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <input id="password" className="form-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8}/>
              {renderFieldError('password')}
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="confirmPassword">
                Confirm password
              </label>
              <input id="confirmPassword" className="form-input" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required/>
            </div>
          </div>

          <div className="justify-between">
            <button className="btn" type="submit" disabled={loading}>
              {loading ? 'Creating account…' : 'Create account'}
            </button>
            <button className="btn-secondary btn" type="button" onClick={() => navigate('/login')}>
              Already have an account?
            </button>
          </div>
        </form>

        <p className="text-xs text-muted">
          Passwords are stored securely by the Django backend. This app never stores your password
          in the browser.
        </p>
      </div>
    </div>);
};
export default RegisterPage;
