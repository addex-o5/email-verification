import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [language, setLanguage] = useState('javascript');
  const [progress, setProgress] = useState({
    javascript: 35,
    python: 10,
    cpp: 5,
    rust: 0,
    go: 0
  });
  const [currentLesson, setCurrentLesson] = useState(0);

  const languages = [
    { id: 'javascript', name: 'JavaScript', icon: 'javascript' },
    { id: 'python', name: 'Python', icon: 'python' },
    { id: 'cpp', name: 'C++', icon: 'cpp' },
    { id: 'rust', name: 'Rust', icon: 'rust' },
    { id: 'go', name: 'Go', icon: 'go' },
  ];

  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      progress,
      setProgress,
      currentLesson,
      setCurrentLesson,
      languages
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
