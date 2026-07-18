import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { GiSprout } from 'react-icons/gi';
import { useTheme } from '../contexts/ThemeContext';

const PublicNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const links = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Features', to: '/features' },
    { label: 'Crop Advisory', to: '/crop-info' },
    { label: 'Disease Guide', to: '/disease-info' },
    { label: 'Farmer Guide', to: '/farmer-guide' },
  ];

  const isHome = location.pathname === '/';

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      scrolled || !isHome
        ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-slate-200 dark:border-gray-800 shadow-sm'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
            <GiSprout className="text-white text-lg" />
          </div>
          <span className={`text-xl font-black transition-colors ${
            scrolled || !isHome ? 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600' : 'text-white'
          }`}>
            SmartCrop
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map(link => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}
              className={({ isActive }) => `px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-emerald-500/20 text-emerald-500'
                  : scrolled || !isHome
                    ? 'text-gray-600 dark:text-gray-300 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-gray-800'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* CTA + controls */}
        <div className="flex items-center gap-3">
          <button onClick={toggleTheme}
            className={`p-2 rounded-xl transition-colors ${scrolled || !isHome ? 'text-gray-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800' : 'text-white/80 hover:text-white hover:bg-white/10'}`}>
            {isDarkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <Link to="/login" className={`hidden sm:inline-flex items-center text-sm font-semibold px-4 py-2 rounded-xl transition-all ${
            scrolled || !isHome ? 'text-gray-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-gray-800' : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}>
            Login
          </Link>
          <Link to="/signup" className="inline-flex items-center bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-sm font-bold px-5 py-2 rounded-xl shadow-lg hover:-translate-y-0.5 hover:shadow-emerald-500/30 transition-all duration-200">
            Get Started Free
          </Link>
          <button onClick={() => setMenuOpen(o => !o)} className={`lg:hidden p-2 rounded-xl ${scrolled || !isHome ? 'text-gray-600 dark:text-gray-300' : 'text-white'}`}>
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-white dark:bg-gray-900 border-b border-slate-200 dark:border-gray-800 px-6 py-4 space-y-1">
            {links.map(link => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'}
                className={({ isActive }) => `block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${isActive ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600' : 'text-gray-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-gray-800'}`}>
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3 flex gap-3 border-t border-slate-100 dark:border-gray-800">
              <Link to="/login" className="flex-1 text-center py-2.5 border border-slate-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-200">Login</Link>
              <Link to="/signup" className="flex-1 text-center py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl text-sm font-bold">Sign Up</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default PublicNavbar;
