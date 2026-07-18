import React from 'react';
import { Link } from 'react-router-dom';
import { GiSprout, GiWheat } from 'react-icons/gi';
import { FiInstagram, FiTwitter, FiFacebook, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const PublicFooter = () => (
  <footer className="bg-gray-950 text-gray-400">
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <GiSprout className="text-white text-lg" />
            </div>
            <span className="text-xl font-black text-white">SmartCrop</span>
          </div>
          <p className="text-sm leading-relaxed mb-5">Empowering every farmer with AI-powered crop advisory, disease detection, and real-time market intelligence.</p>
          <div className="flex gap-3">
            {[FiTwitter, FiFacebook, FiInstagram].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 bg-gray-800 hover:bg-emerald-600 rounded-xl flex items-center justify-center transition-colors"><Icon size={16} /></a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {[['Home', '/'], ['About Us', '/about'], ['Features', '/features'], ['Farmer Guide', '/farmer-guide']].map(([label, path]) => (
              <li key={path}><Link to={path} className="hover:text-emerald-400 transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Tools */}
        <div>
          <h4 className="text-white font-bold mb-4">AI Tools</h4>
          <ul className="space-y-2.5 text-sm">
            {[['Crop Advisory', '/crop-info'], ['Disease Detection', '/disease-info'], ['Market Prices', '/dashboard/market'], ['Weather', '/dashboard/weather']].map(([label, path]) => (
              <li key={path}><Link to={path} className="hover:text-emerald-400 transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><FiMail size={15} className="text-emerald-500" /> support@smartcrop.ai</li>
            <li className="flex items-center gap-2"><FiPhone size={15} className="text-emerald-500" /> +91 1800-XXX-XXXX</li>
            <li className="flex items-start gap-2"><FiMapPin size={15} className="text-emerald-500 mt-0.5 flex-shrink-0" /> AgriTech Hub, Chennai, Tamil Nadu, India</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm">© 2025 SmartCrop Advisory System. All rights reserved.</p>
        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default PublicFooter;
