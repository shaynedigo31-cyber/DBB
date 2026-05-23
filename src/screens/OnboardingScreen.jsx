import React, { useState } from 'react';
import { ShieldCheck, Brain, Users } from 'lucide-react';

const OnboardingScreen = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const slides = [
    {
      icon: <ShieldCheck size={64} color="var(--color-primary)" />,
      title: "Welcome to S.A.F.E.",
      text: "A prevention and support platform that empowers young people through awareness, safer choices, emotional wellness, and community protection.",
      buttonText: "Get Started"
    },
    {
      icon: <Brain size={64} color="var(--color-wellness)" />,
      title: "Prevention Starts Early",
      text: "Learn how to recognize risks, make informed decisions, and build healthy coping habits.",
      buttonText: "Continue"
    },
    {
      icon: <Users size={64} color="var(--color-primary)" />,
      title: "You Are Not Alone",
      text: "Find support, access prevention resources, and connect with safer communities.",
      buttonText: "Start My Journey"
    }
  ];

  const currentSlide = slides[step];

  const handleNext = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="screen-container no-nav animate-fade-in" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          backgroundColor: 'var(--color-primary-light)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '32px'
        }}>
          {currentSlide.icon}
        </div>
        
        <h1 style={{ fontSize: '28px', marginBottom: '16px', color: 'var(--color-primary-dark)' }}>
          {currentSlide.title}
        </h1>
        
        <p style={{ fontSize: '16px', lineHeight: 1.6, padding: '0 16px' }}>
          {currentSlide.text}
        </p>
      </div>

      <div style={{ width: '100%', marginTop: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '32px' }}>
          {slides.map((_, i) => (
            <div key={i} style={{
              width: i === step ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              backgroundColor: i === step ? 'var(--color-primary)' : '#E0E0E0',
              transition: 'all 0.3s ease'
            }} />
          ))}
        </div>
        
        <button className="btn btn-primary" onClick={handleNext}>
          {currentSlide.buttonText}
        </button>
      </div>
    </div>
  );
};

export default OnboardingScreen;
