import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PublicDashboard from './pages/PublicDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLogin from './pages/admin/AdminLogin';
import AdminMembers from './pages/admin/AdminMembers';
import AdminPayments from './pages/admin/AdminPayments';
import Layout from './components/Layout';
import AdminLayout from './components/AdminLayout';
import { YearProvider } from './context/YearContext';

// Simple Auth Guard pour l'admin
const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('adminToken');
    return token ? children : <Navigate to="/admin/login" />;
};

function App() {
    return (
        <YearProvider>
            <Router>
                <Routes>
                    {/* Espace Public */}
                    <Route path="/" element={<Layout />}>
                        <Route index element={<PublicDashboard />} />
                    </Route>

                    {/* Espace Admin Login */}
                    <Route path="/admin/login" element={<AdminLogin />} />

                    {/* Espace Admin Protégé */}
                    <Route path="/admin" element={
                        <PrivateRoute>
                            <AdminLayout />
                        </PrivateRoute>
                    }>
                        <Route index element={<AdminDashboard />} />
                        <Route path="membres" element={<AdminMembers />} />
                        <Route path="paiements" element={<AdminPayments />} />
                    </Route>
                </Routes>
            </Router>
        </YearProvider>
    );
}

export default App;
