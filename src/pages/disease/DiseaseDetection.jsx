import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCamera, FiUpload, FiX, FiCheckCircle, FiAlertTriangle, FiInfo, FiRefreshCw } from 'react-icons/fi';
import { GiSprout } from 'react-icons/gi';
import { GoogleGenerativeAI } from "@google/generative-ai";

// Helper to convert file to base64 for Gemini
async function fileToGenerativePart(file) {
  const base64EncodedDataPromise = new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result.split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
}

const DiseaseDetection = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      setResult(null); // Clear previous results
    }
  };

  const startAnalysis = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

      // Fallback if API key is missing
      if (!apiKey || apiKey === 'your_actual_api_key_here') {
        setTimeout(() => {
          setIsAnalyzing(false);
          setResult({
            disease: "API Key Missing",
            confidence: 0,
            status: "Configuration Needed",
            description: "To unlock the real AI vision capabilities, you need to add your Gemini API key.",
            remedies: [
              "Create a .env.local file in your project root if it doesn't exist.",
              "Add this line: VITE_GEMINI_API_KEY=your_actual_key",
              "Restart your development server (npm run dev)."
            ]
          });
        }, 1500);
        return;
      }

      // Initialize Gemini Model
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const imagePart = await fileToGenerativePart(selectedFile);

      const prompt = `You are an expert agronomist and plant pathologist. 
Analyze this image of a plant/crop leaf. Identify the crop and any disease present.
Respond ONLY with a valid JSON object matching this exact structure, with no extra text or markdown:
{
  "disease": "Name of the disease (or 'Healthy [Crop Name]' if healthy)",
  "confidence": <number between 1-100>,
  "status": "Critical, Moderate, Minor, or Healthy",
  "description": "A short, professional description of what is observed",
  "remedies": ["Remedy 1", "Remedy 2", "Remedy 3"]
}`;

      const apiResult = await model.generateContent([prompt, imagePart]);
      const response = await apiResult.response;
      let text = response.text();

      // Clean up markdown block if present (e.g. ```json ... ```)
      text = text.replace(/```json/gi, '').replace(/```/gi, '').trim();

      const jsonResult = JSON.parse(text);
      setResult(jsonResult);

    } catch (error) {
      console.error("AI Analysis Error:", error);
      setResult({
        disease: "Analysis Failed",
        confidence: 0,
        status: "Error",
        description: "There was an error communicating with the AI service or parsing the result.",
        remedies: ["Check your API key in .env.local", "Ensure you have a stable internet connection", "Try uploading a clearer image"]
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetDetection = () => {
    setSelectedImage(null);
    setSelectedFile(null);
    setResult(null);
    setIsAnalyzing(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <AnimatePresence mode="wait">

        {/* Step 1: Upload or View Image */}
        {!result && (
          <motion.div
            key="upload-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-6"
          >
            <div className="glass-card p-8 md:p-12 text-center min-h-[60vh] flex flex-col items-center justify-center bg-white/60 dark:bg-gray-800/60 rounded-3xl border border-white/40 dark:border-gray-700 shadow-xl backdrop-blur-xl relative overflow-hidden">

              {!selectedImage ? (
                <>
                  <div className="bg-green-100 dark:bg-green-900/30 p-6 rounded-full mb-6">
                    <GiSprout className="text-6xl text-green-600 dark:text-green-400" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Plant Disease Detection</h2>
                  <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-10">
                    Upload or capture a clear image of your crop's leaf. Our AI model will detect diseases and suggest actionable remedies.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                    {/* Hidden Inputs */}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      ref={fileInputRef}
                      onChange={handleImageChange}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      ref={cameraInputRef}
                      onChange={handleImageChange}
                    />

                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 flex items-center justify-center space-x-2 py-4 px-6 bg-white dark:bg-gray-700 border-2 border-dashed border-green-500 text-green-600 dark:text-green-400 rounded-2xl hover:bg-green-50 dark:hover:bg-gray-600 transition-colors cursor-pointer"
                    >
                      <FiUpload size={24} />
                      <span className="font-semibold">Upload Image</span>
                    </button>

                    <button
                      onClick={() => cameraInputRef.current?.click()}
                      className="flex-1 flex items-center justify-center space-x-2 py-4 px-6 bg-green-600 text-white rounded-2xl shadow-md hover:shadow-lg hover:bg-green-700 transition-all active:scale-95 cursor-pointer"
                    >
                      <FiCamera size={24} />
                      <span className="font-semibold">Use Camera</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="w-full flex flex-col items-center">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-8 max-w-md w-full">
                    <img
                      src={selectedImage}
                      alt="Selected Leaf"
                      className={`w-full h-auto object-cover max-h-[400px] transition-all duration-500 ${isAnalyzing ? 'brightness-50 blur-sm scale-105' : 'scale-100'}`}
                    />

                    {/* Scanning Animation Overlay */}
                    {isAnalyzing && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <motion.div
                          animate={{ top: ['0%', '100%', '0%'] }}
                          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                          className="absolute w-full h-1 bg-green-400 shadow-[0_0_15px_rgba(74,222,128,1)] z-10"
                        />
                        <FiRefreshCw className="text-white text-5xl animate-spin z-20 mb-4" />
                        <span className="text-white font-bold text-xl tracking-wider z-20 drop-shadow-md">Analyzing Leaf...</span>
                      </div>
                    )}

                    {!isAnalyzing && (
                      <button
                        onClick={resetDetection}
                        className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg transition-colors"
                      >
                        <FiX size={20} />
                      </button>
                    )}
                  </div>

                  {!isAnalyzing && (
                    <button
                      onClick={startAnalysis}
                      className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 rounded-full shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 text-lg"
                    >
                      <GiSprout size={24} /> Run AI Diagnosis
                    </button>
                  )}
                </div>
              )}

            </div>
          </motion.div>
        )}

        {/* Step 2: Results */}
        {result && (
          <motion.div
            key="result-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Diagnosis Complete</h2>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Image processed successfully</p>
              </div>
              <button
                onClick={resetDetection}
                className="flex items-center gap-2 text-green-600 dark:text-green-400 hover:text-green-800 font-semibold bg-green-50 dark:bg-green-900/30 px-4 py-2 rounded-lg transition-colors"
              >
                <FiCamera /> Scan Another
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Image & Status Column */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white dark:bg-gray-800 rounded-3xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
                  <img src={selectedImage} alt="Analyzed Leaf" className="w-full h-48 object-cover rounded-2xl shadow-inner mb-4" />
                  <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-100 dark:border-red-900/50">
                    <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold">
                      <FiAlertTriangle /> Status
                    </div>
                    <span className="font-bold text-red-600 dark:text-red-400">{result.status}</span>
                  </div>
                </div>
              </div>

              {/* Details & Remedies Column */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 text-xs font-bold rounded-full mb-3 uppercase tracking-wide">
                        <FiCheckCircle /> Pathogen Identified
                      </div>
                      <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white">{result.disease}</h3>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-900/50 px-4 py-2 rounded-xl text-center border border-gray-100 dark:border-gray-700">
                      <span className="block text-2xl font-black text-green-600 dark:text-green-400">{result.confidence}%</span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 font-semibold uppercase">Confidence</span>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                    {result.description}
                  </p>

                  <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                    <FiInfo className="text-blue-500" /> Recommended Actions
                  </h4>
                  <ul className="space-y-3">
                    {result.remedies.map((remedy, idx) => (
                      <li key={idx} className="flex items-start gap-3 bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30">
                        <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="text-gray-700 dark:text-gray-300 font-medium">{remedy}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DiseaseDetection;
