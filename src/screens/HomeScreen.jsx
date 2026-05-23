import React, { useState } from 'react';
import { BookOpen, ShieldAlert, Heart, ArrowRight } from 'lucide-react';

const HomeScreen = ({ setScreen, mood, setMood }) => {
  const [showMoodResponse, setShowMoodResponse] = useState(false);

  const handleMoodSelect = (selectedMood) => {
    setMood(selectedMood);
    setShowMoodResponse(true);
  };

  const userName = "Shayne"; // Hardcoded as per prompt example

  return (
    <div className="screen-container animate-fade-in">
      
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', color: 'var(--color-primary-dark)' }}>
          Good afternoon, {userName} <span role="img" aria-label="wave">👋</span>
        </h1>
        <p style={{ fontSize: '16px', marginTop: '4px' }}>How are you feeling today?</p>
      </div>

      {/* Mood Tracker */}
      {!showMoodResponse ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '32px' }}>
          <button className="card" onClick={() => handleMoodSelect('good')} style={{ backgroundColor: 'var(--color-mood-good)', border: 'none', cursor: 'pointer' }}>
            <span style={{ fontSize: '24px', display: 'block', marginBottom: '8px' }}>🙂</span>
            <span style={{ fontWeight: 600 }}>Good</span>
          </button>
          <button className="card" onClick={() => handleMoodSelect('okay')} style={{ backgroundColor: 'var(--color-mood-okay)', border: 'none', cursor: 'pointer' }}>
            <span style={{ fontSize: '24px', display: 'block', marginBottom: '8px' }}>😐</span>
            <span style={{ fontWeight: 600 }}>Okay</span>
          </button>
          <button className="card" onClick={() => handleMoodSelect('struggling')} style={{ backgroundColor: 'var(--color-mood-struggling)', border: 'none', cursor: 'pointer' }}>
            <span style={{ fontSize: '24px', display: 'block', marginBottom: '8px' }}>😞</span>
            <span style={{ fontWeight: 600 }}>Struggling</span>
          </button>
          <button className="card" onClick={() => handleMoodSelect('overwhelmed')} style={{ backgroundColor: 'var(--color-mood-overwhelmed)', border: 'none', cursor: 'pointer' }}>
            <span style={{ fontSize: '24px', display: 'block', marginBottom: '8px' }}>😣</span>
            <span style={{ fontWeight: 600 }}>Overwhelmed</span>
          </button>
        </div>
      ) : (
        <div className="card animate-slide-up" style={{ backgroundColor: 'var(--color-primary-light)', marginBottom: '32px' }}>
          <p style={{ fontWeight: 500, color: 'var(--color-primary-dark)', marginBottom: '16px' }}>
            Thanks for checking in. Your well-being matters. Would you like support or activities today?
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button className="btn btn-primary" onClick={() => setScreen('support')}>Wellness Activity</button>
            <button className="btn btn-outline" onClick={() => setScreen('learn')}>Learn Prevention</button>
            <button className="btn btn-outline" onClick={() => setScreen('support')}>Talk to Someone</button>
          </div>
        </div>
      )}

      {/* Quick Access Cards */}
      <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Quick Access</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {/* Learn Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ pading: '8px', backgroundColor: 'var(--color-primary-light)', borderRadius: '12px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BookOpen color="var(--color-primary)" />
            </div>
            <div>
              <h3 style={{ fontSize: '16px' }}>Learn & Protect</h3>
              <p style={{ fontSize: '14px', margin: 0 }}>Understand risks, prevention, and safer choices.</p>
            </div>
          </div>
          <button className="btn btn-outline" onClick={() => setScreen('learn')}>Start Learning</button>
        </div>

        {/* Emergency Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px', border: '1px solid var(--color-emergency)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ pading: '8px', backgroundColor: 'var(--color-emergency-light)', borderRadius: '12px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Heart color="var(--color-emergency)" />
            </div>
            <div>
              <h3 style={{ fontSize: '16px' }}>Emergency Help</h3>
              <p style={{ fontSize: '14px', margin: 0 }}>Feeling pressured, unsafe, or overwhelmed?</p>
            </div>
          </div>
          <button className="btn" style={{ backgroundColor: 'var(--color-emergency)', color: 'white' }} onClick={() => setScreen('emergency')}>Get Support</button>
        </div>

        {/* Community Safety Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ pading: '8px', backgroundColor: 'var(--color-wellness-light)', borderRadius: '12px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldAlert color="var(--color-wellness)" />
            </div>
            <div>
              <h3 style={{ fontSize: '16px' }}>Community Safety</h3>
              <p style={{ fontSize: '14px', margin: 0 }}>Help keep communities safer.</p>
            </div>
          </div>
          <button className="btn btn-outline" style={{ color: 'var(--color-wellness)', borderColor: 'var(--color-wellness)' }} onClick={() => setScreen('report')}>Report Safely</button>
        </div>

      </div>
    </div>
  );
};

export default HomeScreen;
