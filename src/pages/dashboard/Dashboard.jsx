import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { motion } from 'framer-motion';
import { FiSun, FiDroplet, FiWind, FiArrowRight, FiTrendingUp, FiActivity, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import { GiSprout, GiWheat, GiFarmer } from 'react-icons/gi';

const Dashboard = () => {
  const { t } = useTranslation();
  const { currentUser } = useAuth();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  const quickLinks = [
    { icon: <GiSprout className="text-2xl" />, label: 'AI Crop Advisor', path: '/dashboard/crop', color: 'from-emerald-500 to-teal-600', shadow: 'shadow-emerald-500/30' },
    { icon: <FiActivity className="text-2xl" />, label: 'Disease Scan', path: '/dashboard/disease', color: 'from-red-500 to-pink-600', shadow: 'shadow-red-500/30' },
    { icon: <FiTrendingUp className="text-2xl" />, label: 'Market Prices', path: '/dashboard/market', color: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-500/30' },
    { icon: <FiSun className="text-2xl" />, label: 'Weather', path: '/dashboard/weather', color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-500/30' },
  ];

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">

      {/* Hero Welcome Banner */}
      <motion.div variants={itemVariants}
        className="relative overflow-hidden rounded-3xl p-8 md:p-10 text-white shadow-2xl"
        style={{ background: 'linear-gradient(135deg, #064e3b 0%, #0f766e 50%, #0c4a6e 100%)' }}>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-15" />
        <div className="absolute top-0 right-0 text-[200px] opacity-10 leading-none -mt-8 -mr-4"><GiWheat /></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-emerald-300 text-sm font-semibold">Live Farm Dashboard</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-2">
              Welcome, {currentUser?.name || 'Farmer'} 👋
            </h2>
            <p className="text-emerald-100 text-lg max-w-lg">{t('farmSummary')}</p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3">
            <div className="bg-emerald-400/20 backdrop-blur-sm border border-emerald-400/30 px-5 py-3 rounded-2xl flex items-center gap-2 text-sm">
              <FiCheckCircle className="text-emerald-300" />
              <span>{t('noUrgentAlerts')}</span>
            </div>
            <Link to="/dashboard/crop" className="group bg-white text-emerald-800 font-bold px-5 py-3 rounded-2xl text-sm flex items-center gap-2 hover:bg-emerald-50 transition-colors shadow-lg">
              Run AI Analysis <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Quick Action Buttons */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickLinks.map((link, i) => (
          <Link key={i} to={link.path}>
            <motion.div whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className={`bg-gradient-to-br ${link.color} text-white rounded-3xl p-6 shadow-xl ${link.shadow} flex flex-col items-center gap-3 text-center cursor-pointer`}>
              {link.icon}
              <span className="font-bold text-sm">{link.label}</span>
            </motion.div>
          </Link>
        ))}
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: <FiSun size={22} className="text-yellow-500" />, title: t('temperature'), value: '32°C', sub: t('sunny'), bg: 'bg-yellow-50 dark:bg-yellow-900/20', border: 'border-yellow-200 dark:border-yellow-900/50' },
          { icon: <FiDroplet size={22} className="text-blue-500" />, title: t('humidity'), value: '64%', sub: t('normal'), bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-900/50' },
          { icon: <FiWind size={22} className="text-slate-500" />, title: t('windSpeed'), value: '12 km/h', sub: t('breeze'), bg: 'bg-slate-50 dark:bg-slate-900/20', border: 'border-slate-200 dark:border-slate-700' },
          { icon: <FiActivity size={22} className="text-emerald-500" />, title: t('healthScore'), value: '92/100', sub: t('excellent'), bg: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200 dark:border-emerald-900/50' },
        ].map((stat, idx) => (
          <motion.div key={idx} variants={itemVariants} whileHover={{ y: -3 }}
            className={`${stat.bg} border ${stat.border} p-5 rounded-3xl flex flex-col gap-3 transition-all cursor-pointer hover:shadow-lg`}>
            <div className="p-2.5 bg-white dark:bg-gray-800 rounded-xl w-fit shadow-sm">{stat.icon}</div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider">{stat.title}</p>
              <h3 className="text-2xl font-black text-gray-800 dark:text-gray-100 mt-0.5">{stat.value}</h3>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{stat.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content: Recommendation + Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Crop Recommendation */}
        <motion.div variants={itemVariants} className="md:col-span-2 bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-gray-800">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-5 flex items-center gap-2">
            <GiWheat className="text-emerald-500" /> {t('cropRecommendation')}
          </h3>
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-full md:w-2/5 rounded-2xl overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1596765796249-1662584102c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Wheat" className="w-full h-40 object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full font-bold">{t('highConfidence')}</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-bold">{t('optimalWeather')}</span>
              </div>
              <h4 className="text-2xl font-black text-primary mb-2">{t('wheatVariety')}</h4>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">{t('wheatAdvice')}</p>
              <Link to="/dashboard/crop" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-emerald-600 transition-colors">
                Get Full AI Plan <FiArrowRight size={16} />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* AI Insights */}
        <motion.div variants={itemVariants} className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-6 shadow-xl text-white">
          <h3 className="text-xl font-bold mb-5 flex items-center gap-2">
            <FiAlertCircle /> {t('aiInsights')}
          </h3>
          <ul className="space-y-4">
            {[
              { dot: 'bg-emerald-300', text: t('insight1') },
              { dot: 'bg-amber-300', text: t('insight2') },
              { dot: 'bg-blue-300', text: t('insight3') },
            ].map((insight, i) => (
              <li key={i} className="flex gap-3">
                <div className={`w-2 h-2 mt-2 rounded-full ${insight.dot} flex-shrink-0`} />
                <p className="text-sm text-emerald-100 leading-relaxed">{insight.text}</p>
              </li>
            ))}
          </ul>
          <Link to="/dashboard/crop" className="block mt-6 w-full py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 rounded-2xl text-center text-sm font-bold transition-colors">
            {t('viewAllInsights')}
          </Link>
        </motion.div>
      </div>

    </motion.div>
  );
};

export default Dashboard;
