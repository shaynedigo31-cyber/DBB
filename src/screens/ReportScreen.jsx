import React, { useState } from 'react';
import { Camera, MapPin, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';

const ReportScreen = () => {
  const [submitted, setSubmitted] = useState(false);
  const [reportType, setReportType] = useState('Suspicious Activity');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('reports')
        .insert([
          { report_type: reportType, description, location }
        ]);
        
      if (!error) {
        setSubmitted(true);
        setDescription('');
        setLocation('');
      } else {
        console.error('Error submitting report:', error);
      }
    } catch (err) {
      console.error('Exception during submission:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="screen-container animate-fade-in" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          backgroundColor: 'var(--color-wellness-light)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <ShieldCheck size={40} color="var(--color-wellness)" />
        </div>
        <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Thank you.</h2>
        <p style={{ fontSize: '16px', lineHeight: 1.5, padding: '0 16px' }}>
          Your report helps strengthen safer communities.
        </p>
        <button className="btn btn-outline" style={{ marginTop: '32px' }} onClick={() => setSubmitted(false)}>
          Submit Another Report
        </button>
      </div>
    );
  }

  return (
    <div className="screen-container animate-fade-in">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', color: 'var(--color-primary-dark)' }}>Community Safety</h1>
        <p style={{ fontSize: '16px', marginTop: '4px' }}>
          Help keep communities safe by reporting suspicious activity responsibly. (Anonymous)
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
        <button 
          className={`btn ${reportType === 'Suspicious Activity' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setReportType('Suspicious Activity')}
        >
          Suspicious Activity
        </button>
        <button 
          className={`btn ${reportType === 'Unsafe Area' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setReportType('Unsafe Area')}
        >
          Unsafe Area
        </button>
        <button 
          className={`btn ${reportType === 'Online Suspicious Offer' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setReportType('Online Suspicious Offer')}
        >
          Online Suspicious Offer
        </button>
      </div>

      <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '8px' }}>What happened?</label>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Briefly describe what you observed."
            style={{
              width: '100%',
              minHeight: '100px',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #E0E0E0',
              fontFamily: 'inherit',
              fontSize: '14px',
              resize: 'vertical'
            }}
            required
          />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '8px' }}>Location</label>
          <div style={{ position: 'relative' }}>
            <MapPin size={18} color="var(--color-text-muted)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
            <input 
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter location"
              style={{
                width: '100%',
                padding: '12px 12px 12px 40px',
                borderRadius: '8px',
                border: '1px solid #E0E0E0',
                fontFamily: 'inherit',
                fontSize: '14px'
              }}
              required
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '8px' }}>Evidence (Optional)</label>
          <button type="button" style={{
            width: '100%',
            padding: '24px',
            border: '2px dashed #E0E0E0',
            borderRadius: '8px',
            backgroundColor: '#F8F9FA',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            color: 'var(--color-text-muted)'
          }}>
            <Camera size={24} />
            <span style={{ fontSize: '14px' }}>Add photo or evidence</span>
          </button>
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }} disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Anonymous Report'}
        </button>
      </form>
    </div>
  );
};

export default ReportScreen;
