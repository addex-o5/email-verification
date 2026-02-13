import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { lessons } from '../../data/lessons';
import GlassCard from '../ui/GlassCard';
import GlassButton from '../ui/GlassButton';
import { CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';

const LessonArea = () => {
  const { currentLesson, setCurrentLesson, language } = useAppContext();
  const lesson = lessons[currentLesson];
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [droppedItems, setDroppedItems] = useState({});

  const handleMcqSubmit = (option) => {
    setSelectedOption(option);
    if (option === lesson.interactive.answer) {
      setIsCorrect(true);
    } else {
      setIsCorrect(false);
    }
  };

  const nextLesson = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
      setSelectedOption(null);
      setIsCorrect(false);
      setDroppedItems({});
    }
  };

  const handleDragStart = (e, item) => {
    e.dataTransfer.setData('text/plain', item);
  };

  const handleDrop = (e, slotIndex) => {
    e.preventDefault();
    const item = e.dataTransfer.getData('text/plain');
    setDroppedItems(prev => ({ ...prev, [slotIndex]: item }));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">{lesson.title}</h2>
        <div className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs text-white/70">
          Lesson {currentLesson + 1} of {lessons.length}
        </div>
      </div>

      <GlassCard className="p-6 flex-1 flex flex-col gap-6 overflow-auto">
        <div className="prose prose-invert max-w-none">
          <p className="text-lg text-white/90 leading-relaxed">
            {lesson.content[language]}
          </p>
        </div>

        <div className="mt-auto">
          {lesson.interactive.type === 'mcq' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-white/70 mb-2">
                <HelpCircle size={18} />
                <span className="font-medium">{lesson.interactive.question}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {lesson.interactive.options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleMcqSubmit(option)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      selectedOption === option
                        ? isCorrect && option === lesson.interactive.answer
                          ? 'bg-teal-500/20 border-teal-500/50 text-teal-200'
                          : 'bg-red-500/20 border-red-500/50 text-red-200'
                        : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {lesson.interactive.type === 'drag-drop' && (
            <div className="space-y-6">
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {lesson.interactive.items.map(item => (
                  <motion.div
                    key={item}
                    draggable
                    onDragStart={(e) => handleDragStart(e, item)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white cursor-grab active:cursor-grabbing hover:bg-white/20 transition-colors"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>

              <div className="p-8 bg-black/20 rounded-2xl border border-white/5 font-mono text-lg leading-loose">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 justify-center">
                  {lesson.interactive.slots.map((part, i) => (
                    <React.Fragment key={i}>
                      <span className="text-white/60">{part.replace('___', '')}</span>
                      {i < lesson.interactive.slots.length - 1 && (
                        <div
                          onDrop={(e) => handleDrop(e, i)}
                          onDragOver={handleDragOver}
                          className={`min-w-[80px] h-10 border-b-2 transition-all flex items-center justify-center ${
                            droppedItems[i]
                              ? 'border-teal-500 text-teal-300'
                              : 'border-white/20 bg-white/5 rounded-t-lg'
                          }`}
                        >
                          {droppedItems[i] || ""}
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {Object.keys(droppedItems).length === (lesson.interactive.slots.length - 1) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 text-teal-400 font-medium"
                >
                  <CheckCircle2 size={18} />
                  Code logic completed!
                </motion.div>
              )}
            </div>
          )}
        </div>
      </GlassCard>

      <div className="flex justify-end">
        <GlassButton
          onClick={nextLesson}
          disabled={currentLesson === lessons.length - 1}
          className="flex items-center gap-2"
        >
          Next Lesson
          <ChevronRight size={18} />
        </GlassButton>
      </div>
    </div>
  );
};

export default LessonArea;
