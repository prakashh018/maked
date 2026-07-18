import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import BottomNav from '../components/BottomNav';
import { useTheme } from '../contexts/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';
import { GiSprout } from 'react-icons/gi';
import { useTranslation } from 'react-i18next';
import VoiceAssistant from '../components/VoiceAssistant';

const pageTitles = {
  '/dashboard':           'Dashboard',
  '/dashboard/weather':   'Weather Forecast',
  '/dashboard/crop':      'AI Crop Advisory',
  '/dashboard/disease':   'Disease Detection',
  '/dashboard/market':    'Market Prices',
  '/dashboard/equipment': 'Equipment Booking',
  '/dashboard/community': 'Farmer Community',
  '/dashboard/settings':  'Settings & Profile',
};

const MainLayout = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { i18n } = useTranslation();
  const location = useLocation();

  const currentTitle = pageTitles[location.pathname] ?? 'SmartCrop';

  const handleLanguageChange = (e) => i18n.changeLanguage(e.target.value);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-gray-950 transition-colors duration-300">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ── Header ── */}
        <header className="flex-shrink-0 bg-white dark:bg-gray-900 border-b border-slate-100 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
          {/* Left: mobile brand + page title */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 md:hidden">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow">
                <GiSprout className="text-white text-sm" />
              </div>
            </Link>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                {currentTitle}
              </h1>
              <p className="text-xs text-gray-400 hidden md:block">SmartCrop AI Platform</p>
            </div>
          </div>

          {/* Right: language + theme */}
          <div className="flex items-center gap-3">
            <select
              value={i18n.language}
              onChange={handleLanguageChange}
              className="bg-slate-100 dark:bg-gray-800 border border-slate-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-1 focus:ring-emerald-500 outline-none transition-colors"
            >
              <option value="en">English</option>
              <option value="ta">Tamil</option>
              <option value="hi">Hindi</option>
            </select>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <FiSun size={17} /> : <FiMoon size={17} />}
            </button>
          </div>
        </header>

        {/* ── Page Content ── */}
        <main className="flex-1 overflow-y-auto p-5 md:p-8 pb-24 md:pb-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      <BottomNav />
      <VoiceAssistant />
    </div>
  );
};

export default MainLayout;
