import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import LearnScreen from './screens/LearnScreen';
import ReportScreen from './screens/ReportScreen';
import SupportScreen from './screens/SupportScreen';
import EmergencyScreen from './screens/EmergencyScreen';
import MissionsScreen from './screens/MissionsScreen';
import { supabase } from './lib/supabase';

function App() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('home');
  const [points, setPoints] = useState(0);
  const [mood, setMood] = useState(null);
  const [profileId, setProfileId] = useState(1); // Hardcoded ID 1 for MVP

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', profileId)
        .single();
      
      if (data) {
        setPoints(data.awareness_points || 0);
        setMood(data.current_mood);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const updatePoints = async (additionalPoints) => {
    const newPoints = points + additionalPoints;
    setPoints(newPoints);
    try {
      await supabase
        .from('profiles')
        .update({ awareness_points: newPoints })
        .eq('id', profileId);
    } catch (error) {
      console.error('Error updating points:', error);
    }
  };

  const updateMood = async (newMood) => {
    setMood(newMood);
    try {
      await supabase
        .from('profiles')
        .update({ current_mood: newMood })
        .eq('id', profileId);
    } catch (error) {
      console.error('Error updating mood:', error);
    }
  };

  // If user hasn't completed onboarding, show only that
  if (!hasCompletedOnboarding) {
    return <OnboardingScreen onComplete={() => setHasCompletedOnboarding(true)} />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen setScreen={setCurrentScreen} mood={mood} setMood={updateMood} />;
      case 'learn':
        return <LearnScreen addPoints={updatePoints} />;
      case 'report':
        return <ReportScreen />;
      case 'support':
        return <SupportScreen />;
      case 'emergency':
        return <EmergencyScreen setScreen={setCurrentScreen} />;
      case 'missions':
        return <MissionsScreen points={points} profileId={profileId} updateGlobalPoints={updatePoints} />;
      default:
        return <HomeScreen setScreen={setCurrentScreen} mood={mood} setMood={updateMood} />;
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
