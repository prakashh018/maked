import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTheme } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Auth
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';

// Dashboard (protected)
import Profile from './pages/profile/Profile';
import Dashboard from './pages/dashboard/Dashboard';
import Weather from './pages/weather/Weather';
import CropAdvisory from './pages/crop/CropAdvisory';
import DiseaseDetection from './pages/disease/DiseaseDetection';
import MarketPrices from './pages/market/MarketPrices';
import EquipmentBooking from './pages/equipment/EquipmentBooking';
import Community from './pages/community/Community';

// Public Pages
import LandingPage from './pages/landing/LandingPage';
import AboutPage from './pages/landing/AboutPage';
import FeaturesPage from './pages/landing/FeaturesPage';
import CropInfoPage from './pages/landing/CropInfoPage';
import DiseasePage from './pages/landing/DiseasePage';
import FarmerGuidePage from './pages/landing/FarmerGuidePage';

function App() {
  const { isDarkMode } = useTheme();

  return (
    <Router>
      <AuthProvider>
        <div className={`min-h-screen bg-background text-textPrimary transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
          <Routes>

            {/* ── Public Pages ── */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/crop-info" element={<CropInfoPage />} />
            <Route path="/disease-info" element={<DiseasePage />} />
            <Route path="/farmer-guide" element={<FarmerGuidePage />} />

            {/* ── Auth Pages ── */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* ── Protected Dashboard ── */}
            <Route path="/dashboard" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
              <Route index element={<Dashboard />} />
              <Route path="weather" element={<Weather />} />
              <Route path="crop" element={<CropAdvisory />} />
              <Route path="disease" element={<DiseaseDetection />} />
              <Route path="market" element={<MarketPrices />} />
              <Route path="equipment" element={<EquipmentBooking />} />
              <Route path="community" element={<Community />} />
              <Route path="settings" element={<Profile />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
