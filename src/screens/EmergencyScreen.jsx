import React, { useEffect, useState } from 'react';
import { HeartPulse, Phone, Users, Wind, ArrowLeft } from 'lucide-react';

const EmergencyScreen = ({ setScreen }) => {
  const [breathingText, setBreathingText] = useState('Inhale');

  // Simple breathing animation logic
  useEffect(() => {
    const interval = setInterval(() => {
      setBreathingText(prev => prev === 'Inhale' ? 'Exhale' : 'Inhale');
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="screen-container animate-fade-in" style={{ backgroundColor: 'var(--color-emergency)', color: 'white', minHeight: '100vh', paddingBottom: '24px' }}>
      
      <button 
        onClick={() => setScreen('home')} 
        style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}
      >
        <ArrowLeft size={24} />
        <span style={{ fontSize: '16px', fontWeight: 500 }}>Back to Home</span>
      </button>

      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          borderRadius: '50%', 
          backgroundColor: 'rgba(255,255,255,0.2)', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          margin: '0 auto 16px',
          animation: 'pulse 4s infinite ease-in-out'
        }}>
          <HeartPulse size={40} color="white" />
        </div>
        <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>Need Immediate Support?</h1>
        <p style={{ fontSize: '16px', opacity: 0.9 }}>
          If you feel unsafe, pressured, or overwhelmed, help is available.
        </p>
      </div>

      <div className="card" style={{ backgroundColor: 'white', color: 'var(--color-text-main)', marginBottom: '24px', textAlign: 'center' }}>
        <p style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-emergency)', marginBottom: '8px' }}>
          Pause. You are safe.
        </p>
        <p style={{ fontSize: '16px', marginBottom: '16px' }}>
          Focus on your breathing. Support is available.
        </p>
        <div style={{ padding: '16px', backgroundColor: 'var(--color-emergency-light)', borderRadius: '50px', fontWeight: 600, color: 'var(--color-emergency)' }}>
          {breathingText}...
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <button className="btn" style={{ backgroundColor: 'white', color: 'var(--color-emergency)', justifyContent: 'flex-start', padding: '16px 24px', gap: '16px' }}>
          <Wind size={20} />
          <span style={{ fontSize: '16px', fontWeight: 600 }}>Calm Me Down</span>
        </button>
        
        <button className="btn" style={{ backgroundColor: 'white', color: 'var(--color-text-main)', justifyContent: 'flex-start', padding: '16px 24px', gap: '16px' }}>
          <Phone size={20} color="var(--color-primary)" />
          <span style={{ fontSize: '16px', fontWeight: 600 }}>Contact Support</span>
        </button>

        <button className="btn" style={{ backgroundColor: 'white', color: 'var(--color-text-main)', justifyContent: 'flex-start', padding: '16px 24px', gap: '16px' }}>
          <Users size={20} color="var(--color-wellness)" />
          <span style={{ fontSize: '16px', fontWeight: 600 }}>Trusted Contact</span>
        </button>

        <button className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white', marginTop: '8px' }}>
          Quick Wellness Guide
        </button>
      </div>

      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4); }
            70% { transform: scale(1); box-shadow: 0 0 0 20px rgba(255, 255, 255, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
          }
        `}
      </style>
    </div>
  );
};

export default EmergencyScreen;
