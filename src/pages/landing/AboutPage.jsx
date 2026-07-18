import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiTarget, FiHeart, FiZap, FiUsers } from 'react-icons/fi';
import { GiSprout, GiWheat, GiFarmer } from 'react-icons/gi';
import PublicNavbar from '../../components/PublicNavbar';
import PublicFooter from '../../components/PublicFooter';

const Section = ({ children, className = '' }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} className={className}>
    {children}
  </motion.div>
);

const AboutPage = () => (
  <div className="min-h-screen bg-slate-50 dark:bg-gray-950">
    <PublicNavbar />

    {/* Hero */}
    <section className="relative pt-32 pb-24 px-6 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #022c22 0%, #064e3b 50%, #0f766e 100%)' }}>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-15" />
      <div className="absolute top-12 right-10 text-[200px] text-white/5 select-none leading-none"><GiWheat /></div>
      <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 mb-6">
          <GiSprout className="text-emerald-400" />
          <span className="text-sm font-semibold text-emerald-200">Our Story</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-black mb-5">
          Built for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-400">Indian Farmer</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
          className="text-xl text-emerald-100/80 max-w-2xl mx-auto leading-relaxed">
          SmartCrop was born at a makeathon with a single goal: give every farmer the same AI tools that big agribusinesses use — for free.
        </motion.p>
      </div>
    </section>

    {/* Mission */}
    <section className="max-w-6xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <Section>
          <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest">Our Mission</span>
          <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-2 mb-5">Making Every Farmer Profitable & Informed</h2>
          <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-4">India has over 140 million farming families. Most of them make decisions based on tradition or guesswork — not data. They often grow the wrong crop at the wrong time, miss early disease warnings, or sell their harvest at the wrong market price.</p>
          <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">SmartCrop changes that. We put a world-class AI agronomist in every farmer's pocket — in their own language, through voice if needed, and with zero jargon.</p>
          <Link to="/features" className="inline-flex items-center gap-2 bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-emerald-700 transition-colors">
            Explore Features <FiArrowRight />
          </Link>
        </Section>
        <Section>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: <FiTarget size={22} />, color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/40', title: 'Data-Driven', desc: 'Every recommendation backed by real crop science and local climate data.' },
              { icon: <FiHeart size={22} />, color: 'text-red-500 bg-red-100 dark:bg-red-900/40', title: 'Farmer-First', desc: 'Designed for low-literacy users with voice input and simple language.' },
              { icon: <FiZap size={22} />, color: 'text-amber-500 bg-amber-100 dark:bg-amber-900/40', title: 'AI-Powered', desc: 'Google Gemini AI trained on thousands of agricultural datasets.' },
              { icon: <FiUsers size={22} />, color: 'text-blue-500 bg-blue-100 dark:bg-blue-900/40', title: 'Community', desc: 'A network of 50,000+ farmers sharing knowledge together.' },
            ].map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-gray-800">
                <div className={`w-11 h-11 rounded-xl ${v.color} flex items-center justify-center mb-3`}>{v.icon}</div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-1">{v.title}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </Section>
      </div>
    </section>

    {/* Our Story Timeline */}
    <section className="bg-white dark:bg-gray-900 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <Section className="text-center mb-14">
          <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest">Our Journey</span>
          <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-2">From Idea to Impact</h2>
        </Section>
        <div className="space-y-8 relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-emerald-200 dark:bg-emerald-900" />
          {[
            { year: '2024 Q1', title: 'The Idea', desc: 'A team of students and engineers at a 48-hour makeathon noticed that farmers lacked real-time AI advisory tools. SmartCrop was born in that room.', icon: '💡' },
            { year: '2024 Q2', title: 'First Prototype', desc: 'We built the first version of crop advisory and disease detection using Google Gemini API. Tested with 50 real farmers in Tamil Nadu.', icon: '🛠️' },
            { year: '2024 Q3', title: 'Community Launch', desc: 'Added voice assistant, multilingual support (Tamil, Hindi, English), and the farmer community. Reached 5,000 users.', icon: '🚀' },
            { year: '2024 Q4', title: 'AI Expansion', desc: 'Integrated live market prices, equipment booking, and advanced AI crop recommendations. 50,000+ farmers served.', icon: '🤖' },
            { year: '2025', title: 'The Future', desc: 'Expanding to 500,000 farmers. Building satellite-based soil monitoring and drone-assisted disease detection.', icon: '🛰️' },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="flex gap-6 pl-2">
              <div className="relative flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 border-2 border-emerald-300 dark:border-emerald-700 flex items-center justify-center text-2xl shadow-sm z-10 relative">{item.icon}</div>
              </div>
              <div className="flex-1 pb-6">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">{item.year}</span>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mt-0.5 mb-1">{item.title}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="max-w-6xl mx-auto px-6 py-24">
      <Section className="text-center mb-14">
        <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest">Our Team</span>
        <h2 className="text-4xl font-black text-gray-900 dark:text-white mt-2">The People Behind SmartCrop</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto">A passionate team of engineers, agronomists, and farmers working together to revolutionise Indian agriculture.</p>
      </Section>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { name: 'Arjun Sharma', role: 'Co-Founder & CEO', emoji: '👨‍💼', bg: 'from-emerald-400 to-teal-600' },
          { name: 'Priya Nair', role: 'Chief AI Officer', emoji: '👩‍💻', bg: 'from-blue-400 to-indigo-600' },
          { name: 'Dr. Ravi Menon', role: 'Lead Agronomist', emoji: '👨‍🔬', bg: 'from-amber-400 to-orange-600' },
          { name: 'Kavitha R.', role: 'Head of Community', emoji: '👩‍🌾', bg: 'from-pink-400 to-rose-600' },
        ].map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="bg-white dark:bg-gray-900 rounded-3xl p-7 shadow-sm border border-slate-100 dark:border-gray-800 text-center">
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${m.bg} flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg`}>{m.emoji}</div>
            <h4 className="font-black text-gray-900 dark:text-white">{m.name}</h4>
            <p className="text-sm text-gray-400 mt-1">{m.role}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="relative overflow-hidden py-24 px-6" style={{ background: 'linear-gradient(135deg, #022c22, #064e3b, #0c4a6e)' }}>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10" />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="relative z-10 max-w-2xl mx-auto text-center text-white">
        <GiFarmer className="text-7xl text-emerald-300/40 mx-auto mb-6 animate-float" />
        <h2 className="text-4xl md:text-5xl font-black mb-5">Join Our Mission</h2>
        <p className="text-emerald-100 mb-8 text-lg">Be part of the movement to make Indian farming smarter, profitable, and sustainable for generations to come.</p>
        <Link to="/signup" className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-400 to-teal-500 text-emerald-950 font-black px-8 py-4 rounded-full text-lg shadow-2xl hover:-translate-y-1 transition-all">
          <GiSprout /> Start for Free Today
        </Link>
      </motion.div>
    </section>

    <PublicFooter />
  </div>
);

export default AboutPage;
