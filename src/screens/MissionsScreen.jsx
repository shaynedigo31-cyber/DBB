import React, { useState, useEffect } from 'react';
import { Target, Award, CheckCircle2, Circle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const MissionsScreen = ({ points, profileId, updateGlobalPoints }) => {
  const [missions, setMissions] = useState([]);
  const [completedMissionIds, setCompletedMissionIds] = useState(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMissions();
  }, []);

  const fetchMissions = async () => {
    try {
      // Fetch all missions
      const { data: missionsData, error: missionsError } = await supabase
        .from('missions')
        .select('*')
        .order('id');
        
      if (missionsError) throw missionsError;

      // Fetch completed missions for this user
      const { data: completedData, error: completedError } = await supabase
        .from('user_missions')
        .select('mission_id')
        .eq('profile_id', profileId);
        
      if (completedError) throw completedError;

      const completedIds = new Set(completedData.map(c => c.mission_id));
      
      setMissions(missionsData);
      setCompletedMissionIds(completedIds);
    } catch (error) {
      console.error('Error fetching missions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMission = async (mission) => {
    const isCompleted = completedMissionIds.has(mission.id);
    
    try {
      if (isCompleted) {
        // Un-complete mission
        await supabase
          .from('user_missions')
          .delete()
          .eq('profile_id', profileId)
          .eq('mission_id', mission.id);
          
        setCompletedMissionIds(prev => {
          const next = new Set(prev);
          next.delete(mission.id);
          return next;
        });
        updateGlobalPoints(-mission.points);
      } else {
        // Complete mission
        await supabase
          .from('user_missions')
          .insert([{ profile_id: profileId, mission_id: mission.id }]);
          
        setCompletedMissionIds(prev => {
          const next = new Set(prev);
          next.add(mission.id);
          return next;
        });
        updateGlobalPoints(mission.points);
      }
    } catch (error) {
      console.error('Error toggling mission:', error);
    }
  };

  const displayPoints = points; // points now includes everything from the global state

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
          {missions.map((mission, index) => {
            const isCompleted = completedMissionIds.has(mission.id);
            return (
            <li 
              key={mission.id}
              onClick={() => toggleMission(mission)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '16px',
                borderBottom: index < missions.length - 1 ? '1px solid #E0E0E0' : 'none',
                cursor: 'pointer',
                backgroundColor: isCompleted ? '#F8F9FA' : 'white',
                transition: 'background-color 0.2s ease'
              }}
            >
              <div style={{ marginRight: '16px' }}>
                {isCompleted ? (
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
                  textDecoration: isCompleted ? 'line-through' : 'none',
                  color: isCompleted ? 'var(--color-text-muted)' : 'var(--color-text-main)'
                }}>
                  {mission.title}
                </p>
                <p style={{ fontSize: '14px', margin: '4px 0 0 0', color: 'var(--color-primary)' }}>
                  +{mission.points} Points
                </p>
              </div>
            </li>
            );
          })}
        </ul>
      </div>
      
    </div>
  );
};

export default MissionsScreen;
