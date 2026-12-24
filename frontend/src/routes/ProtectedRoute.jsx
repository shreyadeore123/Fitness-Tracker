import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();
    if (loading) {
        return (<div className="login-shell">
        <div className="login-card">
          <div className="stack-sm">
            <div className="login-title">Loading your workspace…</div>
            <p className="login-subtitle">Please wait a moment.</p>
          </div>
        </div>
      </div>);
    }
    if (!isAuthenticated) {
        return <Navigate to="/login" replace state={{ from: location }}/>;
    }
    return children;
};
export default ProtectedRoute;
