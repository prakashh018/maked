import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiPhone, FiMapPin, FiSettings, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Farmer Profile</h2>
        <button onClick={handleLogout} className="flex items-center space-x-2 text-red-500 hover:text-red-700 transition-colors">
          <FiLogOut /> <span>{t('logout')}</span>
        </button>
      </div>

      <div className="glass-card p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center md:items-start">

        {/* Avatar Section */}
        <div className="flex flex-col items-center space-y-4">
          <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center text-primary border-4 border-white dark:border-gray-700 shadow-md">
            {currentUser?.photoURL ? (
              <img src={currentUser.photoURL} alt="Profile" className="w-full h-full rounded-full object-cover" />
            ) : (
              <FiUser size={64} />
            )}
          </div>
          <button className="btn-secondary text-sm py-2">Edit Photo</button>
        </div>

        {/* Info Section */}
        <div className="flex-1 w-full space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Full Name</label>
              <div className="flex items-center space-x-3 mt-1 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl">
                <FiUser className="text-primary" />
                <span className="text-gray-800 dark:text-gray-200">{currentUser?.name || 'Farmer Name'}</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Email / Phone</label>
              <div className="flex items-center space-x-3 mt-1 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl">
                {currentUser?.email ? <FiMail className="text-primary" /> : <FiPhone className="text-primary" />}
                <span className="text-gray-800 dark:text-gray-200">{currentUser?.email || currentUser?.phoneNumber || 'Not provided'}</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location (Village/District)</label>
              <div className="flex items-center space-x-3 mt-1 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl">
                <FiMapPin className="text-primary" />
                <span className="text-gray-800 dark:text-gray-200">{currentUser?.location || 'Update your location'}</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Farm Size</label>
              <div className="flex items-center space-x-3 mt-1 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl">
                <FiSettings className="text-primary" />
                <span className="text-gray-800 dark:text-gray-200">{currentUser?.farmSize || 'Not specified'} Acres</span>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button className="btn-primary" onClick={() => setIsEditing(!isEditing)}>
              {isEditing ? 'Save Profile' : 'Edit Profile'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
