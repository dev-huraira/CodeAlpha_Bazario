import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  // Field states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Status states
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    
    // Name validation
    if (!name.trim()) {
      tempErrors.name = 'Full name is required';
    } else if (name.trim().length < 2) {
      tempErrors.name = 'Name must be at least 2 characters long';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!emailRegex.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters long';
    }

    // Confirm password validation
    if (!confirmPassword) {
      tempErrors.confirmPassword = 'Confirm your password';
    } else if (password !== confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    
    // Client-side validations
    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      await register(name.trim(), email.trim(), password);
      // Auto-logged in via context. Navigate to homepage
      navigate('/', { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || err.message || '';
      if (msg.toLowerCase().includes('registered') || msg.toLowerCase().includes('exists')) {
        setErrors((prev) => ({ ...prev, email: 'Email already registered' }));
      } else {
        setFormError(msg || 'Failed to complete registration');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col justify-between">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white border border-borderCustom rounded-xl shadow-card p-8 sm:p-10">
          
          {/* Header Area */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl mx-auto mb-4 animate-bounce">
              📝
            </div>
            <h2 className="text-page font-bold text-textPrimary mb-1 tracking-tight">Create Account</h2>
            <p className="text-textSecondary text-body-sm">Sign up for your new Bazario account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Full Name Input */}
            <div>
              <label htmlFor="name" className="block text-body-sm font-semibold text-textPrimary mb-1">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                disabled={loading}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors(prev => ({ ...prev, name: '' }));
                }}
                placeholder="John Doe"
                className={`w-full border rounded-lg px-4 py-2 text-body focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all disabled:opacity-60 bg-white text-textPrimary ${
                  errors.name ? 'border-danger focus:border-danger' : 'border-borderCustom focus:border-primary'
                }`}
              />
              {errors.name && (
                <p className="text-danger text-muted mt-1 font-medium">{errors.name}</p>
              )}
            </div>

            {/* Email Address Input */}
            <div>
              <label htmlFor="email" className="block text-body-sm font-semibold text-textPrimary mb-1">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                disabled={loading}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                }}
                placeholder="john.doe@example.com"
                className={`w-full border rounded-lg px-4 py-2 text-body focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all disabled:opacity-60 bg-white text-textPrimary ${
                  errors.email ? 'border-danger focus:border-danger' : 'border-borderCustom focus:border-primary'
                }`}
              />
              {errors.email && (
                <p className="text-danger text-muted mt-1 font-medium">{errors.email}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-body-sm font-semibold text-textPrimary mb-1">
                Password (min 6 chars)
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  disabled={loading}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
                  }}
                  placeholder="••••••••"
                  className={`w-full border rounded-lg pl-4 pr-10 py-2 text-body focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all disabled:opacity-60 bg-white text-textPrimary ${
                    errors.password ? 'border-danger focus:border-danger' : 'border-borderCustom focus:border-primary'
                  }`}
                />
                <button
                  type="button"
                  tabIndex="-1"
                  disabled={loading}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-textSecondary hover:text-primary transition-colors focus:outline-none"
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-danger text-muted mt-1 font-medium">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password Input */}
            <div>
              <label htmlFor="confirmPassword" className="block text-body-sm font-semibold text-textPrimary mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  disabled={loading}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: '' }));
                  }}
                  placeholder="••••••••"
                  className={`w-full border rounded-lg pl-4 pr-10 py-2 text-body focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all disabled:opacity-60 bg-white text-textPrimary ${
                    errors.confirmPassword ? 'border-danger focus:border-danger' : 'border-borderCustom focus:border-primary'
                  }`}
                />
                <button
                  type="button"
                  tabIndex="-1"
                  disabled={loading}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-textSecondary hover:text-primary transition-colors focus:outline-none"
                >
                  {showConfirmPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-danger text-muted mt-1 font-medium">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primaryHover text-white py-2.5 px-4 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 flex items-center justify-center gap-2 disabled:opacity-60 mt-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Creating Account...</span>
                </>
              ) : (
                'Register'
              )}
            </button>
          </form>

          {/* Form-level Error Alert (rendered below the form) */}
          {formError && (
            <div className="mt-4 p-3 bg-danger/10 border border-danger/20 text-danger text-body-sm font-semibold rounded-lg text-center animate-fadeIn">
              ⚠️ {formError}
            </div>
          )}

          {/* Footer Link */}
          <div className="border-t border-borderCustom mt-6 pt-5 text-center">
            <span className="text-body-sm text-textSecondary">Already have an account? </span>
            <Link to="/login" className="text-body-sm text-primary hover:text-primaryHover font-semibold transition-colors">
              Login here
            </Link>
          </div>
        </div>
      </div>

      {/* Copy footer banner */}
      <div className="py-4 text-center text-muted text-textMuted bg-white border-t border-borderCustom select-none text-body-sm">
        &copy; {new Date().getFullYear()} Bazario. All rights reserved.
      </div>
    </div>
  );
};

export default RegisterPage;
