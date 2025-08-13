import React, { useState } from 'react';
import { validateCampaignForm, getErrorMessage } from '../../utils/helpers';

// --- Initial State ---
const initialState = {
  campaign_name: '',
  date: '',
  impressions: '',
  clicks: '',
  conversions: '',
};

// --- Internal CSS Styles ---
const styles = {
  pageContainer: {
    background: '#f9fafb',
    padding: '40px 20px',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif',
  },
  form: {
    background: '#ffffff',
    padding: '32px',
    borderRadius: '12px',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    width: '100%',
    maxWidth: '600px',
    border: '1px solid #e5e7eb',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  title: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    margin: '0 0 10px 0',
  },
  label: {
    display: 'block',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '16px',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },
  inputFocus: { // We can't use :focus with inline styles, so this is for demonstration. In practice, you'd manage focus state.
    borderColor: '#4f46e5',
    boxShadow: '0 0 0 2px rgba(79, 70, 229, 0.4)',
    outline: 'none',
  },
  inputError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  errorText: {
    color: '#ef4444',
    fontSize: '14px',
    marginTop: '4px',
  },
  apiError: {
    background: '#fef2f2',
    color: '#991b1b',
    border: '1px solid #fecaca',
    padding: '12px',
    borderRadius: '8px',
    textAlign: 'center',
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
  },
  button: {
    width: '100%',
    padding: '12px',
    border: 'none',
    borderRadius: '8px',
    background: '#4f46e5',
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s, transform 0.1s',
  },
  buttonHover: {
    background: '#4338ca',
  },
  buttonDisabled: {
    background: '#9ca3af',
    cursor: 'not-allowed',
  }
};


const CampaignForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [focusedField, setFocusedField] = useState(null);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (apiError) setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateCampaignForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setApiError('');
    try {
      // Prepare data for API
      const payload = {
        campaign_name: formData.campaign_name,
        date: formData.date,
        impressions: Number(formData.impressions),
        clicks: Number(formData.clicks),
        conversions: Number(formData.conversions)
      };
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:4000/api/campaigns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to create campaign');
      }
      setFormData(initialState);
      setSuccessMsg('Campaign created successfully!');
      setTimeout(() => setSuccessMsg(''), 2500);
    } catch (error) {
      setApiError(getErrorMessage(error));
    }
  };
  
  // Helper to combine base, focus, and error styles for inputs
  const getInputStyle = (fieldName) => ({
      ...styles.input,
      ...(errors[fieldName] && styles.inputError),
      ...(focusedField === fieldName && styles.inputFocus),
  });
  
  // Helper to combine base, hover, and disabled styles for the button
  const getButtonStyle = () => {
      if (loading) {
          return { ...styles.button, ...styles.buttonDisabled };
      }
      if (isButtonHovered) {
          return { ...styles.button, ...styles.buttonHover };
      }
      return styles.button;
  };


  return (
    <div style={styles.pageContainer}>
      <form style={styles.form} onSubmit={handleSubmit} noValidate>
        <h2 style={styles.title}>Create New Campaign</h2>
        {apiError && <div style={styles.apiError}>{apiError}</div>}
        {successMsg && (
          <div style={{
            background: '#dcfce7',
            color: '#166534',
            border: '1px solid #bbf7d0',
            padding: '12px',
            borderRadius: '8px',
            textAlign: 'center',
            marginBottom: '10px',
            fontWeight: 600
          }}>{successMsg}</div>
        )}
        
        <div>
          <label style={styles.label} htmlFor="campaign_name">Campaign Name</label>
          <input
            type="text"
            id="campaign_name"
            name="campaign_name"
            value={formData.campaign_name}
            onChange={handleChange}
            onFocus={() => setFocusedField('campaign_name')}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle('campaign_name')}
            placeholder="e.g. Summer Sale 2025"
          />
          {errors.campaign_name && <span style={styles.errorText}>{errors.campaign_name}</span>}
        </div>
        
        <div>
          <label style={styles.label} htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            onFocus={() => setFocusedField('date')}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle('date')}
          />
          {errors.date && <span style={styles.errorText}>{errors.date}</span>}
        </div>
        
        <div style={styles.gridContainer}>
          <div>
            <label style={styles.label} htmlFor="impressions">Impressions</label>
            <input
              type="number"
              id="impressions"
              name="impressions"
              value={formData.impressions}
              onChange={handleChange}
              min="0"
              onFocus={() => setFocusedField('impressions')}
              onBlur={() => setFocusedField(null)}
              style={getInputStyle('impressions')}
              placeholder="0"
            />
            {errors.impressions && <span style={styles.errorText}>{errors.impressions}</span>}
          </div>
          <div>
            <label style={styles.label} htmlFor="clicks">Clicks</label>
            <input
              type="number"
              id="clicks"
              name="clicks"
              value={formData.clicks}
              onChange={handleChange}
              min="0"
              onFocus={() => setFocusedField('clicks')}
              onBlur={() => setFocusedField(null)}
              style={getInputStyle('clicks')}
              placeholder="0"
            />
            {errors.clicks && <span style={styles.errorText}>{errors.clicks}</span>}
          </div>
          <div>
            <label style={styles.label} htmlFor="conversions">Conversions</label>
            <input
              type="number"
              id="conversions"
              name="conversions"
              value={formData.conversions}
              onChange={handleChange}
              min="0"
              onFocus={() => setFocusedField('conversions')}
              onBlur={() => setFocusedField(null)}
              style={getInputStyle('conversions')}
              placeholder="0"
            />
            {errors.conversions && <span style={styles.errorText}>{errors.conversions}</span>}
          </div>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          style={getButtonStyle()}
          onMouseEnter={() => setIsButtonHovered(true)}
          onMouseLeave={() => setIsButtonHovered(false)}
        >
          {loading ? 'Saving...' : 'Create Campaign'}
        </button>
      </form>
    </div>
  );
};

export default CampaignForm;