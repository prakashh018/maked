import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiLogIn, FiPhone } from 'react-icons/fi';

const Login = () => {
  const { t } = useTranslation();
  const { loginWithEmail, loginWithPhone, setupRecaptcha } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // If a protected route redirected here, go back to it after login
  const from = location.state?.from?.pathname || '/dashboard';
  
  const [isPhoneLogin, setIsPhoneLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await loginWithEmail(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      setupRecaptcha('recaptcha-container');
      const appVerifier = window.recaptchaVerifier;
      const confirmationResult = await loginWithPhone(phone, appVerifier);
      window.confirmationResult = confirmationResult;
      setOtpSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await window.confirmationResult.confirm(otp);
      navigate(from, { replace: true });
    } catch (err) {
      setError('Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 m-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-glass border border-white/20 relative z-10"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 mb-2">SmartCrop</h1>
          <p className="text-gray-600 dark:text-gray-300">{t('welcome')}</p>
        </div>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-4 text-sm">{error}</div>}

        {!isPhoneLogin ? (
          <form onSubmit={handleEmailLogin} className="space-y-5">
            <div>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="email" 
                  className="input-field pl-12" 
                  placeholder={t('email')} 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>
            <div>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="password" 
                  className="input-field pl-12" 
                  placeholder={t('password')} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </div>
            
            <button disabled={loading} className="btn-primary w-full flex items-center justify-center space-x-2">
              <FiLogIn /> <span>{t('login')}</span>
            </button>
          </form>
        ) : (
          <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} className="space-y-5">
            {!otpSent ? (
              <div>
                <div className="relative">
                  <FiPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input 
                    type="tel" 
                    className="input-field pl-12" 
                    placeholder="+91 9876543210" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required 
                  />
                </div>
                <div id="recaptcha-container" className="mt-4"></div>
              </div>
            ) : (
              <div>
                <input 
                  type="text" 
                  className="input-field text-center tracking-widest text-xl" 
                  placeholder="OTP" 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required 
                />
              </div>
            )}
            
            <button disabled={loading} className="btn-primary w-full">
              {otpSent ? 'Verify OTP' : 'Send OTP'}
            </button>
          </form>
        )}

        <div className="mt-6 flex justify-between items-center text-sm">
          <button 
            type="button" 
            onClick={() => { setIsPhoneLogin(!isPhoneLogin); setError(''); setOtpSent(false); }}
            className="text-primary dark:text-accent hover:underline font-medium"
          >
            {isPhoneLogin ? 'Use Email instead' : 'Login with Mobile'}
          </button>
          <Link to="/signup" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
            {t('signup')}
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
