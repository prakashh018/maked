import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FiHome, FiCloud, FiActivity, FiSettings,
  FiTrendingUp, FiTruck, FiUsers, FiArrowLeft, FiLogOut
} from 'react-icons/fi';
import { GiSprout, GiWheat } from 'react-icons/gi';
import { MdOutlineDashboard } from 'react-icons/md';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const navItems = [
  { key: 'dashboard',        path: '/dashboard',           icon: <MdOutlineDashboard size={19} />, label: 'Dashboard' },
  { key: 'weather',          path: '/dashboard/weather',   icon: <FiCloud size={17} />,            label: 'Weather' },
  { key: 'cropAdvisory',     path: '/dashboard/crop',      icon: <GiSprout size={18} />,           label: 'Crop Advisory' },
  { key: 'diseaseDetection', path: '/dashboard/disease',   icon: <FiActivity size={17} />,         label: 'Disease Detection' },
  { key: 'marketPrices',     path: '/dashboard/market',    icon: <FiTrendingUp size={17} />,       label: 'Market Prices' },
  { key: 'equipmentBooking', path: '/dashboard/equipment', icon: <FiTruck size={17} />,            label: 'Equipment' },
  { key: 'community',        path: '/dashboard/community', icon: <FiUsers size={17} />,            label: 'Community' },
  { key: 'settings',         path: '/dashboard/settings',  icon: <FiSettings size={17} />,         label: 'Settings' },
];

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try { await logout(); } catch (_) {}
    navigate('/');
  };

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen bg-white dark:bg-gray-900 border-r border-slate-100 dark:border-gray-800 shadow-sm transition-colors duration-300 flex-shrink-0">

      {/* Brand */}
      <div className="p-5 flex items-center gap-3 border-b border-slate-100 dark:border-gray-800">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
          <GiSprout className="text-white text-lg" />
        </div>
        <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 select-none">
          SmartCrop
        </span>
      </div>

      {/* Back to Home */}
      <div className="px-4 pt-4">
        <Link to="/"
          className="flex items-center gap-2.5 w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-500 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-800 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-100 dark:border-gray-700 transition-all group">
          <FiArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to Home
        </Link>
      </div>

      {/* Divider */}
      <div className="mx-5 my-4 border-t border-slate-100 dark:border-gray-800" />

      {/* Nav label */}
      <p className="px-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Navigation</p>

      {/* Nav items */}
      <nav className="flex-1 px-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-150 text-sm font-medium ${
                isActive
                  ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-semibold'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-gray-200'
              }`
            }
          >
            <span className="text-current">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom: Logout */}
      <div className="p-4 border-t border-slate-100 dark:border-gray-800">
        <button onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
          <FiLogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
