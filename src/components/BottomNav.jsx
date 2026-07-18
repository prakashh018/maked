import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { FiHome, FiCloud, FiActivity, FiTrendingUp, FiTruck, FiUsers, FiSettings, FiArrowLeft, FiLogOut } from 'react-icons/fi';
import { GiSprout } from 'react-icons/gi';
import { MdOutlineDashboard } from 'react-icons/md';
import { useAuth } from '../contexts/AuthContext';

const navItems = [
  { path: '/dashboard',           icon: <MdOutlineDashboard size={20} />, label: 'Dashboard' },
  { path: '/dashboard/weather',   icon: <FiCloud size={18} />,            label: 'Weather' },
  { path: '/dashboard/crop',      icon: <GiSprout size={20} />,           label: 'Crop Advisory' },
  { path: '/dashboard/disease',   icon: <FiActivity size={18} />,         label: 'Disease Detection' },
  { path: '/dashboard/market',    icon: <FiTrendingUp size={18} />,       label: 'Market Prices' },
  { path: '/dashboard/equipment', icon: <FiTruck size={18} />,            label: 'Equipment' },
  { path: '/dashboard/community', icon: <FiUsers size={18} />,            label: 'Community' },
  { path: '/dashboard/settings',  icon: <FiSettings size={18} />,         label: 'Settings' },
];

const BottomNav = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try { await logout(); } catch (_) {}
    navigate('/');
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-t border-slate-200 dark:border-gray-800 shadow-xl z-50">
      <div className="flex items-center h-16 overflow-x-auto scrollbar-hide">
        {/* Home link — always first */}
        <Link to="/"
          className="flex flex-col items-center justify-center min-w-[52px] h-full px-2 text-gray-400 hover:text-emerald-600 transition-colors flex-shrink-0">
          <FiArrowLeft size={19} />
          <span className="text-[9px] font-semibold mt-0.5">Home</span>
        </Link>
        <div className="w-px h-8 bg-slate-200 dark:bg-gray-700 flex-shrink-0" />
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center min-w-[52px] h-full px-1.5 transition-all flex-shrink-0 ${
                isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400 dark:text-gray-500 hover:text-emerald-500'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={isActive ? 'scale-110 transition-transform' : 'transition-transform'}>{item.icon}</span>
                <span className="text-[9px] font-semibold mt-0.5 truncate max-w-[48px] text-center leading-tight">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
        <div className="w-px h-8 bg-slate-200 dark:bg-gray-700 flex-shrink-0" />
        <button onClick={handleLogout}
          className="flex flex-col items-center justify-center min-w-[52px] h-full px-2 text-red-400 hover:text-red-600 transition-colors flex-shrink-0">
          <FiLogOut size={18} />
          <span className="text-[9px] font-semibold mt-0.5">Sign Out</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
