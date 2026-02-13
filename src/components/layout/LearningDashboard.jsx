import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import CodeEditor from '../editor/CodeEditor';
import Terminal from '../editor/Terminal';
import LessonArea from '../learning/LessonArea';
import { useAppContext } from '../../context/AppContext';

const LearningDashboard = () => {
  const { language } = useAppContext();
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');

  // Default code based on language
  useEffect(() => {
    const defaultCode = {
      javascript: "console.log('Hello, Polyglot!');",
      python: "print('Hello, Polyglot!')",
      cpp: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, Polyglot!" << std::endl;\n    return 0;\n}',
      rust: 'fn main() {\n    println!("Hello, Polyglot!");\n}',
      go: 'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, Polyglot!")\n}'
    };
    setCode(defaultCode[language] || '');
    setOutput('');
  }, [language]);

  const runCode = () => {
    if (language === 'javascript') {
      try {
        const logs = [];
        const originalLog = console.log;
        console.log = (...args) => logs.push(args.map(a => String(a)).join(' '));

        // Execute the code
        new Function(code)();

        console.log = originalLog;
        setOutput(logs.length > 0 ? logs.join('\n') : '> Code executed successfully (no output)');
      } catch (err) {
        setOutput(`Error: ${err.message}`);
      }
    } else {
      setOutput(`Running ${language} code...\n> Hello, Polyglot!\n\n(Note: Real-time execution for ${language} requires a backend sandbox. In this demo, only JavaScript execution is live.)`);
    }
  };

  return (
    <div className="grid grid-cols-12 gap-6 h-[calc(100vh-120px)] mt-6">
      {/* Left: Lesson Area */}
      <div className="col-span-12 lg:col-span-5 flex flex-col">
        <LessonArea />
      </div>

      {/* Right: IDE Area */}
      <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
        <GlassCard className="flex-1 overflow-hidden p-1">
          <CodeEditor code={code} onChange={(val) => setCode(val)} />
        </GlassCard>

        <div className="h-48">
          <Terminal output={output} onRun={runCode} />
        </div>
      </div>
    </div>
  );
};

export default LearningDashboard;
