import React, { useState } from 'react';
import { Eye, EyeOff, User, Mail, Lock, AlertTriangle, UserPlus } from 'lucide-react';
import authService from '../../services/auth';
import { validateSignupForm, getErrorMessage } from '../../utils/helpers';
import './Signup.css'; // Import the CSS file

import { useNavigate } from 'react-router-dom';

const Signup = ({ onToggle, onSignupSuccess }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    if (apiError) setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validation = validateSignupForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    setApiError('');

    try {
      const result = await authService.signup(formData);
      if (result.token) {
        localStorage.setItem('token', result.token);
      }
      if (onSignupSuccess) {
        onSignupSuccess(result.user, result.token);
      }
    } catch (error) {
      setApiError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="card-header">
          <div className="header-icon-wrapper">
            <UserPlus className="header-icon" />
          </div>
          <h1>Create an Account</h1>
          <p>Let's get you started on our platform.</p>
        </div>

        {apiError && (
          <div className="api-error-message">
            <AlertTriangle className="error-icon" />
            <span>{apiError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="signup-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <div className="input-wrapper">
              <User className="input-icon" />
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className={`form-input ${errors.username ? 'input-error' : ''}`}
                placeholder="e.g., john_doe"
                autoComplete="username"
              />
            </div>
            {errors.username && (
              <p className="field-error-message">{errors.username}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
                <Mail className="input-icon" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
            </div>
            {errors.email && (
              <p className="field-error-message">{errors.email}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                placeholder="Minimum 6 characters"
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="password-toggle-btn"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.password && (
              <p className="field-error-message">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="submit-button"
          >
            {loading ? (
              <>
                <div className="spinner"></div>
                Creating Account...
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <div className="card-footer">
          <p>
            Already have an account?{' '}
            <button onClick={() => navigate('/')} className="toggle-link">
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;