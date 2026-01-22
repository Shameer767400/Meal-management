import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectRoute from './components/ProtectRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import MealBooking from './pages/MealBooking';
import RaiseTicket from './pages/RaiseTicket';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route element={<ProtectRoute />}>
            <Route path="/" element={
              <Layout>
                <ProtectRoute role="student" />
                <StudentDashboard /> 
                {/* Note: In a real app we might route conditionally based on role here or redirect */}
              </Layout>
            } />
             {/* Admin Dashboard Route override for Admin users */}
            <Route path="/admin" element={
              <Layout>
                <ProtectRoute role="admin" />
                <AdminDashboard />
              </Layout>
            } />
          </Route>

          {/* Specific Protected Routes */}
          <Route element={<Layout><ProtectRoute role="student" /><MealBooking /></Layout>} path="/book-meal" />
          <Route element={<Layout><ProtectRoute role="student" /><RaiseTicket /></Layout>} path="/raise-ticket" />
          
          {/* Handle root redirection based on role logic if needed, but for now simple structure */}
        </Routes>
      </AuthProvider>
    </Router>
  );
}

// Simple wrapper to handle Admin checking on index if needed, but simplified for clarity:
// Users should login -> redirected to / -> checks role -> if admin show admin dash?
// Let's refactor App loosely to allow dynamic dashboarding.

const AppEnhanced = () => {
    return (
        <Router>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route path="/" element={<Layout><DashboardDispatcher /></Layout>} />
                    
                    <Route path="/book-meal" element={<ProtectRoute role="student"><Layout><MealBooking /></Layout></ProtectRoute>} />
                    <Route path="/raise-ticket" element={<ProtectRoute role="student"><Layout><RaiseTicket /></Layout></ProtectRoute>} />
                </Routes>
            </AuthProvider>
        </Router>
    );
};

import { useAuth } from './context/AuthContext';
import { Navigate } from 'react-router-dom';

const DashboardDispatcher = () => {
    const { user, loading } = useAuth();
    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    
    return user.role === 'admin' ? <AdminDashboard /> : <StudentDashboard />;
};

export default AppEnhanced;
