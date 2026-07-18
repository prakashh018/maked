import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiSend, FiX, FiMessageSquare, FiCheckCircle, FiChevronDown } from 'react-icons/fi';
import { GiSprout, GiWheat, GiFarmer, GiCorn } from 'react-icons/gi';
import { GoogleGenerativeAI } from '@google/generative-ai';
import PublicNavbar from '../../components/PublicNavbar';
import PublicFooter from '../../components/PublicFooter';

/* ── animated number counter ── */
const useCount = (end, duration = 2) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, end, duration]);
  return [count, ref];
};

const StatCard = ({ end, suffix, label }) => {
  const [count, ref] = useCount(end);
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center px-6">
      <p className="text-5xl font-black text-white">{count.toLocaleString()}{suffix}</p>
      <p className="text-emerald-200 mt-1 font-medium text-sm">{label}</p>
    </motion.div>
  );
};

/* ── Feature preview card ── */
const PreviewCard = ({ icon, title, desc, link, color, delay }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }}
    transition={{ delay }} whileHover={{ y: -6, scale: 1.02 }}
    className="group bg-white dark:bg-gray-900 rounded-3xl p-7 shadow-lg border border-slate-100 dark:border-gray-800 flex flex-col">
    <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center text-2xl mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed flex-1 mb-5">{desc}</p>
    <Link to={link} className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400 group-hover:gap-3 transition-all">
      Learn More <FiArrowRight size={14} />
    </Link>
  </motion.div>
);

/* ── Floating AI Chatbot ── */
const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Namaste! 🙏 I'm SmartCrop AI. Ask me anything about farming, crops, diseases, or best practices!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const msg = input.trim(); setInput('');
    setMessages(p => [...p, { role: 'user', text: msg }]);
    setLoading(true);
    const key = localStorage.getItem('gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY;
    if (!key || key.length < 10) {
      setTimeout(() => {
        setMessages(p => [...p, { role: 'bot', text: '🔑 Please add your free Gemini API key in the Settings page (after signing in) to activate AI responses.' }]);
        setLoading(false);
      }, 700);
      return;
    }
    try {
      const genAI = new GoogleGenerativeAI(key);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const res = await model.generateContent(`You are a friendly, practical agricultural advisor helping Indian farmers. Answer concisely and helpfully. Question: ${msg}`);
      setMessages(p => [...p, { role: 'bot', text: res.response.text() }]);
    } catch {
      setMessages(p => [...p, { role: 'bot', text: 'Sorry, check your API key or internet connection.' }]);
    } finally { setLoading(false); }
  };

  return (
    <>
      <motion.button onClick={() => setOpen(o => !o)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-full shadow-2xl shadow-emerald-500/40 flex items-center justify-center z-[200]">
        <AnimatePresence mode="wait">
          {open ? <motion.div key="x" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><FiX size={24} /></motion.div>
            : <motion.div key="c" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><FiMessageSquare size={24} /></motion.div>}
        </AnimatePresence>
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-28 right-6 w-[22rem] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-gray-800 flex flex-col overflow-hidden z-[200]" style={{ height: '480px' }}>
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-4 flex items-center gap-3 flex-shrink-0">
              <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center"><GiSprout className="text-white text-lg" /></div>
              <div>
                <p className="text-white font-bold text-sm">SmartCrop AI Assistant</p>
                <p className="text-emerald-100 text-xs">Ask me anything about farming!</p>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
              {messages.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[82%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-emerald-600 text-white rounded-tr-sm' : 'bg-slate-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-tl-sm'}`}>{m.text}</div>
                </motion.div>
              ))}
              {loading && <div className="flex"><div className="bg-slate-100 dark:bg-gray-800 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1">{[0,1,2].map(i => <motion.div key={i} className="w-2 h-2 bg-emerald-500 rounded-full" animate={{ y: [0,-6,0] }} transition={{ delay: i*0.15, repeat: Infinity, duration: 0.8 }} />)}</div></div>}
              <div ref={endRef} />
            </div>
            <div className="p-3 border-t border-slate-100 dark:border-gray-800 flex gap-2 flex-shrink-0">
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Ask about crops, soil, disease…" className="flex-1 bg-slate-100 dark:bg-gray-800 rounded-xl px-4 py-2.5 text-sm outline-none text-gray-800 dark:text-white" />
              <button onClick={send} disabled={loading} className="w-10 h-10 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                <FiSend size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

/* ── Main Landing / Home Page ── */
const LandingPage = () => (
  <div className="min-h-screen bg-slate-50 dark:bg-gray-950">
    <PublicNavbar />
    <ChatBot />

    {/* ── HERO ── */}
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #022c22 0%, #064e3b 40%, #0f766e 80%, #0c4a6e 100%)' }}>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-15" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(2,44,34,0.7) 100%)' }} />

      {/* floating icons */}
      <div className="absolute top-24 left-8 text-[120px] text-white/10 animate-float select-none"><GiWheat /></div>
      <div className="absolute top-1/3 right-12 text-[80px] text-white/8 animate-float select-none" style={{ animationDelay: '1.5s' }}><GiCorn /></div>
      <div className="absolute bottom-32 left-1/4 text-[60px] text-white/10 animate-float select-none" style={{ animationDelay: '0.8s' }}><GiSprout /></div>
      <div className="absolute bottom-20 right-1/4 text-[90px] text-white/8 animate-float select-none" style={{ animationDelay: '2s' }}><GiFarmer /></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white pt-24 pb-28">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 mb-8">
          <GiSprout className="text-emerald-400" />
          <span className="text-sm font-semibold text-emerald-200">Powered by Google Gemini AI</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7 }}
          className="text-5xl md:text-7xl font-black leading-tight mb-6">
          Grow Smarter,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-400">
            Harvest Better
          </span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="text-xl text-emerald-100/90 max-w-3xl mx-auto mb-10 leading-relaxed">
          India's most advanced AI farming platform — get personalised crop plans, instant disease diagnosis, live mandi prices, and step-by-step guides built for every farmer.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/signup" className="group inline-flex items-center gap-3 bg-gradient-to-r from-emerald-400 to-teal-500 text-emerald-950 font-black px-8 py-4 rounded-full text-lg shadow-2xl shadow-emerald-500/30 hover:-translate-y-1 hover:shadow-emerald-400/50 transition-all duration-300">
            Start for Free <FiArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/about" className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white/20 transition-all duration-300">
            About SmartCrop
          </Link>
        </motion.div>

        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
          className="mt-16 text-white/30 flex flex-col items-center gap-1">
          <span className="text-xs font-semibold">Scroll to explore</span>
          <FiChevronDown size={24} />
        </motion.div>
      </div>
    </section>

    {/* ── STATS ── */}
    <section className="bg-gradient-to-r from-emerald-700 to-teal-700 py-16">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/20">
        <StatCard end={50000} suffix="+" label="Farmers Helped" />
        <StatCard end={98} suffix="%" label="AI Accuracy" />
        <StatCard end={25} suffix="+" label="Crop Varieties" />
        <StatCard end={15} suffix="%" label="Avg. Yield Increase" />
      </div>
    </section>

    {/* ── WHAT WE OFFER ── */}
    <section className="max-w-7xl mx-auto px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest">Everything You Need</span>
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-2 mb-4">Your Complete Farming Platform</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">From the first seed to the last sale — SmartCrop covers every step of your farming journey.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { icon: '🌾', color: 'bg-emerald-100 dark:bg-emerald-900/40', title: 'AI Crop Advisory', desc: 'Enter your soil type, season, and location — get a full, personalised crop plan in seconds, including planting guides and profit projections.', link: '/crop-info', delay: 0 },
          { icon: '🔬', color: 'bg-red-100 dark:bg-red-900/40', title: 'Disease Detection', desc: 'Upload a photo of your plant. Our AI powered by Gemini Vision instantly identifies the disease and recommends treatment.', link: '/disease-info', delay: 0.05 },
          { icon: '🌤️', color: 'bg-blue-100 dark:bg-blue-900/40', title: 'Live Weather', desc: 'Real-time weather with hourly and 7-day forecasts. Plan irrigation, sowing, and harvesting around the weather — not against it.', link: '/dashboard/weather', delay: 0.1 },
          { icon: '📈', color: 'bg-amber-100 dark:bg-amber-900/40', title: 'Market Prices', desc: 'Live mandi prices for 25+ crops across India. Know when and where to sell for maximum profit.', link: '/dashboard/market', delay: 0.15 },
          { icon: '🚜', color: 'bg-purple-100 dark:bg-purple-900/40', title: 'Equipment Booking', desc: 'Rent tractors, harvesters, and farm tools from verified local owners. Fast, affordable, and verified.', link: '/dashboard/equipment', delay: 0.2 },
          { icon: '👥', color: 'bg-teal-100 dark:bg-teal-900/40', title: 'Farmer Community', desc: 'Join 50,000+ farmers sharing experiences, tips, and success stories. Grow together as a community.', link: '/dashboard/community', delay: 0.25 },
        ].map((f, i) => <PreviewCard key={i} {...f} />)}
      </div>

      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-12">
        <Link to="/features" className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold px-8 py-4 rounded-full shadow-xl hover:-translate-y-1 transition-all duration-300">
          Explore All Features <FiArrowRight />
        </Link>
      </motion.div>
    </section>

    {/* ── ABOUT SNIPPET ── */}
    <section className="bg-gradient-to-br from-slate-900 to-emerald-950 py-24 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex-1">
          <span className="text-sm font-bold text-emerald-400 uppercase tracking-widest">About SmartCrop</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-5">Built by Farmers, Powered by AI</h2>
          <p className="text-gray-400 leading-relaxed mb-4">SmartCrop was born out of a simple frustration — small farmers were making critical decisions with outdated or wrong information. We built a platform that combines cutting-edge Google Gemini AI with deep agricultural knowledge.</p>
          <p className="text-gray-400 leading-relaxed mb-8">Today, we serve over 50,000 farmers across India — helping them pick the right crops, detect diseases early, and sell at the best prices. Our mission: <span className="text-emerald-400 font-semibold">make every Indian farmer profitable and sustainable.</span></p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/about" className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold px-6 py-3 rounded-xl hover:-translate-y-0.5 transition-all">
              Our Full Story <FiArrowRight />
            </Link>
            <Link to="/farmer-guide" className="inline-flex items-center gap-2 border border-emerald-500/40 text-emerald-400 font-bold px-6 py-3 rounded-xl hover:bg-emerald-500/10 transition-all">
              Farmer Guide
            </Link>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex-1 grid grid-cols-2 gap-4">
          {[
            { emoji: '🏆', title: 'Award Winning', desc: 'Best AgriTech Startup 2024' },
            { emoji: '🤖', title: 'Gemini AI', desc: 'Powered by Google\'s best AI' },
            { emoji: '🌍', title: 'Pan-India', desc: 'Serving 28 states & UTs' },
            { emoji: '📱', title: 'Works Offline', desc: 'Voice-first, mobile-friendly' },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
              <div className="text-4xl mb-3">{item.emoji}</div>
              <h4 className="text-white font-bold mb-1">{item.title}</h4>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* ── TESTIMONIALS ── */}
    <section className="max-w-6xl mx-auto px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest">Testimonials</span>
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-2">What Farmers Say</h2>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { name: 'Rajesh Kumar', location: 'Punjab', text: 'SmartCrop\'s AI told me to switch from cotton to wheat this season. I made 20% more profit than last year. Incredible!', avatar: 'R', crop: '🌾 Wheat Farmer' },
          { name: 'Lakshmi Devi', location: 'Tamil Nadu', text: 'The disease detection feature saved my entire tomato crop. It identified early blight in minutes. I would have lost everything otherwise!', avatar: 'L', crop: '🍅 Tomato Farmer' },
          { name: 'Suresh Patil', location: 'Maharashtra', text: 'I check market prices every morning on SmartCrop before going to the mandi. I always get the best deal now. This app changed my life.', avatar: 'S', crop: '🧅 Onion Farmer' },
        ].map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-900 rounded-3xl p-7 shadow-lg border border-slate-100 dark:border-gray-800">
            <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white font-black">{t.avatar}</div>
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-sm">{t.name}</p>
                <p className="text-xs text-gray-400">{t.crop} · {t.location}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    {/* ── FINAL CTA ── */}
    <section className="relative overflow-hidden py-28 px-6" style={{ background: 'linear-gradient(135deg, #022c22, #064e3b, #0c4a6e)' }}>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10" />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="relative z-10 max-w-3xl mx-auto text-center text-white">
        <GiWheat className="text-7xl text-emerald-300/40 mx-auto mb-6 animate-float" />
        <h2 className="text-4xl md:text-5xl font-black mb-5">Ready to Transform Your Farm?</h2>
        <p className="text-emerald-100 text-lg mb-10 max-w-xl mx-auto">Join 50,000+ farmers who are already growing smarter with AI-powered guidance. It's free to start.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/signup" className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-400 to-teal-500 text-emerald-950 font-black px-8 py-4 rounded-full text-lg shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <GiSprout size={22} /> Start Growing Free
          </Link>
          <Link to="/about" className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white/20 transition-all">
            Learn More
          </Link>
        </div>
      </motion.div>
    </section>

    <PublicFooter />
  </div>
);

export default LandingPage;
