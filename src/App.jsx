import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import LearnScreen from './screens/LearnScreen';
import ReportScreen from './screens/ReportScreen';
import SupportScreen from './screens/SupportScreen';
import EmergencyScreen from './screens/EmergencyScreen';
import MissionsScreen from './screens/MissionsScreen';

function App() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('home');
  const [points, setPoints] = useState(0);
  const [mood, setMood] = useState(null);

  // If user hasn't completed onboarding, show only that
  if (!hasCompletedOnboarding) {
    return <OnboardingScreen onComplete={() => setHasCompletedOnboarding(true)} />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen setScreen={setCurrentScreen} mood={mood} setMood={setMood} />;
      case 'learn':
        return <LearnScreen addPoints={(p) => setPoints(points + p)} />;
      case 'report':
        return <ReportScreen />;
      case 'support':
        return <SupportScreen />;
      case 'emergency':
        return <EmergencyScreen setScreen={setCurrentScreen} />;
      case 'missions':
        return <MissionsScreen points={points} />;
      default:
        return <HomeScreen setScreen={setCurrentScreen} mood={mood} setMood={setMood} />;
    }
  };

  return (
    <>
      {renderScreen()}
      {/* Hide navigation on Emergency screen for full focus */}
      {currentScreen !== 'emergency' && (
        <Navigation currentScreen={currentScreen} setScreen={setCurrentScreen} />
      )}
    </>
  );
}

export default App;
