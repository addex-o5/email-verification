import React from 'react';
import { cn } from '../../utils/cn';

const GlassCard = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        "bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
