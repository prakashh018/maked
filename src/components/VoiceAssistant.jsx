import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMic, FiX, FiVolume2, FiCpu } from 'react-icons/fi';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { useTranslation } from 'react-i18next';

const VoiceAssistant = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');

  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  useEffect(() => {
    // Initialize Web Speech API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      // Set language dynamically based on current app language
      recognitionRef.current.lang = i18n.language === 'ta' ? 'ta-IN' : 'en-IN';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
      };

      recognitionRef.current.onresult = (event) => {
        const text = event.results[0][0].transcript;
        setTranscript(text);
        processWithAI(text);
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech Recognition Error", event.error);
        setIsListening(false);
        setResponse('Sorry, I could not hear you clearly. Please try again.');
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleAssistant = () => {
    if (isOpen) {
      closeAssistant();
    } else {
      setIsOpen(true);
      startListening();
    }
  };

  const closeAssistant = () => {
    setIsOpen(false);
    setIsListening(false);
    setIsProcessing(false);
    setIsSpeaking(false);
    setTranscript('');
    setResponse('');
    if (recognitionRef.current) recognitionRef.current.stop();
    if (synthRef.current) synthRef.current.cancel();
  };

  const startListening = () => {
    setTranscript('');
    setResponse('');
    if (synthRef.current) synthRef.current.cancel(); // Stop speaking if it was
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error("Recognition already started", e);
      }
    } else {
      setResponse("Voice recognition is not supported in this browser.");
    }
  };

  const processWithAI = async (text) => {
    setIsProcessing(true);
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey || apiKey === 'your_actual_api_key_here') {
        const msg = "Please add your Gemini API key in the configuration to use the AI.";
        setResponse(msg);
        speakResponse(msg);
        setIsProcessing(false);
        return;
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const prompt = `You are a helpful agricultural AI voice assistant talking to a farmer who may not be able to read. 
The farmer just said: "${text}". 
Respond clearly, simply, and very concisely in 1-2 short sentences maximum. Be encouraging and helpful.
IMPORTANT: You MUST respond in ${i18n.language === 'ta' ? 'Tamil' : 'English'} language.`;

      const result = await model.generateContent(prompt);
      const aiResponse = await result.response.text();

      setResponse(aiResponse);
      speakResponse(aiResponse);
    } catch (error) {
      console.error("AI Error:", error);
      const msg = i18n.language === 'ta' ? "மன்னிக்கவும், நெட்வொர்க்குடன் இணைப்பதில் சிக்கல் உள்ளது." : "Sorry, I am having trouble connecting to the network.";
      setResponse(msg);
      speakResponse(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const speakResponse = (text) => {
    if (!synthRef.current) return;

    setIsSpeaking(true);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = i18n.language === 'ta' ? 'ta-IN' : 'en-IN';

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    synthRef.current.speak(utterance);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={toggleAssistant}
        className="fixed bottom-24 md:bottom-8 right-6 w-14 h-14 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-[0_4px_20px_rgba(22,163,74,0.5)] flex items-center justify-center transition-transform hover:scale-110 z-[100]"
        aria-label="Voice Assistant"
      >
        <FiMic size={24} className={isListening ? "animate-pulse" : ""} />
      </button>

      {/* Voice Assistant Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-40 md:bottom-28 right-6 w-[calc(100vw-3rem)] md:w-96 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden z-[100] flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2">
                <FiMic /> AI Voice Assistant
              </h3>
              <button onClick={closeAssistant} className="p-1 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
                <FiX size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 flex flex-col gap-6 h-64 overflow-y-auto">

              {/* Status Indicator */}
              <div className="flex justify-center">
                {isListening && (
                  <div className="flex flex-col items-center text-green-500">
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center animate-pulse">
                      <FiMic size={32} />
                    </div>
                    <span className="mt-2 font-semibold">Listening...</span>
                  </div>
                )}
                {isProcessing && (
                  <div className="flex flex-col items-center text-blue-500">
                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center animate-spin">
                      <FiCpu size={32} />
                    </div>
                    <span className="mt-2 font-semibold">Thinking...</span>
                  </div>
                )}
                {isSpeaking && (
                  <div className="flex flex-col items-center text-purple-500">
                    <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center animate-bounce">
                      <FiVolume2 size={32} />
                    </div>
                    <span className="mt-2 font-semibold">Speaking...</span>
                  </div>
                )}
                {!isListening && !isProcessing && !isSpeaking && !transcript && (
                  <div className="flex flex-col items-center text-gray-400">
                    <button onClick={startListening} className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-green-100 dark:hover:bg-green-900/30 hover:text-green-500 transition-colors">
                      <FiMic size={32} />
                    </button>
                    <span className="mt-2 font-semibold text-sm">Tap to speak</span>
                  </div>
                )}
              </div>

              {/* Transcript & Response Area */}
              <div className="flex flex-col gap-4 mt-2">
                {transcript && (
                  <div className="self-end bg-gray-100 dark:bg-gray-700 px-4 py-3 rounded-2xl rounded-tr-sm max-w-[85%]">
                    <p className="text-gray-800 dark:text-gray-200 text-sm">"{transcript}"</p>
                  </div>
                )}
                {response && (
                  <div className="self-start bg-green-50 dark:bg-green-900/30 px-4 py-3 rounded-2xl rounded-tl-sm max-w-[95%] border border-green-100 dark:border-green-800/50">
                    <p className="text-green-800 dark:text-green-300 text-sm">{response}</p>
                  </div>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VoiceAssistant;
