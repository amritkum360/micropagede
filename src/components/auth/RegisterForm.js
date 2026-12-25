'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Eye,
  EyeOff,
  User,
  Phone,
  Mail,
  Lock,
  ShieldCheck,
  Sparkles,
  Globe2,
  Zap,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import JellyBuddy from '@/components/auth/JellyBuddy';

const RegisterForm = ({ onRegister, onSwitchToLogin, isLoading }) => {
  const [formData, setFormData] = useState({
    phone: '',
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.phone) {
      newErrors.phone = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!formData.fullName) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    } else if (!/^[a-zA-Z\s]+$/.test(formData.fullName)) {
      newErrors.fullName = 'Full name can only contain letters and spaces';
    }
    if (!formData.email) {
      newErrors.email = 'Gmail address is required';
    } else if (!formData.email.endsWith('@gmail.com')) {
      newErrors.email = 'Please use a valid Gmail address (@gmail.com)';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    onRegister(formData);
  };

  return (
    <div className="w-full">
      <div className="text-center mb-6">
        <JellyBuddy
          variant="signup"
          isLookingDown={activeField === 'fullName' || activeField === 'phone' || activeField === 'email'}
          isCoveringEyes={
            (activeField === 'password' && !showPassword) ||
            (activeField === 'confirmPassword' && !showConfirmPassword)
          }
          isPeeking={
            (activeField === 'password' && showPassword) ||
            (activeField === 'confirmPassword' && showConfirmPassword)
          }
          hasError={Object.values(errors).some(Boolean)}
        />
        <h1 className="jc-display jc-ink text-4xl sm:text-5xl font-bold mb-2">
          Create account
        </h1>
        <p className="jc-muted text-sm sm:text-base font-medium">
          Build your glossy single-page website in minutes
        </p>
      </div>

      <div className="jc-soft-pill-card p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { id: 'fullName', name: 'fullName', type: 'text', label: 'Full Name', icon: User, placeholder: 'Enter your full name', autoComplete: 'name' },
            { id: 'phone', name: 'phone', type: 'tel', label: 'Mobile Number', icon: Phone, placeholder: '10-digit mobile number', autoComplete: 'tel', maxLength: '10' },
            { id: 'email', name: 'email', type: 'email', label: 'Gmail Address', icon: Mail, placeholder: 'Enter your Gmail address', autoComplete: 'email' },
          ].map((field) => {
            const Icon = field.icon;
            return (
              <div key={field.id}>
                <label htmlFor={field.id} className="jc-ink block text-sm font-bold mb-1.5">
                  {field.label}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none jc-muted opacity-70">
                    <Icon className="w-4 h-4" />
                  </div>
                  <input
                    id={field.id}
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    required
                    maxLength={field.maxLength}
                    value={formData[field.name]}
                    onChange={handleChange}
                    onFocus={() => setActiveField(field.name)}
                    onBlur={() => setActiveField(null)}
                    className={`jc-input pl-11 pr-4 py-3 text-sm sm:text-base font-medium ${
                      errors[field.name] ? 'jc-input-error' : ''
                    }`}
                    placeholder={field.placeholder}
                  />
                </div>
                {errors[field.name] && (
                  <p className="mt-1.5 text-xs sm:text-sm text-rose-700 flex items-center gap-1.5 font-semibold">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errors[field.name]}</span>
                  </p>
                )}
              </div>
            );
          })}

          <div>
            <label htmlFor="password" className="jc-ink block text-sm font-bold mb-1.5">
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
                autoComplete="new-password"
                required
                value={formData.password}
                onChange={handleChange}
                onFocus={() => setActiveField('password')}
                onBlur={() => setActiveField(null)}
                className={`jc-input pl-11 pr-12 py-3 text-sm sm:text-base font-medium ${
                  errors.password ? 'jc-input-error' : ''
                }`}
                placeholder="Create a strong password"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 pr-4 flex items-center jc-muted opacity-70 hover:opacity-100"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1.5 text-xs sm:text-sm text-rose-700 flex items-center gap-1.5 font-semibold">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errors.password}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="jc-ink block text-sm font-bold mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none jc-muted opacity-70">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                onFocus={() => setActiveField('confirmPassword')}
                onBlur={() => setActiveField(null)}
                className={`jc-input pl-11 pr-12 py-3 text-sm sm:text-base font-medium ${
                  errors.confirmPassword ? 'jc-input-error' : ''
                }`}
                placeholder="Confirm your password"
              />
              <button
                type="button"
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 pr-4 flex items-center jc-muted opacity-70 hover:opacity-100"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1.5 text-xs sm:text-sm text-rose-700 flex items-center gap-1.5 font-semibold">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errors.confirmPassword}</span>
              </p>
            )}
          </div>

          <div className="flex items-start gap-2.5 pt-1">
            <input
              id="agree-terms"
              name="agree-terms"
              type="checkbox"
              required
              className="h-4 w-4 rounded accent-slate-900 mt-1 flex-shrink-0"
            />
            <label htmlFor="agree-terms" className="jc-muted text-xs sm:text-sm font-medium leading-relaxed">
              I agree to the{' '}
              <Link href="/terms-of-service" className="jc-ink font-bold underline decoration-2 underline-offset-2">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy-policy" className="jc-ink font-bold underline decoration-2 underline-offset-2">
                Privacy Policy
              </Link>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="jc-btn-primary w-full py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center justify-center relative z-10">
                <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2.5" />
                Creating your account...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2 relative z-10">
                <Sparkles className="w-4 h-4" />
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="jc-muted text-sm font-medium">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="jc-ink font-bold underline decoration-2 underline-offset-2 hover:opacity-70 transition-opacity"
            >
              Sign in here
            </button>
          </p>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-4 text-center">
        {[
          { label: 'Single Page', icon: Globe2, grad: 'radial-gradient(circle at 30% 25%, #EFF9FF, #38BDF8 55%, #075985)', shape: 'lp-shape-drop' },
          { label: 'Lightning Fast', icon: Zap, grad: 'radial-gradient(circle at 30% 25%, #FFE7D8, #FF7D4E 55%, #D92D20)', shape: 'lp-shape-squircle' },
          { label: 'Auto SSL', icon: Sparkles, grad: 'radial-gradient(circle at 30% 25%, #F8F3FF, #A78BFA 55%, #5B21B6)', shape: 'lp-shape-bean' },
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
  );
};

export default RegisterForm;
