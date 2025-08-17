import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AffiliateDashboard from './pages/AffiliateDashboard';
import ReferralTool from './pages/ReferralTool';
import EarningHistory from './pages/EarningHistory';
import { SearchProvider } from './contexts/SearchContext';

import './App.css';

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="app-content">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/affiliate" element={<AffiliateDashboard />} />
            <Route path="/referral-tool" element={<ReferralTool />} />
            <Route path="/earning-history" element={<EarningHistory />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <SearchProvider>
      <AppContent />
      <Toaster position="top-right" />
    </SearchProvider>
  );
}

export default App;
