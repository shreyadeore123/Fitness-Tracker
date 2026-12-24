
import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register';

  const navItems = [
    { label: 'Dashboard', path: '/', icon: '▦', end: true },
    { label: 'Workouts', path: '/workouts', icon: '✦' },
    { label: 'Activity', path: '/activity', icon: '◷' },
    { label: 'Health', path: '/health', icon: '♡' },
    { label: 'Goals', path: '/goals', icon: '◎' },
    { label: 'Progress', path: '/progress', icon: '↗' },
    { label: 'Summary', path: '/summary', icon: '▤' },
  ];

  if (isAuthPage) {
    return (
      <div className="auth-layout">
        <div className="auth-brand">
          <div className="brand-logo">F</div>
          <span>Fitness Tracker</span>
        </div>
        <main className="auth-main">{children}</main>
        <footer className="auth-footer">
          Your daily health companion
        </footer>
      </div>
    );
  }

  return (
    <div className="app-shell">
      {isAuthenticated && (
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="brand-logo">F</div>
            <div>
              <div className="brand-text">Fitness Tracker</div>
              <div className="brand-subtitle">HEALTH & FITNESS</div>
            </div>
          </div>

          <div className="sidebar-section-label">MENU</div>

          <nav className="sidebar-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  isActive ? 'sidebar-link active' : 'sidebar-link'
                }
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="sidebar-bottom">
            <div className="sidebar-tip">
              <div className="tip-icon">✦</div>
              <strong>Stay consistent!</strong>
              <p>Small steps every day lead to big results.</p>
            </div>

            <button
              type="button"
              className="sidebar-logout"
              onClick={handleLogout}
            >
              <span>↪</span> Logout
            </button>
          </div>
        </aside>
      )}

      <div className="main-area">
        <header className="topbar">
          <div>
            <div className="topbar-title">
              {isAuthenticated ? 'Fitness Dashboard' : 'Fitness Tracker'}
            </div>
            <div className="topbar-subtitle">
              Your daily health companion
            </div>
          </div>

          {!isAuthenticated && (
            <div className="topbar-auth-links">
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register" className="topbar-signup">
                Sign up
              </NavLink>
            </div>
          )}
        </header>

        <main className="main">
          <div className="main-inner">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
