import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { GiSprout, GiWheat } from 'react-icons/gi';
import PublicNavbar from '../../components/PublicNavbar';
import PublicFooter from '../../components/PublicFooter';

const features = [
  {
    title: 'AI Crop Advisory',
    emoji: '🌾',
    color: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    border: 'border-emerald-200 dark:border-emerald-800',
    link: '/crop-info',
    desc: 'Get a fully personalised crop plan in seconds — including the best variety for your soil, exact planting schedule, watering plan, fertilizer schedule, and expected yield and profit.',
    points: ['Soil-type analysis', 'Seasonal planting calendar', 'Yield & profit projections', 'Step-by-step farmer guide', 'Multi-language support'],
  },
  {
    title: 'Plant Disease Detection',
    emoji: '🔬',
    color: 'from-red-500 to-pink-600',
    bg: 'bg-red-50 dark:bg-red-900/20',
    border: 'border-red-200 dark:border-red-800',
    link: '/disease-info',
    desc: 'Upload a photo of your plant leaf. Our Google Gemini Vision AI identifies the disease with up to 98% accuracy and gives you a full treatment plan — instantly.',
    points: ['Instant AI image analysis', 'Identifies 50+ diseases', 'Organic & chemical remedies', 'Severity assessment', 'Prevention tips'],
  },
  {
    title: 'Live Weather Intelligence',
    emoji: '🌤️',
    color: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-200 dark:border-blue-800',
    link: '/dashboard/weather',
    desc: 'Real-time weather with hourly and 7-day forecasts tailored for farming decisions. Know exactly when to irrigate, when to spray, and when to harvest.',
    points: ['Hourly & 7-day forecast', 'Farming-specific alerts', 'Irrigation scheduling', 'UV index & humidity', 'Wind & rainfall tracking'],
  },
  {
    title: 'Live Market Prices',
    emoji: '📈',
    color: 'from-amber-500 to-orange-600',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    border: 'border-amber-200 dark:border-amber-800',
    link: '/dashboard/market',
    desc: 'Track live mandi prices for 25+ crops across major markets in India. Know the best time and place to sell for maximum profit.',
    points: ['25+ crop prices', 'Multi-mandi comparison', 'Price trend charts', 'Best selling time alerts', 'Export market rates'],
  },
  {
    title: 'Equipment Booking',
    emoji: '🚜',
    color: 'from-purple-500 to-violet-600',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    border: 'border-purple-200 dark:border-purple-800',
    link: '/dashboard/equipment',
    desc: 'Book tractors, tillers, harvesters, and other farm equipment from verified local owners. Fast booking, fair pricing, and immediate confirmation.',
    points: ['Tractors & harvesters', 'Drip irrigation setup', 'Spray equipment', 'Instant booking', 'Verified local owners'],
  },
  {
    title: 'Farmer Community',
    emoji: '👥',
    color: 'from-teal-500 to-cyan-600',
    bg: 'bg-teal-50 dark:bg-teal-900/20',
    border: 'border-teal-200 dark:border-teal-800',
    link: '/dashboard/community',
    desc: 'Join 50,000+ farmers sharing real experiences, tips, and success stories. Ask questions, share photos, and learn from the collective wisdom of the farming community.',
    points: ['Community Q&A', 'Photo sharing', 'Expert advice', 'Regional groups', 'Government scheme alerts'],
  },
  {
    title: 'AI Voice Assistant',
    emoji: '🎙️',
    color: 'from-rose-500 to-pink-600',
    bg: 'bg-rose-50 dark:bg-rose-900/20',
    border: 'border-rose-200 dark:border-rose-800',
    link: '/dashboard',
    desc: 'Not comfortable with text? Use our voice assistant! Speak your question in Tamil, Hindi, or English and get a spoken AI response — perfect for farmers on the go.',
    points: ['Tamil, Hindi, English', 'Voice input & output', 'Hands-free operation', 'Works in the field', 'AI-powered responses'],
  },
  {
    title: 'Farmer Profile & Settings',
    emoji: '👨‍🌾',
    color: 'from-slate-500 to-gray-600',
    bg: 'bg-slate-50 dark:bg-slate-900/20',
    border: 'border-slate-200 dark:border-slate-700',
    link: '/dashboard/settings',
    desc: 'Store your farm details, preferred crops, and location. Configure your Gemini AI key to unlock the full power of all AI features across the platform.',
    points: ['Farm details storage', 'AI key configuration', 'Multi-language UI', 'Dark/Light mode', 'Profile customisation'],
  },
];

const FeaturesPage = () => (
  <div className="min-h-screen bg-slate-50 dark:bg-gray-950">
    <PublicNavbar />

    {/* Hero */}
    <section className="relative pt-32 pb-20 px-6 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #022c22 0%, #0f766e 60%, #0c4a6e 100%)' }}>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10" />
      <div className="absolute top-10 right-10 text-[200px] text-white/5 select-none leading-none"><GiWheat /></div>
      <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 mb-6">
          <GiSprout className="text-emerald-400" />
          <span className="text-sm font-semibold text-emerald-200">Complete Platform Overview</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-black mb-5">
          Every Tool a Farmer <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-400">Needs</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-xl text-emerald-100/80 max-w-2xl mx-auto">
          8 powerful AI features. One platform. Zero cost to start.
        </motion.p>
      </div>
    </section>

    {/* Features Grid */}
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="space-y-8">
        {features.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: 0.05 * (i % 3) }}
            className={`${f.bg} border ${f.border} rounded-3xl p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start`}>
            <div className="flex-shrink-0">
              <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${f.color} flex items-center justify-center text-4xl shadow-xl`}>
                {f.emoji}
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5">{f.desc}</p>
              <ul className="flex flex-wrap gap-2 mb-6">
                {f.points.map((p, j) => (
                  <li key={j} className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 px-3 py-1.5 rounded-full border border-slate-200 dark:border-gray-700">
                    <FiCheckCircle className="text-emerald-500 flex-shrink-0" size={13} /> {p}
                  </li>
                ))}
              </ul>
              <Link to={f.link} className={`inline-flex items-center gap-2 bg-gradient-to-r ${f.color} text-white font-bold px-5 py-2.5 rounded-xl hover:-translate-y-0.5 hover:shadow-lg transition-all text-sm`}>
                Explore {f.title} <FiArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="relative overflow-hidden py-24 px-6" style={{ background: 'linear-gradient(135deg, #022c22, #064e3b, #0c4a6e)' }}>
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover" />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="relative z-10 max-w-2xl mx-auto text-center text-white">
        <GiWheat className="text-6xl text-emerald-300/30 mx-auto mb-4 animate-float" />
        <h2 className="text-4xl font-black mb-4">All Features. One Platform. Free to Start.</h2>
        <p className="text-emerald-100 mb-8 text-lg">Create your free account and start using AI farming tools in the next 2 minutes.</p>
        <Link to="/signup" className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-400 to-teal-500 text-emerald-950 font-black px-8 py-4 rounded-full text-lg shadow-2xl hover:-translate-y-1 transition-all">
          <GiSprout /> Get Full Access Free
        </Link>
      </motion.div>
    </section>

    <PublicFooter />
  </div>
);

export default FeaturesPage;
