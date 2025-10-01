import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Dashboard } from './pages/Dashboard';
import { Register } from './pages/Register';
import { Login } from './pages/Login';
import { Loading } from './components/shared/Loading';
import NewbornPassport from './components/dashboard/NewbornPassport';

const AppRoutes: React.FC = () => {
  const { loading } = useAuth();

  if (loading) {
    return <Loading message="Initializing app..." />;
  }

  return (
    <Routes>
      <Route path="/" element={<NewbornPassport />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/passport" element={<NewbornPassport />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;