import React from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { cpp } from '@codemirror/lang-cpp';
import { rust } from '@codemirror/lang-rust';
import { go } from '@codemirror/lang-go';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';
import { useAppContext } from '../../context/AppContext';

const CodeEditor = ({ code, onChange }) => {
  const { language } = useAppContext();

  const getLanguageExtension = () => {
    switch (language) {
      case 'javascript': return [javascript()];
      case 'python': return [python()];
      case 'cpp': return [cpp()];
      case 'rust': return [rust()];
      case 'go': return [go()];
      default: return [javascript()];
    }
  };

  return (
    <div className="h-full w-full overflow-hidden rounded-xl border border-white/10">
      <CodeMirror
        value={code}
        height="100%"
        theme={vscodeDark}
        extensions={getLanguageExtension()}
        onChange={onChange}
        className="text-base"
      />
    </div>
  );
};

export default CodeEditor;
