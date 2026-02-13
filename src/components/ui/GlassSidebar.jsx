import React from 'react';
import { cn } from '../../utils/cn';

const GlassSidebar = ({ children, className }) => {
  return (
    <div className={cn(
      "h-full bg-white/5 backdrop-blur-xl border-r border-white/10 flex flex-col",
      className
    )}>
      {children}
    </div>
  );
};

export default GlassSidebar;
