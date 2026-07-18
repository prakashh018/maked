import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown, FiSearch, FiMapPin, FiCalendar, FiChevronDown, FiFilter } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';

// Expanded mock data with more realistic AgriCentral-like details
const mockData = [
  { id: 1, commodity: 'Wheat', state: 'Punjab', mandi: 'Amritsar', minPrice: 2200, maxPrice: 2350, modalPrice: 2250, unit: '₹/Quintal', date: '18 Jul 2026', trend: 'up', change: '+2.5%' },
  { id: 2, commodity: 'Wheat', state: 'Haryana', mandi: 'Karnal', minPrice: 2150, maxPrice: 2280, modalPrice: 2200, unit: '₹/Quintal', date: '18 Jul 2026', trend: 'down', change: '-1.0%' },
  { id: 3, commodity: 'Rice (Basmati)', state: 'Punjab', mandi: 'Ludhiana', minPrice: 3900, maxPrice: 4300, modalPrice: 4100, unit: '₹/Quintal', date: '18 Jul 2026', trend: 'up', change: '+1.2%' },
  { id: 4, commodity: 'Maize', state: 'Uttar Pradesh', mandi: 'Kanpur', minPrice: 1800, maxPrice: 1950, modalPrice: 1850, unit: '₹/Quintal', date: '17 Jul 2026', trend: 'down', change: '-0.8%' },
  { id: 5, commodity: 'Cotton', state: 'Gujarat', mandi: 'Rajkot', minPrice: 6200, maxPrice: 6600, modalPrice: 6400, unit: '₹/Quintal', date: '18 Jul 2026', trend: 'up', change: '+5.1%' },
  { id: 6, commodity: 'Sugarcane', state: 'Maharashtra', mandi: 'Pune', minPrice: 300, maxPrice: 330, modalPrice: 315, unit: '₹/Quintal', date: '16 Jul 2026', trend: 'neutral', change: '0.0%' },
  { id: 7, commodity: 'Soybean', state: 'Madhya Pradesh', mandi: 'Indore', minPrice: 4300, maxPrice: 4700, modalPrice: 4500, unit: '₹/Quintal', date: '18 Jul 2026', trend: 'down', change: '-1.5%' },
  { id: 8, commodity: 'Tomato', state: 'Karnataka', mandi: 'Kolar', minPrice: 1200, maxPrice: 1800, modalPrice: 1500, unit: '₹/Quintal', date: '18 Jul 2026', trend: 'up', change: '+12.5%' },
];

const statesList = ['All States', 'Punjab', 'Haryana', 'Uttar Pradesh', 'Gujarat', 'Maharashtra', 'Madhya Pradesh', 'Karnataka'];
const commoditiesList = ['All Commodities', 'Wheat', 'Rice (Basmati)', 'Maize', 'Cotton', 'Sugarcane', 'Soybean', 'Tomato'];

const MarketPrices = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedCommodity, setSelectedCommodity] = useState('All Commodities');

  const filteredData = mockData.filter(item => {
    const matchesSearch = item.commodity.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.mandi.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = selectedState === 'All States' || item.state === selectedState;
    const matchesCommodity = selectedCommodity === 'All Commodities' || item.commodity === selectedCommodity;
    return matchesSearch && matchesState && matchesCommodity;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-6 pb-12"
    >
      {/* Header section */}
      <div className="flex flex-col mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <FiTrendingUp className="text-green-500" />
            Live Market Prices (Mandi Rates)
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Real-time agricultural commodity prices across major mandis, inspired by AgriCentral.</p>
        </div>
        
        {/* Filters Row */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <input 
              type="text" 
              placeholder="Search by commodity or mandi..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl py-3 px-4 pl-11 focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800 dark:text-white transition-all"
            />
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
          </div>
          
          {/* State Dropdown */}
          <div className="relative flex-1 md:max-w-xs">
            <select 
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full appearance-none bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl py-3 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800 dark:text-white cursor-pointer"
            >
              {statesList.map(state => <option key={state} value={state}>{state}</option>)}
            </select>
            <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Commodity Dropdown */}
          <div className="relative flex-1 md:max-w-xs">
            <select 
              value={selectedCommodity}
              onChange={(e) => setSelectedCommodity(e.target.value)}
              className="w-full appearance-none bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl py-3 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800 dark:text-white cursor-pointer"
            >
              {commoditiesList.map(commodity => <option key={commodity} value={commodity}>{commodity}</option>)}
            </select>
            <FiChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* List of Prices (AgriCentral Style Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredData.map((item) => (
            <motion.div 
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Card Header */}
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 font-bold text-xl">
                    {item.commodity.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{item.commodity}</h3>
                    <div className="flex items-center text-base text-gray-500 dark:text-gray-400 gap-1 mt-1">
                      <FiMapPin size={14} /> {item.mandi}, {item.state}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end text-sm text-gray-500 dark:text-gray-400 gap-1 mb-1">
                    <FiCalendar size={14} /> {item.date}
                  </div>
                  <div className={`inline-flex px-2 py-1 rounded-md text-sm font-bold items-center gap-1 ${
                    item.trend === 'up' ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' : 
                    item.trend === 'down' ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400' : 
                    'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                  }`}>
                    {item.trend === 'up' ? <FiTrendingUp /> : item.trend === 'down' ? <FiTrendingDown /> : null}
                    {item.change}
                  </div>
                </div>
              </div>

              {/* Card Body (Prices) */}
              <div className="p-5 flex justify-between items-center">
                <div className="text-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mb-1">Min Price</p>
                  <p className="text-2xl font-bold text-gray-700 dark:text-gray-300">₹{item.minPrice}</p>
                </div>
                
                <div className="text-center px-4 border-x border-gray-100 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mb-1 text-green-600 dark:text-green-500">Modal Price</p>
                  <p className="text-4xl font-black text-gray-900 dark:text-white">₹{item.modalPrice}</p>
                  <p className="text-sm text-gray-400 mt-1">{item.unit}</p>
                </div>
                
                <div className="text-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mb-1">Max Price</p>
                  <p className="text-2xl font-bold text-gray-700 dark:text-gray-300">₹{item.maxPrice}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredData.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700"
        >
          <div className="bg-gray-100 dark:bg-gray-700 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
            <FiSearch size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">No Market Data Found</h3>
          <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filters to see available prices.</p>
        </motion.div>
      )}

    </motion.div>
  );
};

export default MarketPrices;
