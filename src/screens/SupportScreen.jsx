import React from 'react';
import { Wind, MessageCircle, PhoneCall, Quote } from 'lucide-react';

const SupportScreen = () => {
  return (
    <div className="screen-container animate-fade-in">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', color: 'var(--color-primary-dark)' }}>Support Hub</h1>
        <p style={{ fontSize: '16px', marginTop: '4px' }}>
          Prevention includes support. Find healthy ways to cope and stay strong.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
        
        {/* Breathing Exercise */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', backgroundColor: 'var(--color-wellness-light)', borderRadius: '16px' }}>
              <Wind color="var(--color-wellness)" size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', margin: 0 }}>Breathing Exercise</h3>
              <p style={{ fontSize: '14px', margin: 0 }}>Calm your mind in 2 minutes.</p>
            </div>
          </div>
          <button className="btn btn-outline" style={{ width: 'auto', padding: '8px 16px', fontSize: '14px' }}>Start</button>
        </div>

        {/* Stress Support */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', backgroundColor: 'var(--color-primary-light)', borderRadius: '16px' }}>
              <MessageCircle color="var(--color-primary)" size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', margin: 0 }}>Stress Support</h3>
              <p style={{ fontSize: '14px', margin: 0 }}>Feeling pressured or overwhelmed?</p>
            </div>
          </div>
          <button className="btn btn-outline" style={{ width: 'auto', padding: '8px 16px', fontSize: '14px' }}>Chat</button>
        </div>

        {/* Counselor Support */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', backgroundColor: '#F3E5F5', borderRadius: '16px' }}>
              <PhoneCall color="#8E24AA" size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', margin: 0 }}>Counselor Support</h3>
              <p style={{ fontSize: '14px', margin: 0 }}>Find someone to talk to.</p>
            </div>
          </div>
          <button className="btn" style={{ width: 'auto', padding: '8px 16px', fontSize: '14px', backgroundColor: '#8E24AA', color: 'white' }}>Call</button>
        </div>

      </div>

      {/* Motivation Corner */}
      <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Motivation Corner</h2>
      <div className="card" style={{ 
        background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-wellness-light))',
        border: 'none',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <Quote size={48} color="rgba(255,255,255,0.5)" style={{ position: 'absolute', top: '-10px', left: '-10px' }} />
        <p style={{ 
          fontSize: '18px', 
          fontWeight: 600, 
          fontStyle: 'italic', 
          color: 'var(--color-primary-dark)',
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          padding: '16px 0'
        }}>
          "Strong choices today build a better tomorrow."
        </p>
      </div>

    </div>
  );
};

export default SupportScreen;
