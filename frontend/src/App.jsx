import HomePage from './pages/HomePage';
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import WorkoutCreatePage from './pages/WorkoutCreatePage';
import ProgressPage from './pages/ProgressPage';
import SummaryPage from './pages/SummaryPage';
import { WorkoutsPage, ActivityPage, HealthPage, GoalsPage } from './pages/TrackerPages';
import Layout from './components/Layout';
const Home = () => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  return isAuthenticated ? <DashboardPage /> : <HomePage />;
};

const App = () => {
    return (<AuthProvider>
      <Layout>
        <Routes>
          <Route path="/login" element={<LoginPage />}/>
          <Route path="/register" element={<RegisterPage />}/>

          <Route path="/" element={<Home />} />
          <Route path="/workouts/new" element={<ProtectedRoute>
                <WorkoutCreatePage />
              </ProtectedRoute>}/>
          <Route path="/workouts" element={<ProtectedRoute><WorkoutsPage /></ProtectedRoute>}/>
          <Route path="/activity" element={<ProtectedRoute><ActivityPage /></ProtectedRoute>}/>
          <Route path="/health" element={<ProtectedRoute><HealthPage /></ProtectedRoute>}/>
          <Route path="/goals" element={<ProtectedRoute><GoalsPage /></ProtectedRoute>}/>
          <Route path="/progress" element={<ProtectedRoute>
                <ProgressPage />
              </ProtectedRoute>}/>
          <Route path="/summary" element={<ProtectedRoute>
                <SummaryPage />
              </ProtectedRoute>}/>
          <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes>
      </Layout>
    </AuthProvider>);
};
export default App;
