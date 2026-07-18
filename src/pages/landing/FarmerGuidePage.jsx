import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { GiSprout, GiWheat, GiFarmer, GiWateringCan } from 'react-icons/gi';
import PublicNavbar from '../../components/PublicNavbar';
import PublicFooter from '../../components/PublicFooter';

const tipCategories = [
  {
    category: 'Soil and Nutrition',
    gradient: 'from-amber-500 to-orange-600',
    items: [
      'Test your soil pH before every season. Ideal pH is 6.0–7.0 for most crops.',
      'Add farmyard manure (10 t/ha) to improve soil organic matter before planting.',
      'Never apply urea fertilizer on wet soil — it evaporates as ammonia and is wasted.',
      'Zinc deficiency shows as white or yellow stripes on young leaves. Apply 25 kg/ha Zinc Sulphate.',
      'Green manure crops such as Dhaincha or Sunn hemp can replace 40–50 kg/ha of nitrogen.',
    ],
  },
  {
    category: 'Water Management',
    gradient: 'from-blue-500 to-indigo-600',
    items: [
      'Drip irrigation saves 40–50% water while increasing yield by up to 40% versus flood irrigation.',
      'Irrigate early morning (6–8 AM) to minimise evaporation losses.',
      'Do not irrigate just before or during forecast rainfall — monitor weather closely.',
      'Critical irrigation stages for wheat: crown root initiation, tillering, jointing, and heading.',
      'For rice, maintain 5 cm water depth. Drain two weeks before harvest.',
    ],
  },
  {
    category: 'Pest and Disease Control',
    gradient: 'from-red-500 to-rose-600',
    items: [
      'Walk through your field every 3–4 days to detect pest or disease outbreaks early.',
      'Use yellow sticky traps to monitor whitefly and thrip populations.',
      'Apply pesticides in early morning or late evening to avoid harming pollinator bees.',
      'Never mix pesticides without checking compatibility — this can cause serious crop damage.',
      'Release Trichogramma cards for biological stem borer control in rice fields.',
    ],
  },
  {
    category: 'Profit Maximisation',
    gradient: 'from-emerald-500 to-teal-600',
    items: [
      'Compare prices from 3–4 mandis before selling — prices can vary by 10–20%.',
      'Grade your produce: A-grade quality commands a 15–25% price premium.',
      'Store onions and potatoes in ventilated sheds with gunny bags — avoid polythene bags.',
      'Form a Farmer Producer Organisation (FPO) to gain stronger collective bargaining power.',
      'Always compare the mandi price against the Government MSP before selling your crop.',
    ],
  },
  {
    category: 'Beginner Essentials',
    gradient: 'from-purple-500 to-violet-600',
    items: [
      'Start with 0.5–1 acre for your first season to learn the basics without large financial risk.',
      'Keep a farming diary recording planting dates, inputs used, weather events, and final yield.',
      'Attend your local Kisan Mela (farmer fair) to learn about new seed varieties and technologies.',
      'Kisan Credit Card (KCC) provides low-interest crop loans — apply at any nationalised bank.',
      'PM Fasal Bima Yojana crop insurance protects you against drought, flood, and hail damage.',
    ],
  },
];

const govSchemes = [
  { name: 'PM Kisan Samman Nidhi', desc: 'Rs 6,000 per year in direct income support for small and marginal farmers.', tag: 'Income Support' },
  { name: 'PM Fasal Bima Yojana', desc: 'Low-premium crop insurance covering losses due to natural disasters and pests.', tag: 'Insurance' },
  { name: 'eNAM Platform', desc: 'Electronic national agriculture marketplace enabling farmers to access the best market prices.', tag: 'Market Access' },
  { name: 'Kisan Call Centre', desc: 'Toll-free agricultural helpline at 1800-180-1551 providing expert advisory in regional languages.', tag: 'Free Helpline' },
];

const referenceData = [
  { crop: 'Wheat',     npk: '120:60:40',  irr: '4–6',      yield: '3.5–5.0 t/ha' },
  { crop: 'Rice',      npk: '120:60:60',  irr: 'Flooded',  yield: '4.0–6.0 t/ha' },
  { crop: 'Maize',     npk: '150:75:75',  irr: '5–6',      yield: '5.0–8.0 t/ha' },
  { crop: 'Soybean',   npk: '30:60:40',   irr: '3–4',      yield: '2.0–3.0 t/ha' },
  { crop: 'Sunflower', npk: '90:60:60',   irr: '3–4',      yield: '1.5–2.5 t/ha' },
  { crop: 'Onion',     npk: '100:50:80',  irr: '8–10',     yield: '20–30 t/ha'   },
  { crop: 'Tomato',    npk: '100:60:100', irr: '10–12',    yield: '25–40 t/ha'   },
  { crop: 'Cotton',    npk: '120:60:60',  irr: '5–6',      yield: '2.0–3.5 t/ha' },
];

const FarmerGuidePage = () => (
  <div className="min-h-screen bg-slate-50 dark:bg-gray-950">
    <PublicNavbar />

    {/* Hero */}
    <section className="relative pt-32 pb-20 px-6 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #022c22, #064e3b, #1e3a5f)' }}>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10" />
      <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
        <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="text-sm font-bold text-emerald-300 uppercase tracking-widest mb-4">
          Farmer Knowledge Base
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-black mb-5">
          The Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-400">Farmer Guide</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-lg text-emerald-100/80 max-w-2xl mx-auto mb-8">
          Expert tips, government schemes, fertilizer references, and best practices — everything a farmer needs to succeed, in one place.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Redirect to AI Crop Advisory after login */}
          <Link to="/dashboard/crop"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-emerald-950 font-black px-7 py-3.5 rounded-full shadow-xl hover:-translate-y-1 transition-all">
            Get AI Farm Advisory <FiArrowRight />
          </Link>
          <Link to="/signup"
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/20 transition-all">
            Create Free Account
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Tips Section */}
    <section className="max-w-6xl mx-auto px-6 py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <p className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Expert Tips</p>
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">Practical Farming Tips by Category</h2>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tipCategories.map((cat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
            className="bg-white dark:bg-gray-900 rounded-3xl p-7 shadow-sm border border-slate-100 dark:border-gray-800">
            <div className={`inline-block bg-gradient-to-r ${cat.gradient} text-white text-xs font-bold px-4 py-2 rounded-full mb-5 uppercase tracking-wider`}>
              {cat.category}
            </div>
            <ul className="space-y-3">
              {cat.items.map((tip, j) => (
                <li key={j} className="flex gap-3 items-start">
                  <FiCheckCircle className="text-emerald-500 flex-shrink-0 mt-0.5" size={15} />
                  <span className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Government Schemes */}
    <section className="bg-gradient-to-br from-slate-900 to-emerald-950 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <p className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-2">Government Support</p>
          <h2 className="text-3xl md:text-4xl font-black text-white">Schemes and Resources for Farmers</h2>
          <p className="text-gray-400 mt-3 text-sm">Know your entitlements. Every Indian farmer qualifies for these programmes.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {govSchemes.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              whileHover={{ y: -3 }}
              className="bg-white/5 border border-white/10 hover:bg-white/10 rounded-2xl p-6 transition-all">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-white">{r.name}</h4>
                <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full font-semibold flex-shrink-0 ml-3">{r.tag}</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Reference Table */}
    <section className="max-w-5xl mx-auto px-6 py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
        <p className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Quick Reference</p>
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">Fertilizer and Irrigation Reference</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Standard NPK requirements, irrigation frequency, and yield potential by crop.</p>
      </motion.div>
      <div className="overflow-x-auto rounded-2xl shadow-sm border border-slate-200 dark:border-gray-700">
        <table className="w-full bg-white dark:bg-gray-900 text-sm">
          <thead>
            <tr className="bg-emerald-50 dark:bg-emerald-900/30">
              <th className="text-left p-4 font-bold text-gray-700 dark:text-gray-200">Crop</th>
              <th className="text-left p-4 font-bold text-gray-700 dark:text-gray-200">NPK (kg/ha)</th>
              <th className="text-left p-4 font-bold text-gray-700 dark:text-gray-200">Irrigations</th>
              <th className="text-left p-4 font-bold text-gray-700 dark:text-gray-200">Yield Potential</th>
            </tr>
          </thead>
          <tbody>
            {referenceData.map((row, i) => (
              <tr key={i} className={`border-t border-slate-100 dark:border-gray-800 ${i % 2 === 1 ? 'bg-slate-50/60 dark:bg-gray-800/30' : ''}`}>
                <td className="p-4 font-semibold text-gray-800 dark:text-gray-100">{row.crop}</td>
                <td className="p-4 text-gray-600 dark:text-gray-300 font-mono text-xs">{row.npk}</td>
                <td className="p-4 text-gray-600 dark:text-gray-300">{row.irr}</td>
                <td className="p-4 text-emerald-600 dark:text-emerald-400 font-bold">{row.yield}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    {/* CTA */}
    <section className="relative overflow-hidden py-24 px-6" style={{ background: 'linear-gradient(135deg, #022c22, #064e3b, #0c4a6e)' }}>
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover" />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="relative z-10 max-w-2xl mx-auto text-center text-white">
        <GiFarmer className="text-7xl text-emerald-300/30 mx-auto mb-6" />
        <h2 className="text-4xl font-black mb-4">Put This Knowledge Into Practice</h2>
        <p className="text-emerald-100 mb-8 text-lg">SmartCrop's AI advisor applies all of this knowledge to your specific farm. Get a personalised plan in seconds.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/dashboard/crop"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-400 to-teal-500 text-emerald-950 font-black px-8 py-4 rounded-full text-lg shadow-2xl hover:-translate-y-1 transition-all">
            <GiSprout size={22} /> Get My AI Farm Plan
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

export default FarmerGuidePage;
