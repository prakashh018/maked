import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle, FiAlertTriangle, FiCamera, FiCpu, FiClipboard } from 'react-icons/fi';
import { GiSprout, GiWheat } from 'react-icons/gi';
import PublicNavbar from '../../components/PublicNavbar';
import PublicFooter from '../../components/PublicFooter';

const diseases = [
  {
    name: 'Early Blight',
    crop: 'Tomato, Potato',
    severity: 'High',
    symptoms: 'Dark brown circular spots with concentric yellow rings. Begins on older leaves and progresses upward.',
    cause: 'Fungus: Alternaria solani. Spreads rapidly in warm, humid conditions.',
    remedy: 'Remove affected leaves immediately. Spray Mancozeb or Chlorothalonil. Ensure adequate air circulation. Avoid overhead watering.',
    prevention: 'Use certified disease-free seeds. Practise crop rotation. Avoid excessive nitrogen application.',
  },
  {
    name: 'Powdery Mildew',
    crop: 'Wheat, Grapes, Cucurbits',
    severity: 'Medium',
    symptoms: 'White powdery coating on leaf surfaces, stems, and buds. Leaves curl, yellow, and drop prematurely.',
    cause: 'Fungal pathogens. Favoured by warm days, cool nights, and low humidity conditions.',
    remedy: 'Spray sulphur-based fungicides or potassium bicarbonate. Neem oil is an effective organic alternative.',
    prevention: 'Plant resistant varieties. Avoid overcrowding. Ensure adequate sunlight and air movement.',
  },
  {
    name: 'Rice Blast',
    crop: 'Rice',
    severity: 'Very High',
    symptoms: 'Diamond-shaped grey lesions with brown borders on leaves. Neck rot occurs in severe infections causing complete panicle death.',
    cause: 'Fungus: Magnaporthe oryzae. Spreads in cool (10–15°C), humid conditions with high nitrogen levels.',
    remedy: 'Apply Tricyclazole or Isoprothiolane at the first sign of infection. Avoid excessive nitrogen fertilization.',
    prevention: 'Grow blast-resistant varieties (e.g., IR 64). Maintain balanced NPK fertilization.',
  },
  {
    name: 'Yellow Rust',
    crop: 'Wheat, Barley',
    severity: 'High',
    symptoms: 'Yellow-orange pustules arranged in stripe patterns along leaves. Causes significant yield loss if untreated.',
    cause: 'Fungus: Puccinia striiformis. Thrives in cool (10–15°C) and moist weather conditions.',
    remedy: 'Spray Propiconazole or Tebuconazole at the yellow flag leaf stage for maximum effectiveness.',
    prevention: 'Plant rust-resistant varieties. Sow early. Avoid excess nitrogen fertilization.',
  },
  {
    name: 'Downy Mildew',
    crop: 'Pearl Millet, Maize, Grapevine',
    severity: 'High',
    symptoms: 'Yellow patches on the upper leaf surface with white or grey fungal sporulation on the underside.',
    cause: 'Oomycete pathogens. Favoured by cool and wet weather with high humidity.',
    remedy: 'Apply Metalaxyl-M combined with Mancozeb. Remove and burn infected plants immediately to prevent spread.',
    prevention: 'Treat seeds with Metalaxyl before sowing. Practise strict crop rotation and maintain weed-free fields.',
  },
  {
    name: 'Leaf Curl Virus',
    crop: 'Cotton, Tomato, Chilli',
    severity: 'Very High',
    symptoms: 'Leaves curl upward and inward. Veins become thick and prominent. Plants are stunted and produce no economically viable yield.',
    cause: 'Begomovirus transmitted by whiteflies. There is no cure once a plant is infected.',
    remedy: 'Uproot and destroy infected plants immediately to prevent spread to healthy plants. Control whitefly populations aggressively.',
    prevention: 'Plant virus-resistant varieties. Apply systemic insecticides early in the season to control whitefly vectors.',
  },
];

const severityStyle = (s) => ({
  'Very High': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  'High':      'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
  'Medium':    'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
}[s] || '');

const DiseasePage = () => (
  <div className="min-h-screen bg-slate-50 dark:bg-gray-950">
    <PublicNavbar />

    {/* Hero */}
    <section className="relative pt-32 pb-20 px-6 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1c0000, #7f1d1d, #991b1b, #0c4a6e)' }}>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601598851547-4302969d0614?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10" />
      <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
        <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="text-sm font-bold text-red-300 uppercase tracking-widest mb-4">
          Plant Disease Detection
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-black mb-5">
          Identify and Treat <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 to-rose-400">Crop Diseases</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="text-lg text-red-100/80 max-w-2xl mx-auto mb-8">
          Upload a photo of your plant leaf — our Gemini AI instantly identifies the disease and provides a full treatment plan. Browse our disease reference guide below.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Redirect to disease detection page in dashboard */}
          <Link to="/dashboard/disease"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-red-400 to-rose-500 text-white font-black px-7 py-3.5 rounded-full shadow-xl hover:-translate-y-1 transition-all">
            Scan My Plant with AI <FiArrowRight />
          </Link>
          <Link to="/signup"
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/20 transition-all">
            Create Free Account
          </Link>
        </motion.div>
      </div>
    </section>

    {/* How it works */}
    <section className="max-w-4xl mx-auto px-6 py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
        <p className="text-sm font-bold text-red-600 uppercase tracking-widest mb-2">How It Works</p>
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">AI Diagnosis in Three Steps</h2>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: <FiCamera size={28} />, iconBg: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400', step: '01', title: 'Photograph the Plant', desc: 'Take a clear photo of the affected leaf or plant part in natural light. Show both the upper and lower surfaces of the leaf if possible.' },
          { icon: <FiCpu size={28} />, iconBg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400', step: '02', title: 'AI Analysis', desc: 'Our Gemini Vision AI scans the image, identifies disease patterns, and cross-references against a database of over 200 plant diseases.' },
          { icon: <FiClipboard size={28} />, iconBg: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400', step: '03', title: 'Receive Treatment Plan', desc: 'Get the disease name, severity rating, organic and chemical remedies, prevention tips, and expected recovery timeline.' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-900 rounded-3xl p-7 shadow-sm border border-slate-100 dark:border-gray-800 text-center">
            <div className={`w-16 h-16 rounded-2xl ${s.iconBg} flex items-center justify-center mx-auto mb-4`}>
              {s.icon}
            </div>
            <p className="text-4xl font-black text-slate-100 dark:text-gray-800 mb-2">{s.step}</p>
            <h4 className="font-black text-gray-900 dark:text-white text-lg mb-2">{s.title}</h4>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Disease Database */}
    <section className="bg-white dark:bg-gray-900 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <p className="text-sm font-bold text-red-600 uppercase tracking-widest mb-2">Disease Reference</p>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">Common Crop Diseases</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-3 text-sm">Detailed reference for symptoms, causes, treatment, and prevention.</p>
        </motion.div>
        <div className="space-y-5">
          {diseases.map((d, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="bg-slate-50 dark:bg-gray-800/50 border border-slate-200 dark:border-gray-700 rounded-3xl p-7">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <h3 className="text-xl font-black text-gray-900 dark:text-white">{d.name}</h3>
                <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-bold ${severityStyle(d.severity)}`}>
                  <FiAlertTriangle size={11} /> {d.severity} Risk
                </span>
                <span className="text-xs text-gray-400 font-medium ml-auto">Affects: {d.crop}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                {[
                  { label: 'Symptoms',  text: d.symptoms, border: 'border-l-amber-400  bg-amber-50  dark:bg-amber-900/10'  },
                  { label: 'Cause',     text: d.cause,    border: 'border-l-blue-400   bg-blue-50   dark:bg-blue-900/10'   },
                  { label: 'Treatment', text: d.remedy,   border: 'border-l-emerald-400 bg-emerald-50 dark:bg-emerald-900/10' },
                ].map((info, j) => (
                  <div key={j} className={`border-l-4 ${info.border} p-4 rounded-r-xl`}>
                    <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5">{info.label}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{info.text}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-start gap-2 text-sm text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-900 p-3.5 rounded-xl">
                <FiCheckCircle className="flex-shrink-0 mt-0.5" size={15} />
                <span><strong>Prevention:</strong> {d.prevention}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="relative overflow-hidden py-24 px-6" style={{ background: 'linear-gradient(135deg, #1c0000, #7f1d1d, #0c4a6e)' }}>
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1601598851547-4302969d0614?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover" />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="relative z-10 max-w-2xl mx-auto text-center text-white">
        <h2 className="text-4xl font-black mb-4">Catch Diseases Before They Spread</h2>
        <p className="text-red-100 mb-8 text-lg">Early detection prevents crop loss. Sign up and use our AI disease scanner free of charge.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/dashboard/disease"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-red-400 to-rose-500 text-white font-black px-8 py-4 rounded-full text-lg shadow-2xl hover:-translate-y-1 transition-all">
            <GiSprout size={20} /> Scan My Plant Now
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

export default DiseasePage;
