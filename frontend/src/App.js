import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './styles/theme';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ForgotPassword from './components/Auth/ForgotPassword';
import ResetPassword from './components/Auth/ResetPassword';
import Home from './components/AppPages/Home';
import Income from './components/AppPages/Income';
import Team from './components/AppPages/Team';
import Share from './components/AppPages/Share';
import My from './components/AppPages/My';
import UserDashboard from './components/AppPages/UserDashboard';
import ProtectedRoute from './components/ProtectedRoute';

// Component to handle popup reset on logout
const PopupHandler = () => {
  const location = useLocation();

  useEffect(() => {
    // Reset popup when user goes to login page (on logout)
    if (location.pathname === '/login') {
      sessionStorage.removeItem('loginPopupShown');
    }
  }, [location.pathname]);

  return null;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="App">
          <PopupHandler />
          <Routes>
            {/* Redirect based on authentication */}
            <Route path="/" element={<Navigate to="/app/home" replace />} />
            
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            
            {/* Main App Routes - Protected */}
            <Route path="/app/home" element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } />
            <Route path="/app/income" element={
              <ProtectedRoute>
                <Income />
              </ProtectedRoute>
            } />
            <Route path="/app/team" element={
              <ProtectedRoute>
                <Team />
              </ProtectedRoute>
            } />
            <Route path="/app/share" element={
              <ProtectedRoute>
                <Share />
              </ProtectedRoute>
            } />
            <Route path="/app/my" element={
              <ProtectedRoute>
                <My />
              </ProtectedRoute>
            } />
            
            {/* User Dashboard Route - Protected */}
            <Route path="/user-dashboard" element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            } />

            {/* Catch all route - redirect to home */}
            <Route path="*" element={<Navigate to="/app/home" replace />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;