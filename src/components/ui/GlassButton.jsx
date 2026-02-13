import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const GlassButton = ({ children, className, ...props }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl font-medium text-white transition-all hover:border-white/40",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default GlassButton;
