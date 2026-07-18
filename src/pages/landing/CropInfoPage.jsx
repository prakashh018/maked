import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiChevronDown, FiCheckCircle, FiDroplet } from 'react-icons/fi';
import { GiSprout, GiWheat, GiCorn, GiWateringCan } from 'react-icons/gi';
import PublicNavbar from '../../components/PublicNavbar';
import PublicFooter from '../../components/PublicFooter';

const seasons = [
  {
    name: 'Kharif (June – October)',
    icon: 'Monsoon',
    bg: 'from-green-600 to-emerald-700',
    bgLight: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
    crops: [
      { name: 'Rice',       water: 'High',      days: '120–150', tip: 'Requires flooded fields. Best suited for heavy rainfall zones.' },
      { name: 'Maize',      water: 'Medium',    days: '90–110',  tip: 'Drought tolerant. Grows well in diverse soil types.' },
      { name: 'Cotton',     water: 'Medium',    days: '150–180', tip: 'Needs black (Vertisol) soil. High-income cash crop.' },
      { name: 'Soybean',    water: 'Medium',    days: '90–120',  tip: 'Nitrogen-fixing legume. Excellent for soil health rotation.' },
      { name: 'Groundnut',  water: 'Low',       days: '100–130', tip: 'Sandy loam soil. High oil and protein content.' },
      { name: 'Sugarcane',  water: 'Very High', days: '300–365', tip: 'Year-round crop with consistent market demand.' },
    ],
  },
  {
    name: 'Rabi (November – March)',
    icon: 'Winter',
    bg: 'from-blue-600 to-indigo-700',
    bgLight: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
    crops: [
      { name: 'Wheat',    water: 'Medium',   days: '100–135', tip: 'Most widely grown rabi crop. Requires 4–6 irrigations.' },
      { name: 'Barley',   water: 'Low',      days: '90–100',  tip: 'Drought tolerant. Used for malt and animal feed.' },
      { name: 'Mustard',  water: 'Low',      days: '80–110',  tip: 'High oil content. Cold-tolerant and profitable.' },
      { name: 'Chickpea', water: 'Very Low', days: '90–110',  tip: 'Minimal water needed. Excellent protein crop.' },
      { name: 'Pea',      water: 'Low',      days: '60–90',   tip: 'Quick growing. Strong winter market demand.' },
      { name: 'Lentil',   water: 'Very Low', days: '80–110',  tip: 'Nitrogen fixer. Ideal for mixed cropping systems.' },
    ],
  },
  {
    name: 'Zaid (March – June)',
    icon: 'Summer',
    bg: 'from-amber-500 to-orange-700',
    bgLight: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',
    crops: [
      { name: 'Watermelon',  water: 'Medium', days: '70–90',  tip: 'High summer demand and good profit margins.' },
      { name: 'Muskmelon',   water: 'Medium', days: '70–85',  tip: 'Sandy loam soil. Requires warm temperatures.' },
      { name: 'Cucumber',    water: 'High',   days: '45–60',  tip: 'Fast growing. Can be cultivated in small spaces.' },
      { name: 'Pumpkin',     water: 'Medium', days: '80–110', tip: 'Long shelf life. Good for storage and transport.' },
      { name: 'Bitter Gourd',water: 'Medium', days: '60–80',  tip: 'Medicinal value. Strong market in urban areas.' },
      { name: 'Sunflower',   water: 'Low',    days: '90–100', tip: 'Drought-tolerant oil crop. Suitable for any season.' },
    ],
  },
];

const steps = [
  {
    step: 1, color: 'border-amber-400 bg-amber-50 dark:bg-amber-900/10', iconBg: 'bg-amber-500',
    icon: <GiWateringCan size={22} className="text-white" />,
    title: 'Prepare Your Soil',
    desc: 'Test your soil pH (ideal 6.0–7.0). Use a soil test kit available at agricultural centres. Add lime to raise pH or sulphur to lower it. Till the land to 15–20 cm depth. Add compost or farmyard manure (10 t/ha) two to three weeks before planting.',
  },
  {
    step: 2, color: 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/10', iconBg: 'bg-emerald-600',
    icon: <GiSprout size={22} className="text-white" />,
    title: 'Select the Right Crop',
    desc: 'Match your crop to the season, soil type, water availability, and local market demand. Use SmartCrop\'s AI Advisor for personalised recommendations. Practise crop rotation — avoid growing the same crop consecutively to prevent soil depletion and pest buildup.',
  },
  {
    step: 3, color: 'border-blue-400 bg-blue-50 dark:bg-blue-900/10', iconBg: 'bg-blue-600',
    icon: <FiDroplet size={20} className="text-white" />,
    title: 'Plant and Irrigate Correctly',
    desc: 'Sow seeds at the correct depth (2–5 cm) and row spacing. Water immediately after sowing. Use furrow or drip irrigation to minimise waste. Irrigate early morning (6–8 AM) or evening (5–7 PM) to reduce evaporation. Avoid overwatering — it causes root rot.',
  },
  {
    step: 4, color: 'border-green-400 bg-green-50 dark:bg-green-900/10', iconBg: 'bg-green-600',
    icon: <GiWheat size={22} className="text-white" />,
    title: 'Apply Fertilizer on Schedule',
    desc: 'Use NPK fertilizers based on your soil test result. Apply nitrogen in 2–3 splits (basal and top dressings) for best uptake. Use micronutrient supplements if leaves show deficiency signs such as yellowing or spots. Foliar sprays give the fastest correction. Never apply urea on wet soil.',
  },
  {
    step: 5, color: 'border-red-400 bg-red-50 dark:bg-red-900/10', iconBg: 'bg-red-600',
    icon: <FiCheckCircle size={20} className="text-white" />,
    title: 'Monitor and Protect Your Crop',
    desc: 'Walk through your field every 3–4 days. Check the underside of leaves for early pest signs. Use SmartCrop\'s Disease Detection to photograph any suspicious spots. Apply pesticides only when the pest threshold is crossed. Prefer biological controls first; chemical pesticides are a last resort.',
  },
  {
    step: 6, color: 'border-purple-400 bg-purple-50 dark:bg-purple-900/10', iconBg: 'bg-purple-600',
    icon: <GiCorn size={22} className="text-white" />,
    title: 'Harvest at the Right Time',
    desc: 'Harvest when moisture content is at the ideal level (e.g., 14% for wheat, 25% for maize). Signs of maturity: grain colour change, dry outer leaves, firm seeds. Check live mandi prices on SmartCrop before harvesting — waiting one to two weeks can fetch 15–20% more. Store in clean, dry, ventilated spaces.',
  },
];

const faqs = [
  { q: 'What is Kharif season?', a: 'Kharif crops are grown during the monsoon (June–October). They need warm temperature and heavy rainfall. Examples: Rice, Maize, Cotton, Soybean, Sugarcane.' },
  { q: 'What is Rabi season?', a: 'Rabi crops are grown in winter (November–March) using residual moisture and limited irrigation. Examples: Wheat, Barley, Mustard, Chickpea, Pea.' },
  { q: 'What does loamy soil mean?', a: 'Loamy soil is a balanced mix of sand, silt, and clay. It drains well but retains enough moisture and nutrients for most crops. It is the ideal soil type for general farming.' },
  { q: 'How do I know when to harvest?', a: 'Look for: grain colour turning golden, outer leaves drying and browning, seeds hardening when pressed, and a hollow sound when tapping the stem. Each crop has specific harvest indicators — always verify for your specific variety.' },
  { q: 'What is NPK fertilizer?', a: 'NPK stands for Nitrogen (N), Phosphorus (P), and Potassium (K). Nitrogen supports leaf growth, Phosphorus supports root and fruit development, and Potassium improves overall plant strength and disease resistance.' },
  { q: 'How much water do crops need?', a: 'It varies by crop. Rice needs 1,200–2,000 mm per season; wheat needs 400–500 mm; maize needs 500–800 mm. Drip irrigation can reduce water use by 30–50% while increasing yields by up to 40%.' },
  { q: 'What is integrated pest management (IPM)?', a: 'IPM is a strategy that uses multiple pest control methods in sequence: first cultural practices (crop rotation and timing), then biological controls (beneficial insects), then trap crops, and only as a last resort — chemical pesticides.' },
  { q: 'How do I improve soil health?', a: 'Add organic matter (compost, manure, or green manure crops). Practise crop rotation. Minimise tillage. Grow legumes such as beans and peas to fix nitrogen naturally. Avoid burning crop residue — incorporate it into the soil instead.' },
];

const FAQ = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 dark:border-gray-700 rounded-2xl overflow-hidden">
      <button onClick={() => setOpen(o => !o)}
        className="w-full flex justify-between items-center p-5 text-left bg-white dark:bg-gray-900 hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors">
        <span className="font-semibold text-gray-800 dark:text-white text-sm md:text-base pr-4">{q}</span>
        <FiChevronDown className={`text-gray-400 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} style={{ overflow: 'hidden' }}>
            <p className="px-5 pb-5 pt-2 text-gray-500 dark:text-gray-400 text-sm leading-relaxed bg-slate-50 dark:bg-gray-800/60">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const waterColor = (w) => ({
  'Very High': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'High':      'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
  'Medium':    'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
  'Low':       'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  'Very Low':  'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
}[w] || '');

const CropInfoPage = () => {
  const [activeSeason, setActiveSeason] = useState(0);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950">
      <PublicNavbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #022c22, #064e3b, #0f766e)' }}>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596765796249-1662584102c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="text-sm font-bold text-emerald-300 uppercase tracking-widest mb-4">
            Comprehensive Crop Education
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black mb-5">
            Crop Advisory <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-400">Guide</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-lg text-emerald-100/80 max-w-2xl mx-auto mb-8">
            Learn which crops to grow, when to grow them, and how to maximise your harvest — backed by AI and agronomic science.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Redirects to dashboard/crop after login */}
            <Link to="/dashboard/crop"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-emerald-950 font-black px-7 py-3.5 rounded-full shadow-xl hover:-translate-y-1 transition-all">
              Get AI Crop Recommendations <FiArrowRight />
            </Link>
            <Link to="/signup"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/20 transition-all">
              Create Free Account
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Crop Calendar */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <p className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Seasonal Calendar</p>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">Indian Crop Calendar</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto text-sm">Select a season to explore crops, water requirements, and growing duration.</p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-3 mb-8">
          {seasons.map((s, i) => (
            <button key={i} onClick={() => setActiveSeason(i)}
              className={`flex-1 py-4 px-6 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                activeSeason === i
                  ? `bg-gradient-to-r ${s.bg} text-white shadow-xl`
                  : 'bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:shadow-md'
              }`}>
              <p className="text-xs font-bold uppercase tracking-wider mb-1 opacity-70">{s.icon}</p>
              {s.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeSeason} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {seasons[activeSeason].crops.map((crop, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                className={`rounded-2xl p-5 border ${seasons[activeSeason].bgLight} hover:shadow-md transition-shadow`}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-black text-gray-900 dark:text-white">{crop.name}</h4>
                    <span className="text-xs text-gray-400">{crop.days} days to harvest</span>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold whitespace-nowrap ml-2 ${waterColor(crop.water)}`}>
                    {crop.water} Water
                  </span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">{crop.tip}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Step-by-step guide */}
      <section className="bg-white dark:bg-gray-900 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <p className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Step-by-Step</p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">Complete Farming Guide</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto text-sm">From soil preparation to selling your harvest — six steps every farmer should master.</p>
          </motion.div>
          <div className="space-y-5">
            {steps.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className={`border-l-4 ${s.color} rounded-r-2xl p-6 flex gap-5 items-start`}>
                <div className={`w-12 h-12 rounded-xl ${s.iconBg} flex items-center justify-center flex-shrink-0 shadow`}>
                  {s.icon}
                </div>
                <div>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Step {s.step}</p>
                  <h4 className="text-lg font-black text-gray-900 dark:text-white mb-2">{s.title}</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <p className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Frequently Asked</p>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">Farming Questions Answered</h2>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((f, i) => <FAQ key={i} q={f.q} a={f.a} />)}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24 px-6" style={{ background: 'linear-gradient(135deg, #022c22, #064e3b, #0c4a6e)' }}>
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover" />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="relative z-10 max-w-2xl mx-auto text-center text-white">
          <GiWheat className="text-6xl text-emerald-300/30 mx-auto mb-6" />
          <h2 className="text-4xl font-black mb-4">Let AI Plan Your Perfect Crop</h2>
          <p className="text-emerald-100 mb-8 text-lg">Enter your farm details and receive a complete, personalised crop plan in under 30 seconds.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard/crop"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-400 to-teal-500 text-emerald-950 font-black px-8 py-4 rounded-full text-lg shadow-2xl hover:-translate-y-1 transition-all">
              <GiSprout size={22} /> Get AI Crop Recommendations
            </Link>
            <Link to="/signup"
              className="inline-flex items-center gap-3 bg-white/10 border border-white/20 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all">
              Create Free Account
            </Link>
          </div>
        </motion.div>
      </section>

      <PublicFooter />
    </div>
  );
};

export default CropInfoPage;
