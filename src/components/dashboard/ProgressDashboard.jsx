import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import SkillTree from './SkillTree';
import { useAppContext } from '../../context/AppContext';
import { Award, Target, TrendingUp, Clock } from 'lucide-react';

const ProgressDashboard = ({ onClose }) => {
  const { progress, languages } = useAppContext();

  const stats = [
    { label: 'Total XP', value: '1,240', icon: Award, color: 'text-teal-400' },
    { label: 'Courses Started', value: '3', icon: Target, color: 'text-purple-400' },
    { label: 'Accuracy', value: '94%', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Study Time', value: '12h', icon: Clock, color: 'text-blue-400' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-5xl h-[90vh]"
      >
        <GlassCard className="w-full h-full p-8 flex flex-col gap-8 overflow-hidden relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
          >
            Close Esc
          </button>

          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-bold text-white">Your Progress</h1>
            <p className="text-white/50">Keep pushing your boundaries across all languages.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <GlassCard key={stat.label} className="p-4 bg-white/5 flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div>
                  <div className="text-xs text-white/50">{stat.label}</div>
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-hidden">
            <div className="lg:col-span-2 flex flex-col gap-4 overflow-hidden">
              <h3 className="text-lg font-semibold text-white">Skill Tree</h3>
              <SkillTree />
            </div>

            <div className="flex flex-col gap-4 overflow-hidden">
              <h3 className="text-lg font-semibold text-white">Language Mastery</h3>
              <div className="flex flex-col gap-4 overflow-auto pr-2">
                {languages.map((lang) => (
                  <div key={lang.id} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">{lang.name}</span>
                      <span className="text-white font-medium">{progress[lang.id] || 0}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress[lang.id] || 0}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-teal-500 to-purple-500 shadow-[0_0_10px_rgba(45,212,191,0.4)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default ProgressDashboard;
