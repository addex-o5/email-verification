import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ChevronDown, User, Flame, Zap } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const Navbar = ({ onOpenDashboard }) => {
  const { language, setLanguage, languages, progress } = useAppContext();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="flex items-center justify-between py-4">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-purple-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <span className="font-bold text-white text-xl">P</span>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            Polyglot Code
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/60">
          <a href="#" className="hover:text-white transition-colors text-white">Learn</a>
          <button onClick={onOpenDashboard} className="hover:text-white transition-colors">Dashboard</button>
          <a href="#" className="hover:text-white transition-colors">Community</a>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-4 px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
          <div className="flex items-center gap-1.5 text-orange-400">
            <Flame size={18} fill="currentColor" />
            <span className="font-bold">12</span>
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center gap-1.5 text-teal-400">
            <Zap size={18} fill="currentColor" />
            <span className="font-bold">1,240 XP</span>
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl text-white transition-all"
          >
            <Globe size={18} />
            <span className="font-medium">{languages.find(l => l.id === language)?.name}</span>
            <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-56 z-50"
              >
                <GlassCard className="p-2 border-white/20 overflow-hidden">
                  {languages.map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => {
                        setLanguage(lang.id);
                        setIsOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                        language === lang.id
                          ? 'bg-white/20 text-white'
                          : 'text-white/60 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{lang.name}</span>
                      {language === lang.id && <div className="w-1.5 h-1.5 rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.6)]" />}
                    </button>
                  ))}
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/15 transition-all cursor-pointer">
          <User size={20} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
