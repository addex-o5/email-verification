import React from 'react';
import { Terminal as TerminalIcon, Play } from 'lucide-react';
import GlassButton from '../ui/GlassButton';

const Terminal = ({ output, onRun }) => {
  return (
    <div className="flex flex-col h-full bg-black/40 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/5">
        <div className="flex items-center gap-2 text-white/70 text-sm font-medium">
          <TerminalIcon size={16} />
          <span>Terminal</span>
        </div>
        <GlassButton
          onClick={onRun}
          className="py-1 px-3 text-xs flex items-center gap-2 bg-teal-500/20 hover:bg-teal-500/40 border-teal-500/30"
        >
          <Play size={12} />
          Run Code
        </GlassButton>
      </div>
      <div className="flex-1 p-4 font-mono text-sm text-green-400 overflow-auto">
        {output ? (
          <pre className="whitespace-pre-wrap">{output}</pre>
        ) : (
          <span className="text-white/30">Click "Run Code" to see the output...</span>
        )}
      </div>
    </div>
  );
};

export default Terminal;
