import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  WiDaySunny, WiCloudy, WiRain, WiStrongWind, 
  WiHumidity, WiBarometer, WiSunrise, WiSunset
} from 'react-icons/wi';
import { FiSearch, FiMapPin, FiSun, FiCloudRain, FiWind } from 'react-icons/fi';
import { MdOutlineWaterDrop } from 'react-icons/md';
import { useTranslation } from 'react-i18next';

const Weather = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');

  // Mock Data
  const currentWeather = {
    location: "Tamil Nadu, India",
    temp: 72,
    condition: "Partly Cloudy",
    realFeel: 74,
    high: 78,
    low: 65,
    wind: "12 mph",
    humidity: "45%",
    uvIndex: "6 (High)",
    pressure: "29.92 inHg",
    visibility: "10 mi",
  };

  const hourlyForecast = [
    { time: "Now", temp: 72, icon: <WiDaySunny className="text-4xl text-yellow-500" /> },
    { time: "1 PM", temp: 74, icon: <WiDaySunny className="text-4xl text-yellow-500" /> },
    { time: "2 PM", temp: 75, icon: <WiCloudy className="text-4xl text-gray-400" /> },
    { time: "3 PM", temp: 76, icon: <WiCloudy className="text-4xl text-gray-400" /> },
    { time: "4 PM", temp: 75, icon: <WiRain className="text-4xl text-blue-400" /> },
    { time: "5 PM", temp: 73, icon: <WiRain className="text-4xl text-blue-400" /> },
    { time: "6 PM", temp: 71, icon: <WiCloudy className="text-4xl text-gray-400" /> },
  ];

  const dailyForecast = [
    { day: "Today", min: 65, max: 78, condition: "Partly Cloudy", icon: <WiCloudy className="text-3xl text-gray-400" /> },
    { day: "Tue", min: 62, max: 74, condition: "Sunny", icon: <WiDaySunny className="text-3xl text-yellow-500" /> },
    { day: "Wed", min: 64, max: 79, condition: "Rain", icon: <WiRain className="text-3xl text-blue-400" /> },
    { day: "Thu", min: 60, max: 72, condition: "Showers", icon: <WiRain className="text-3xl text-blue-400" /> },
    { day: "Fri", min: 58, max: 70, condition: "Clear", icon: <WiDaySunny className="text-3xl text-yellow-500" /> },
    { day: "Sat", min: 61, max: 75, condition: "Cloudy", icon: <WiCloudy className="text-3xl text-gray-400" /> },
    { day: "Sun", min: 63, max: 77, condition: "Partly Cloudy", icon: <WiCloudy className="text-3xl text-gray-400" /> },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-6 pb-12"
    >
      {/* Top Bar: Search and Location */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <FiMapPin className="text-green-500" />
            {currentWeather.location}
          </h1>
          <p className="text-gray-500 dark:text-gray-400">{t('asOf')} {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
        </div>
        
        <div className="relative w-full md:w-96">
          <input 
            type="text" 
            placeholder={t('searchLocation')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full py-3 px-5 pl-12 focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800 dark:text-white shadow-sm"
          />
          <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Current Weather & Hourly */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Current Weather Card */}
          <div className="glass-card bg-gradient-to-br from-green-500/10 to-blue-500/10 border border-white/20 dark:border-gray-700/50 rounded-3xl p-8 shadow-xl backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-20">
              <WiDaySunny className="text-[200px] text-yellow-500" />
            </div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
              <div className="text-center md:text-left">
                <div className="text-gray-600 dark:text-gray-300 font-medium text-lg mb-1">{currentWeather.condition}</div>
                <div className="flex items-center justify-center md:justify-start gap-4">
                  <span className="text-7xl font-extrabold text-gray-900 dark:text-white tracking-tighter">
                    {currentWeather.temp}°
                  </span>
                  <WiDaySunny className="text-6xl text-yellow-500 drop-shadow-md" />
                </div>
                <div className="text-gray-600 dark:text-gray-300 mt-2 font-medium">
                  RealFeel® {currentWeather.realFeel}°
                </div>
              </div>
              
              <div className="mt-6 md:mt-0 bg-white/40 dark:bg-gray-800/40 rounded-2xl p-4 backdrop-blur-sm shadow-inner min-w-[200px]">
                <div className="flex justify-between items-center py-2 border-b border-gray-200/50 dark:border-gray-700/50">
                  <span className="text-gray-600 dark:text-gray-400">{t('highLow')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{currentWeather.high}° / {currentWeather.low}°</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200/50 dark:border-gray-700/50">
                  <span className="text-gray-600 dark:text-gray-400">{t('wind')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{currentWeather.wind}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600 dark:text-gray-400">{t('humidity')}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{currentWeather.humidity}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hourly Forecast */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">{t('hourlyForecast')}</h2>
            <div className="flex overflow-x-auto pb-4 gap-6 scrollbar-hide">
              {hourlyForecast.map((hour, index) => (
                <div key={index} className="flex flex-col items-center min-w-[80px]">
                  <span className="text-gray-500 dark:text-gray-400 font-medium mb-2">{hour.time}</span>
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-full mb-3">
                    {hour.icon}
                  </div>
                  <span className="text-xl font-bold text-gray-900 dark:text-white">{hour.temp}°</span>
                </div>
              ))}
            </div>
          </div>

          {/* Current Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <DetailCard icon={<FiSun className="text-yellow-500 text-2xl" />} label={t('uvIndex')} value={currentWeather.uvIndex} />
            <DetailCard icon={<MdOutlineWaterDrop className="text-blue-500 text-2xl" />} label={t('humidity')} value={currentWeather.humidity} />
            <DetailCard icon={<FiWind className="text-teal-500 text-2xl" />} label={t('wind')} value={currentWeather.wind} />
            <DetailCard icon={<WiBarometer className="text-indigo-500 text-3xl -ml-1" />} label={t('pressure')} value={currentWeather.pressure} />
          </div>

        </div>

        {/* Right Column: 7-Day Forecast */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">{t('sevenDayForecast')}</h2>
            <div className="space-y-4">
              {dailyForecast.map((day, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-2xl transition-colors">
                  <span className="font-semibold w-16 text-gray-700 dark:text-gray-300">{day.day}</span>
                  <div className="flex items-center justify-center w-12">
                    {day.icon}
                  </div>
                  <div className="flex items-center gap-3 w-24 justify-end">
                    <span className="text-gray-900 dark:text-white font-bold">{day.max}°</span>
                    <span className="text-gray-400 dark:text-gray-500">{day.min}°</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Helper component for small detail cards
const DetailCard = ({ icon, label, value }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center justify-center gap-2">
    <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-full">
      {icon}
    </div>
    <div>
      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{label}</p>
      <p className="text-gray-900 dark:text-white font-bold">{value}</p>
    </div>
  </div>
);

export default Weather;
