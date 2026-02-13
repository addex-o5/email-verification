import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import GlassButton from '../ui/GlassButton';
import { useAppContext } from '../../context/AppContext';
import { Sparkles, Code, Rocket, BookOpen } from 'lucide-react';

const Onboarding = ({ onComplete }) => {
  const { setLanguage, languages } = useAppContext();
  const [step, setStep] = useState(1);
  const [level, setLevel] = useState(null);
  const [selectedLang, setSelectedLang] = useState(null);

  const levels = [
    { id: 'beginner', label: 'Absolute Beginner', icon: Sparkles, desc: "Never written a line of code." },
    { id: 'intermediate', label: 'Some Experience', icon: Code, desc: "Know basic loops and variables." },
    { id: 'advanced', label: 'Advanced', icon: Rocket, desc: "Ready for Rust and C++ internals." },
  ];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#020617]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px]" />
      </div>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div
            key="step1"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="w-full max-w-2xl"
          >
            <GlassCard className="p-12 flex flex-col items-center text-center gap-8">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-teal-400 to-purple-600 flex items-center justify-center shadow-2xl shadow-teal-500/20 mb-4">
                <BookOpen size={40} className="text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Welcome to Polyglot Code</h1>
                <p className="text-white/60 text-lg">Master the world's most powerful programming languages in one place.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                {levels.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setLevel(l.id)}
                    className={`p-6 rounded-2xl border transition-all flex flex-col items-center gap-3 ${
                      level === l.id
                        ? 'bg-white/20 border-teal-500/50 shadow-[0_0_20px_rgba(45,212,191,0.2)]'
                        : 'bg-white/5 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <l.icon size={28} className={level === l.id ? 'text-teal-400' : 'text-white/40'} />
                    <span className="text-sm font-bold text-white">{l.label}</span>
                  </button>
                ))}
              </div>
              <GlassButton
                disabled={!level}
                onClick={() => setStep(2)}
                className="w-full py-4 text-lg bg-teal-500/20 hover:bg-teal-500/30 border-teal-500/40"
              >
                Continue
              </GlassButton>
            </GlassCard>
          </motion.div>
        ) : (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="w-full max-w-2xl"
          >
            <GlassCard className="p-12 flex flex-col items-center text-center gap-8">
              <h1 className="text-3xl font-bold text-white mb-2">Pick your first language</h1>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full">
                {languages.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => setSelectedLang(lang.id)}
                    className={`p-4 rounded-xl border transition-all ${
                      selectedLang === lang.id
                        ? 'bg-white/20 border-teal-500/50'
                        : 'bg-white/5 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <span className="text-white font-medium">{lang.name}</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-4 w-full">
                <GlassButton onClick={() => setStep(1)} className="flex-1 py-4 bg-white/5 border-white/10">Back</GlassButton>
                <GlassButton
                  disabled={!selectedLang}
                  onClick={() => {
                    setLanguage(selectedLang);
                    onComplete();
                  }}
                  className="flex-[2] py-4 bg-teal-500/20 hover:bg-teal-500/30 border-teal-500/40"
                >
                  Start Learning
                </GlassButton>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Onboarding;
