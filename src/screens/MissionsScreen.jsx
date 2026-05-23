import React, { useState } from 'react';
import { Target, Award, CheckCircle2, Circle } from 'lucide-react';

const MissionsScreen = ({ points }) => {
  const [missions, setMissions] = useState([
    { id: 1, title: 'Complete a prevention lesson', completed: false, pts: 20 },
    { id: 2, title: 'Finish a wellness activity', completed: false, pts: 15 },
    { id: 3, title: 'Join awareness campaign', completed: false, pts: 30 },
    { id: 4, title: 'Invite a friend to learn safely', completed: false, pts: 50 },
  ]);

  const toggleMission = (id) => {
    setMissions(missions.map(m => m.id === id ? { ...m, completed: !m.completed } : m));
  };

  const totalPossible = missions.reduce((acc, curr) => acc + curr.pts, 0);
  const earnedFromMissions = missions.filter(m => m.completed).reduce((acc, curr) => acc + curr.pts, 0);
  
  // Total points combines global points (from Learn page etc) + mission points
  const displayPoints = points + earnedFromMissions;

  return (
    <div className="screen-container animate-fade-in">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', color: 'var(--color-primary-dark)' }}>Prevention Missions</h1>
        <p style={{ fontSize: '16px', marginTop: '4px' }}>
          Complete activities to earn awareness points.
        </p>
      </div>

      {/* Points Display */}
      <div className="card" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        backgroundColor: 'var(--color-primary)',
        color: 'white',
        marginBottom: '24px'
      }}>
        <div>
          <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>Total Awareness</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '32px', fontWeight: 700 }}>{displayPoints}</span>
            <span style={{ fontSize: '16px' }}>pts</span>
          </div>
        </div>
        
        {displayPoints >= 50 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <div style={{ padding: '8px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '50%' }}>
              <Award size={32} color="#FFD700" />
            </div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#FFD700' }}>Prevention Advocate</span>
          </div>
        )}
      </div>

      {/* Mission List */}
      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid #E0E0E0', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Target size={20} color="var(--color-primary)" />
          <h2 style={{ fontSize: '18px', margin: 0 }}>Daily Missions</h2>
        </div>
        
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {missions.map((mission, index) => (
            <li 
              key={mission.id}
              onClick={() => toggleMission(mission.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '16px',
                borderBottom: index < missions.length - 1 ? '1px solid #E0E0E0' : 'none',
                cursor: 'pointer',
                backgroundColor: mission.completed ? '#F8F9FA' : 'white',
                transition: 'background-color 0.2s ease'
              }}
            >
              <div style={{ marginRight: '16px' }}>
                {mission.completed ? (
                  <CheckCircle2 size={24} color="var(--color-wellness)" />
                ) : (
                  <Circle size={24} color="#BDBDBD" />
                )}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ 
                  fontSize: '16px', 
                  margin: 0, 
                  fontWeight: 500,
                  textDecoration: mission.completed ? 'line-through' : 'none',
                  color: mission.completed ? 'var(--color-text-muted)' : 'var(--color-text-main)'
                }}>
                  {mission.title}
                </p>
                <p style={{ fontSize: '14px', margin: '4px 0 0 0', color: 'var(--color-primary)' }}>
                  +{mission.pts} Points
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      
    </div>
  );
};

export default MissionsScreen;
