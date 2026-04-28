/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import TaskDetail from './pages/TaskDetail';
import PostTask from './pages/PostTask';
import Onboarding from './pages/Onboarding';
import CustomerDashboard from './pages/customer/Dashboard';
import CustomerProfile from './pages/customer/Profile';
import CustomerNotifications from './pages/customer/Notifications';
import ManageAddresses from './pages/customer/ManageAddresses';
import WorkerDashboard from './pages/worker/Dashboard';
import WorkerJobs from './pages/worker/Jobs';
import WorkerEarnings from './pages/worker/Earnings';
import WorkerProfile from './pages/worker/Profile';

import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/admin/Dashboard';
import AdminUserList from './pages/admin/UserList';
import AdminConnections from './pages/admin/Connections';

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const isOnboarding = location.pathname === '/onboarding' || location.pathname === '/admin-login';
  const userType = localStorage.getItem('userType');

  useEffect(() => {
    const hasOnboarded = localStorage.getItem('onboarded');
    if (!hasOnboarded && location.pathname !== '/onboarding' && location.pathname !== '/admin-login') {
      navigate('/onboarding');
    } else if (hasOnboarded && location.pathname === '/') {
      if (userType === 'worker') {
        navigate('/worker/dashboard');
      } else if (userType === 'admin') {
        navigate('/admin/dashboard');
      } else if (userType === 'customer') {
        navigate('/customer/dashboard');
      }
    }
  }, [location.pathname, navigate, userType]);

  return (
    <div className="mobile-frame w-full h-full sm:h-[800px] overflow-y-auto relative bg-[#F8F8F8]">
      <main className={!isOnboarding ? "pb-[80px]" : ""}>
        <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/customer/dashboard" element={<CustomerDashboard />} />
            <Route path="/tasks" element={<Marketplace />} />
            <Route path="/tasks/:id" element={<TaskDetail />} />
            <Route path="/post" element={<PostTask />} />
            <Route path="/profile" element={<CustomerProfile />} />
            <Route path="/notifications" element={<CustomerNotifications />} />
            <Route path="/manage-addresses" element={<ManageAddresses />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            
            {/* Worker Routes */}
            <Route path="/worker/dashboard" element={<WorkerDashboard />} />
            <Route path="/worker/jobs" element={<WorkerJobs />} />
            <Route path="/worker/earnings" element={<WorkerEarnings />} />
            <Route path="/worker/profile" element={<WorkerProfile />} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUserList />} />
            <Route path="/admin/connections" element={<AdminConnections />} />
          </Routes>
        </AnimatePresence>
      </main>
      {!isOnboarding && <Navbar />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-200 flex justify-center py-0 sm:py-8">
        <AppContent />
      </div>
    </Router>
  );
}
