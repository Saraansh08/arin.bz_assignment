import React, { useState } from 'react';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import authService from '../../services/auth';
import '../../login.css';
import { validateLoginForm, getErrorMessage } from '../../utils/helpers';

const Login = ({ onToggle, onLoginSuccess }) => {
  const [formData, setFormData] = useState({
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
    
    // Clear field error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Clear API error
    if (apiError) setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validation = validateLoginForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    setApiError('');

    try {
      const result = await authService.login(formData);
      
      if (onLoginSuccess) {
        onLoginSuccess(result.user);
      }
    } catch (error) {
      setApiError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-form-container">
        <div className="login-error">
          <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <LogIn className="h-6 w-6 text-blue-600" />
          </div>
          <h2 className="login-title">Welcome Back</h2>
          <p className="text-gray-600">Sign in to your marketing dashboard</p>
        </div>

        {apiError && (
          <div className="login-error-message">
            {apiError}
          </div>
        )}

        <form className="login-form" onSubmit={handleSubmit}>
          <div >
            <label className="login-label" htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`login-input${errors.email ? ' login-input-error' : ''}`}
              placeholder="Enter your email"
              autoComplete="email"
              style={{ width:'90%'}}
            />
            {errors.email && (
              <p className="login-error-message">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="login-label" htmlFor="password">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`login-input${errors.password ? ' login-input-error' : ''}`}
                placeholder="Enter your password"
                autoComplete="current-password"
                style={{ width:'90%'}}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="login-password-toggle"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="login-error-message">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="login-btn"
          >
            {loading ? (
              <>
                <div className="login-spinner"></div>
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <button
              onClick={onToggle}
              className="login-toggle"
            >
              Create an account
            </button>
          </p>
        </div>

        {/* <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Demo credentials: user@test.com / password123
          </p>
        </div> */}
      </div>
    </div>
  );
};

export default Login;