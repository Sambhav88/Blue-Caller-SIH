import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Components
import Login from './components/Login';
import Register from './components/Register';
import CustomerDashboard from './components/Customer/CustomerDashboard';
import WorkerDashboard from './components/Worker/WorkerDashboard';
import AdminDashboard from './components/Admin/AdminDashboard';
import Navbar from './components/Navbar';

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, hasRole, loading } = useAuth();

  if (loading) {
    return <div className="d-flex justify-content-center mt-5">
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>;
  }

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && !hasRole(requiredRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

const AppContent = () => {
  const { isAuthenticated, hasRole } = useAuth();

  const getDashboardRoute = () => {
    if (hasRole('ADMIN')) return '/admin';
    if (hasRole('WORKER')) return '/worker';
    if (hasRole('CUSTOMER')) return '/customer';
    return '/login';
  };

  return (
    <Router>
      {isAuthenticated() && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/login" 
          element={isAuthenticated() ? <Navigate to={getDashboardRoute()} /> : <Login />} 
        />
        <Route 
          path="/register" 
          element={isAuthenticated() ? <Navigate to={getDashboardRoute()} /> : <Register />} 
        />

        {/* Protected Routes */}
        <Route 
          path="/customer/*" 
          element={
            <ProtectedRoute requiredRole="CUSTOMER">
              <CustomerDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/worker/*" 
          element={
            <ProtectedRoute requiredRole="WORKER">
              <WorkerDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Default Route */}
        <Route 
          path="/" 
          element={
            isAuthenticated() ? 
            <Navigate to={getDashboardRoute()} /> : 
            <Navigate to="/login" />
          } 
        />

        {/* Unauthorized Route */}
        <Route 
          path="/unauthorized" 
          element={
            <div className="container mt-5">
              <div className="alert alert-danger text-center">
                <h4>Unauthorized Access</h4>
                <p>You don't have permission to access this page.</p>
              </div>
            </div>
          } 
        />

        {/* 404 Route */}
        <Route 
          path="*" 
          element={
            <div className="container mt-5">
              <div className="alert alert-warning text-center">
                <h4>Page Not Found</h4>
                <p>The page you're looking for doesn't exist.</p>
              </div>
            </div>
          } 
        />
      </Routes>
    </Router>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;