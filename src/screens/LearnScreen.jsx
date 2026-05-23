import React, { useState } from 'react';
import { AlertCircle, HelpCircle, Shield, CheckCircle } from 'lucide-react';

const LearnScreen = ({ addPoints }) => {
  const [showFact, setShowFact] = useState(false);
  const [scenarioAnswered, setScenarioAnswered] = useState(false);

  const handleScenario = (choice) => {
    setScenarioAnswered(true);
    if (choice === 'no' || choice === 'walk') {
      addPoints(20);
    }
  };

  return (
    <div className="screen-container animate-fade-in">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', color: 'var(--color-primary-dark)' }}>Learn & Protect</h1>
        <p style={{ fontSize: '16px', marginTop: '4px' }}>Interactive prevention learning for safer decisions.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Myth vs Fact */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <HelpCircle color="var(--color-primary)" size={20} />
            <h2 style={{ fontSize: '18px', margin: 0 }}>Myth vs Fact</h2>
          </div>
          
          <div style={{ backgroundColor: '#F8F9FA', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
            <p style={{ fontWeight: 600, color: '#D32F2F', marginBottom: '8px' }}>MYTH:</p>
            <p style={{ fontStyle: 'italic', margin: 0 }}>"Trying illegal drugs once is harmless."</p>
          </div>

          {showFact ? (
            <div className="animate-slide-up" style={{ backgroundColor: 'var(--color-wellness-light)', padding: '16px', borderRadius: '8px' }}>
              <p style={{ fontWeight: 600, color: 'var(--color-wellness)', marginBottom: '8px' }}>FACT:</p>
              <p style={{ margin: 0 }}>Even one use may lead to risky situations, unsafe behavior, or long-term consequences.</p>
            </div>
          ) : (
            <button className="btn btn-outline" onClick={() => setShowFact(true)}>Learn More</button>
          )}
        </div>

        {/* Risk Situations */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <AlertCircle color="var(--color-emergency)" size={20} />
            <h2 style={{ fontSize: '18px', margin: 0 }}>Risk Situations</h2>
          </div>
          
          <p style={{ marginBottom: '16px' }}>
            <strong>Scenario:</strong> Your friends pressure you to try substances at a party.
          </p>
          <p style={{ fontWeight: 600, marginBottom: '16px' }}>What would you do?</p>

          {!scenarioAnswered ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px' }}>
              <button className="btn btn-primary" onClick={() => handleScenario('walk')}>Walk Away</button>
              <button className="btn btn-outline" onClick={() => handleScenario('no')}>Say No</button>
              <button className="btn btn-outline" onClick={() => handleScenario('ask')}>Ask Questions</button>
              <button className="btn btn-secondary" style={{ color: 'var(--color-text-muted)' }} onClick={() => handleScenario('join')}>Join Them</button>
            </div>
          ) : (
            <div className="animate-fade-in" style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', backgroundColor: 'var(--color-wellness-light)', padding: '16px', borderRadius: '8px' }}>
              <CheckCircle color="var(--color-wellness)" size={24} style={{ flexShrink: 0 }} />
              <div>
                <p style={{ fontWeight: 600, color: 'var(--color-wellness)', margin: 0 }}>Strong choice.</p>
                <p style={{ margin: '4px 0 0 0', fontSize: '14px' }}>Saying no protects your health and future. (+20 points)</p>
              </div>
            </div>
          )}
        </div>

        {/* Online Safety Awareness */}
        <div className="card" style={{ backgroundColor: 'var(--color-primary-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Shield color="var(--color-primary-dark)" size={20} />
            <h2 style={{ fontSize: '18px', margin: 0, color: 'var(--color-primary-dark)' }}>Online Safety Awareness</h2>
          </div>
          
          <p style={{ marginBottom: '16px', color: 'var(--color-primary-dark)' }}>
            Illegal activities and trafficking may happen online through fake jobs, deliveries, or suspicious offers.
          </p>
          
          <div style={{ backgroundColor: 'white', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
            <p style={{ fontWeight: 600, marginBottom: '8px' }}>Warning Signs:</p>
            <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--color-text-muted)' }}>
              <li>Easy money promises</li>
              <li>Unknown package delivery requests</li>
              <li>Hidden transactions</li>
              <li>Pressure to stay secret</li>
            </ul>
          </div>
          
          <button className="btn btn-primary">Stay Informed</button>
        </div>

      </div>
    </div>
  );
};

export default LearnScreen;
