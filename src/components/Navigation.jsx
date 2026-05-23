import React from 'react';
import { Home, BookOpen, ShieldAlert, Heart, Award } from 'lucide-react';

const Navigation = ({ currentScreen, setScreen }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'learn', icon: BookOpen, label: 'Learn' },
    { id: 'support', icon: Heart, label: 'Support' },
    { id: 'report', icon: ShieldAlert, label: 'Safety' },
    { id: 'missions', icon: Award, label: 'Missions' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: '480px',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderTop: '1px solid rgba(0,0,0,0.05)',
      display: 'flex',
      justifyContent: 'space-around',
      padding: '12px 8px 24px',
      boxShadow: '0 -4px 16px rgba(0,0,0,0.04)',
      zIndex: 1000,
    }}>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setScreen(item.id)}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
              color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
              transition: 'all 0.2s ease',
              flex: 1,
            }}
          >
            <div style={{
              padding: '6px 16px',
              borderRadius: '16px',
              backgroundColor: isActive ? 'var(--color-primary-light)' : 'transparent',
              transition: 'all 0.2s ease',
            }}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span style={{ fontSize: '11px', fontWeight: isActive ? 600 : 500 }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;
