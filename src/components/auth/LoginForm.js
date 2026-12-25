'use client';

import { useState } from 'react';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ShieldCheck,
  Globe2,
  Zap,
  Sparkles,
  X,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import JellyBuddy from '@/components/auth/JellyBuddy';

const LoginForm = ({ onLogin, onSwitchToRegister, onForgotPassword, isLoading }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [errors, setErrors] = useState({});
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);
  const [forgotPasswordSuccess, setForgotPasswordSuccess] = useState(false);
  const [forgotPasswordError, setForgotPasswordError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    onLogin(formData);
  };

  const handleForgotPasswordClick = (e) => {
    e.preventDefault();
    setForgotPasswordEmail(formData.email || '');
    setShowForgotPasswordModal(true);
    setForgotPasswordError('');
    setForgotPasswordSuccess(false);
  };

  const handleForgotPasswordSubmit = async (e) => {
    e.preventDefault();
    if (!forgotPasswordEmail) {
      setForgotPasswordError('Please enter your email address');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(forgotPasswordEmail)) {
      setForgotPasswordError('Please enter a valid email address');
      return;
    }
    setForgotPasswordLoading(true);
    setForgotPasswordError('');
    try {
      await onForgotPassword(forgotPasswordEmail);
      setForgotPasswordSuccess(true);
      setTimeout(() => {
        setShowForgotPasswordModal(false);
        setForgotPasswordSuccess(false);
      }, 3000);
    } catch (error) {
      setForgotPasswordError(error.message || 'Failed to send reset email');
    } finally {
      setForgotPasswordLoading(false);
    }
  };

  const closeModal = () => {
    setShowForgotPasswordModal(false);
    setForgotPasswordError('');
    setForgotPasswordSuccess(false);
  };

  return (
    <>
      <div className="w-full">
        {/* Header */}
        <div className="text-center mb-6">
          <JellyBuddy
            variant="login"
            isLookingDown={activeField === 'email'}
            isCoveringEyes={activeField === 'password' && !showPassword}
            isPeeking={activeField === 'password' && showPassword}
            hasError={Boolean(errors.email || errors.password)}
          />
          <h1 className="jc-display jc-ink text-4xl sm:text-5xl font-bold mb-2">
            Welcome back
          </h1>
          <p className="jc-muted text-sm sm:text-base font-medium">
            Sign in to keep squishing your ideas live
          </p>
        </div>

        {/* Soft Pastel Jelly Card */}
        <div className="jc-soft-pill-card p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="jc-ink block text-sm font-bold mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none jc-muted opacity-70">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setActiveField('email')}
                  onBlur={() => setActiveField(null)}
                  className={`jc-input pl-11 pr-4 py-3 text-sm sm:text-base font-medium ${
                    errors.email ? 'jc-input-error' : ''
                  }`}
                  placeholder="Enter your email address"
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-xs sm:text-sm text-rose-700 flex items-center gap-1.5 font-semibold">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="jc-ink block text-sm font-bold mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none jc-muted opacity-70">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setActiveField('password')}
                  onBlur={() => setActiveField(null)}
                  className={`jc-input pl-11 pr-12 py-3 text-sm sm:text-base font-medium ${
                    errors.password ? 'jc-input-error' : ''
                  }`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center jc-muted hover:opacity-100 opacity-70 transition-opacity"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-2 text-xs sm:text-sm text-rose-700 flex items-center gap-1.5 font-semibold">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errors.password}</span>
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <label htmlFor="remember-me" className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded accent-slate-900"
                />
                <span className="jc-muted text-sm font-semibold">Remember me</span>
              </label>

              <button
                type="button"
                onClick={handleForgotPasswordClick}
                className="jc-ink text-sm font-bold underline decoration-2 underline-offset-2 hover:opacity-70 transition-opacity"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="jc-btn-primary w-full py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center relative z-10">
                  <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2.5" />
                  Signing you in...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2 relative z-10">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="jc-muted text-sm font-medium">
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="jc-ink font-bold underline decoration-2 underline-offset-2 hover:opacity-70 transition-opacity"
              >
                Create one here
              </button>
            </p>
          </div>
        </div>

        {/* Mini Jelly Highlights */}
        <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-4 text-center">
          {[
            { label: 'Single Page', icon: Globe2, grad: 'radial-gradient(circle at 30% 25%, #EFF9FF, #38BDF8 55%, #075985)', shape: 'lp-shape-squircle' },
            { label: 'Lightning Fast', icon: Zap, grad: 'radial-gradient(circle at 30% 25%, #FFE7D8, #FF7D4E 55%, #D92D20)', shape: 'lp-shape-blob' },
            { label: 'Auto SSL', icon: Sparkles, grad: 'radial-gradient(circle at 30% 25%, #F8F3FF, #A78BFA 55%, #5B21B6)', shape: 'lp-shape-drop' },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.label} className="jc-soft-pill-card p-3.5 sm:p-4">
                <div
                  className={`jc-orb-gloss ${feat.shape} w-10 h-10 mx-auto mb-2 text-white`}
                  style={{ background: feat.grad }}
                >
                  <Icon className="w-5 h-5 relative z-10" />
                </div>
                <p className="jc-display jc-ink text-xs sm:text-sm font-semibold">{feat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPasswordModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="jc-modal max-w-md w-full p-7 sm:p-8 relative">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="jc-btn-soft w-9 h-9 p-0 absolute top-4 right-4"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-6">
              <div
                className="jc-orb-gloss lp-shape-squircle w-16 h-16 mx-auto mb-4 text-white"
                style={{ background: 'var(--jc-jelly-grad)' }}
              >
                <Mail className="w-7 h-7 relative z-10" />
              </div>
              <h3 className="jc-display jc-ink text-2xl font-bold mb-2">
                Reset Your Password
              </h3>
              <p className="jc-muted text-sm font-medium">
                Enter your email address and we&apos;ll send you a reset link.
              </p>
            </div>

            {forgotPasswordSuccess && (
              <div className="mb-5 p-3.5 rounded-2xl bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center gap-2.5 text-emerald-950">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-700" />
                <p className="text-sm font-semibold">Reset link sent! Check your inbox &amp; spam folder.</p>
              </div>
            )}

            {forgotPasswordError && (
              <div className="mb-5 p-3.5 rounded-2xl bg-rose-500/20 border-2 border-rose-500/40 flex items-center gap-2.5 text-rose-950">
                <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-700" />
                <p className="text-sm font-semibold">{forgotPasswordError}</p>
              </div>
            )}

            <form onSubmit={handleForgotPasswordSubmit} className="space-y-5">
              <div>
                <label htmlFor="forgot-email" className="jc-ink block text-sm font-bold mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none jc-muted opacity-70">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="forgot-email"
                    type="email"
                    value={forgotPasswordEmail}
                    onChange={(e) => setForgotPasswordEmail(e.target.value)}
                    className="jc-input pl-11 pr-4 py-3 text-sm font-medium"
                    placeholder="Enter your email address"
                    disabled={forgotPasswordLoading}
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="jc-btn-soft flex-1 py-3 text-sm"
                  disabled={forgotPasswordLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={forgotPasswordLoading}
                  className="jc-btn-primary flex-1 py-3 text-sm disabled:opacity-60"
                >
                  <span className="relative z-10">
                    {forgotPasswordLoading ? 'Sending...' : 'Send Reset Link'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default LoginForm;
