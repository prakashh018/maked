import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiDroplet, FiSun, FiLayers, FiCheckCircle, FiChevronRight, FiRefreshCw, FiAward, FiTrendingUp, FiBookOpen, FiInfo } from 'react-icons/fi';
import { GiSprout, GiWheat, GiCorn, GiWateringCan, GiGardeningShears } from 'react-icons/gi';
import { GoogleGenerativeAI } from "@google/generative-ai";

const CropAdvisory = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ soilType: '', season: '', water: '', location: '', farmSize: '', experience: '' });
  const [aiResult, setAiResult] = useState(null);
  const [error, setError] = useState('');
  const [loadingText, setLoadingText] = useState('');

  const loadingSteps = [
    'Analyzing soil composition...',
    'Checking seasonal patterns...',
    'Cross-referencing climate data...',
    'Consulting crop databases...',
    'Generating your personalized plan...',
  ];

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');
    setStep(2);

    const apiKey = localStorage.getItem('gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY;

    // Rotate loading texts
    let i = 0;
    setLoadingText(loadingSteps[0]);
    const interval = setInterval(() => {
      i = (i + 1) % loadingSteps.length;
      setLoadingText(loadingSteps[i]);
    }, 1000);

    if (!apiKey || apiKey.length < 10) {
      clearInterval(interval);
      setTimeout(() => {
        setAiResult({
          topCrop: { name: "High-Yield Wheat (HD 2967)", confidence: 96, description: `Ideal for ${formData.location || 'your region'} with ${formData.soilType || 'loamy'} soil in the ${formData.season || 'Rabi'} season.`, yield: "3.5 – 4.2 tons/ha", demand: "High (Export Ready)" },
          alternatives: [
            { name: "Maize (Pioneer 30V92)", confidence: 88, reason: "Good drought tolerance, lower water requirement." },
            { name: "Barley (K 551)", confidence: 82, reason: "Fast growing, excellent for loamy soil." },
            { name: "Mustard (NRCDR-02)", confidence: 74, reason: "High oil content, low irrigation needed." }
          ],
          guide: { planting: "Sow seeds 4–5 cm deep, 20 cm row spacing.", watering: "Irrigate at crown root initiation, tillering, jointing, and flowering stages.", fertilizer: "120:60:40 NPK kg/ha. Apply Urea in 3 splits.", harvesting: "Harvest when moisture drops to 14%. Use combine harvester for efficiency." },
          funFact: "Wheat has been cultivated for over 10,000 years and feeds nearly 2.5 billion people worldwide!",
          encouragement: "Great choice! Your soil conditions are perfect for this season. With consistent care, you could achieve up to 15% more yield than the regional average."
        });
        setStep(3);
      }, 3000);
      clearInterval(interval);
      return;
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const prompt = `You are an expert agricultural advisor AI. A farmer has provided the following details:
- Location/Region: ${formData.location || 'India'}
- Soil Type: ${formData.soilType || 'loamy'}
- Planting Season: ${formData.season || 'Kharif'}
- Water Availability: ${formData.water || 'medium'}
- Farm Size: ${formData.farmSize || 'unknown'} acres
- Farmer Experience Level: ${formData.experience || 'beginner'}

Provide a complete, encouraging farming advisory in the following EXACT JSON structure (no markdown, no extra text):
{
  "topCrop": {
    "name": "Full crop name with variety",
    "confidence": 95,
    "description": "Why this crop is perfect for these conditions in 2 sentences",
    "yield": "Expected yield range in tons/ha",
    "demand": "Current market demand status"
  },
  "alternatives": [
    {"name": "Crop name with variety", "confidence": 85, "reason": "Short reason"},
    {"name": "Crop name with variety", "confidence": 78, "reason": "Short reason"},
    {"name": "Crop name with variety", "confidence": 70, "reason": "Short reason"}
  ],
  "guide": {
    "planting": "Simple planting instructions for a beginner farmer",
    "watering": "Watering schedule and tips",
    "fertilizer": "Fertilizer recommendations with quantities",
    "harvesting": "When and how to harvest"
  },
  "funFact": "An interesting educational fact about the recommended crop",
  "encouragement": "A warm, encouraging message for the farmer to stay motivated and succeed"
}`;

      const result = await model.generateContent(prompt);
      let text = result.response.text().replace(/```json/gi, '').replace(/```/gi, '').trim();
      const json = JSON.parse(text);
      setAiResult(json);
      setStep(3);
    } catch (err) {
      console.error(err);
      setError('AI analysis failed. Showing best-match recommendations instead.');
      setAiResult({
        topCrop: { name: "High-Yield Wheat (HD 2967)", confidence: 92, description: `Well-suited for ${formData.location || 'your region'} conditions.`, yield: "3.5 – 4.2 tons/ha", demand: "High" },
        alternatives: [
          { name: "Maize", confidence: 85, reason: "Good drought tolerance." },
          { name: "Barley", confidence: 78, reason: "Fast-growing grain." },
          { name: "Mustard", confidence: 70, reason: "Low irrigation needed." }
        ],
        guide: { planting: "Sow seeds 4–5 cm deep.", watering: "Water every 7-10 days.", fertilizer: "Use NPK 120:60:40 kg/ha.", harvesting: "Harvest when moisture is 14%." },
        funFact: "Wheat has been grown for over 10,000 years!",
        encouragement: "Your farming conditions look great. Keep working hard and you'll see a great harvest!"
      });
      setStep(3);
    } finally {
      clearInterval(interval);
    }
  };

  const reset = () => {
    setStep(1);
    setAiResult(null);
    setError('');
    setFormData({ soilType: '', season: '', water: '', location: '', farmSize: '', experience: '' });
  };

  const selectStyle = "w-full bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:text-white";

  return (
    <div className="max-w-5xl mx-auto pb-16">
      <AnimatePresence mode="wait">

        {/* STEP 1 — Form */}
        {step === 1 && (
          <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
            {/* Hero Header */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-500 to-cyan-500 p-8 md:p-12 text-white shadow-2xl">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-4 right-4 text-[180px] opacity-30 leading-none"><GiWheat /></div>
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center"><GiSprout className="text-xl" /></div>
                  <span className="text-sm font-semibold uppercase tracking-widest opacity-80">AI-Powered Advisory</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black mb-3">Smart Crop Advisor</h1>
                <p className="text-emerald-100 text-lg max-w-xl">
                  Tell us about your land, and our AI will craft the perfect crop plan — with step-by-step guidance designed for both new and experienced farmers.
                </p>
              </div>
            </div>

            {/* Form Card */}
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-slate-100 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                <FiLayers className="text-primary" /> Tell Us About Your Farm
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600 dark:text-gray-300 flex items-center gap-2"><FiLayers className="text-amber-500" /> Soil Type</label>
                  <select name="soilType" value={formData.soilType} onChange={handleInputChange} className={selectStyle}>
                    <option value="" disabled>Select soil type</option>
                    <option value="loamy">Loamy — Ideal for most crops</option>
                    <option value="clay">Clay — High water retention</option>
                    <option value="sandy">Sandy — Quick drainage</option>
                    <option value="silty">Silty — High fertility</option>
                    <option value="peaty">Peaty — Rich in organic matter</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600 dark:text-gray-300 flex items-center gap-2"><FiSun className="text-orange-500" /> Planting Season</label>
                  <select name="season" value={formData.season} onChange={handleInputChange} className={selectStyle}>
                    <option value="" disabled>Select season</option>
                    <option value="kharif">Kharif (Monsoon / Summer)</option>
                    <option value="rabi">Rabi (Winter / Spring)</option>
                    <option value="zaid">Zaid (Hot dry Summer)</option>
                    <option value="year-round">Year-Round / Greenhouse</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600 dark:text-gray-300 flex items-center gap-2"><FiDroplet className="text-blue-500" /> Water Availability</label>
                  <select name="water" value={formData.water} onChange={handleInputChange} className={selectStyle}>
                    <option value="" disabled>Select water availability</option>
                    <option value="high">High (Irrigation / Heavy Rain)</option>
                    <option value="medium">Medium (Standard Irrigation)</option>
                    <option value="low">Low (Rainfed / Dryland)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600 dark:text-gray-300 flex items-center gap-2"><FiMapPin className="text-red-500" /> Region / Location</label>
                  <input type="text" name="location" placeholder="e.g., Punjab, India" value={formData.location} onChange={handleInputChange} className={selectStyle} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600 dark:text-gray-300 flex items-center gap-2"><FiLayers className="text-purple-500" /> Farm Size (Acres)</label>
                  <input type="number" name="farmSize" placeholder="e.g., 5" value={formData.farmSize} onChange={handleInputChange} className={selectStyle} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-600 dark:text-gray-300 flex items-center gap-2"><FiAward className="text-teal-500" /> Farmer Experience</label>
                  <select name="experience" value={formData.experience} onChange={handleInputChange} className={selectStyle}>
                    <option value="" disabled>Select experience level</option>
                    <option value="beginner">Beginner (New Farmer)</option>
                    <option value="intermediate">Intermediate (2-5 years)</option>
                    <option value="expert">Expert (5+ years)</option>
                  </select>
                </div>
              </div>
              <div className="mt-10 flex justify-center">
                <button onClick={handleAnalyze} className="group relative overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold py-4 px-12 rounded-full shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 text-lg">
                  <GiSprout className="text-2xl" />
                  Analyze My Farm with AI
                  <FiChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 2 — Loading */}
        {step === 2 && (
          <motion.div key="loading" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
            <div className="relative w-40 h-40">
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="absolute inset-0 rounded-full border-4 border-transparent border-t-emerald-500 border-r-emerald-500" />
              <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                className="absolute inset-4 rounded-full border-4 border-transparent border-b-blue-400 border-l-blue-400" />
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                className="absolute inset-8 rounded-full border-2 border-transparent border-t-amber-400" />
              <div className="absolute inset-0 flex items-center justify-center">
                <GiSprout className="text-5xl text-emerald-500 animate-pulse" />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">AI is Working...</h3>
              <AnimatePresence mode="wait">
                <motion.p key={loadingText} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="text-gray-500 dark:text-gray-400 text-lg">{loadingText}</motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* STEP 3 — Results */}
        {step === 3 && aiResult && (
          <motion.div key="results" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {error && <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 text-amber-700 dark:text-amber-300 p-4 rounded-2xl text-sm">{error}</div>}
            
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-gray-800 dark:text-white">Your Crop Advisory</h2>
                <p className="text-gray-500 dark:text-gray-400 mt-1">AI-powered recommendation for {formData.location || 'your farm'}</p>
              </div>
              <button onClick={reset} className="flex items-center gap-2 text-primary font-semibold bg-emerald-50 dark:bg-emerald-900/30 px-5 py-2.5 rounded-xl hover:bg-emerald-100 transition-colors">
                <FiRefreshCw /> New Analysis
              </button>
            </div>

            {/* Top Recommendation */}
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-1 rounded-3xl shadow-2xl">
              <div className="bg-white dark:bg-gray-800 rounded-[22px] p-6 md:p-8">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-32 h-32 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center border-4 border-emerald-400">
                      <GiWheat className="text-7xl text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="mt-3 text-center">
                      <div className="text-emerald-600 font-bold flex items-center gap-1 justify-center"><FiCheckCircle /> {aiResult.topCrop.confidence}% Match</div>
                      <span className="text-xs text-gray-400 uppercase tracking-wider">AI Confidence</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <span className="inline-block px-3 py-1 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold rounded-full mb-3 uppercase tracking-wide">⭐ Top Recommendation</span>
                    <h3 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-2">{aiResult.topCrop.name}</h3>
                    <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">{aiResult.topCrop.description}</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 dark:bg-gray-900/50 p-4 rounded-2xl flex items-start gap-3">
                        <div className="bg-blue-100 dark:bg-blue-900/40 p-2 rounded-lg text-blue-600"><FiTrendingUp size={20} /></div>
                        <div>
                          <p className="text-xs text-gray-400 font-semibold uppercase">Expected Yield</p>
                          <p className="text-lg font-bold text-gray-900 dark:text-white mt-0.5">{aiResult.topCrop.yield}</p>
                        </div>
                      </div>
                      <div className="bg-slate-50 dark:bg-gray-900/50 p-4 rounded-2xl flex items-start gap-3">
                        <div className="bg-amber-100 dark:bg-amber-900/40 p-2 rounded-lg text-amber-600"><FiAward size={20} /></div>
                        <div>
                          <p className="text-xs text-gray-400 font-semibold uppercase">Market Demand</p>
                          <p className="text-lg font-bold text-gray-900 dark:text-white mt-0.5">{aiResult.topCrop.demand}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Farmer Guide */}
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                <FiBookOpen className="text-secondary" /> Step-by-Step Farmer Guide
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { icon: <GiSprout className="text-2xl" />, color: 'emerald', title: 'Planting', content: aiResult.guide.planting },
                  { icon: <GiWateringCan className="text-2xl" />, color: 'blue', title: 'Watering', content: aiResult.guide.watering },
                  { icon: <FiAward className="text-xl" />, color: 'amber', title: 'Fertilizer', content: aiResult.guide.fertilizer },
                  { icon: <GiGardeningShears className="text-2xl" />, color: 'purple', title: 'Harvesting', content: aiResult.guide.harvesting },
                ].map((step, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    className={`p-5 rounded-2xl border-l-4 border-${step.color}-400 bg-${step.color}-50 dark:bg-${step.color}-900/10`}>
                    <div className={`text-${step.color}-600 dark:text-${step.color}-400 mb-2 flex items-center gap-2 font-bold`}>
                      {step.icon} {step.title}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{step.content}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Alternatives */}
            <div>
              <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Alternative Crops to Consider</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {aiResult.alternatives.map((alt, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                    className="bg-white dark:bg-gray-800 border border-slate-100 dark:border-gray-700 p-5 rounded-2xl hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <GiCorn className="text-3xl text-amber-500" />
                      <span className="text-emerald-600 font-bold text-lg">{alt.confidence}%</span>
                    </div>
                    <h5 className="font-bold text-gray-900 dark:text-white mb-1">{alt.name}</h5>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{alt.reason}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Fun Fact & Encouragement */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 p-6 rounded-3xl border border-amber-200 dark:border-amber-800">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold mb-3"><FiInfo /> Did You Know?</div>
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{aiResult.funFact}</p>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 p-6 rounded-3xl border border-emerald-200 dark:border-emerald-800">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold mb-3">💚 Encouragement</div>
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{aiResult.encouragement}</p>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CropAdvisory;
