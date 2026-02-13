import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import AnimatedBackground from './components/effects/AnimatedBackground';
import Navbar from './components/layout/Navbar';
import LearningDashboard from './components/layout/LearningDashboard';
import ProgressDashboard from './components/dashboard/ProgressDashboard';
import Onboarding from './components/learning/Onboarding';

function AppContent() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);

  return (
    <div className="relative min-h-screen w-full px-6 lg:px-12 max-w-[1600px] mx-auto overflow-hidden">
      <AnimatedBackground />

      {showOnboarding ? (
        <Onboarding onComplete={() => setShowOnboarding(false)} />
      ) : (
        <>
          <Navbar onOpenDashboard={() => setShowDashboard(true)} />
          <LearningDashboard />
          {showDashboard && <ProgressDashboard onClose={() => setShowDashboard(false)} />}
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
