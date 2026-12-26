'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useNavigation } from '@/contexts/NavigationContext';
import useJellyTheme from '@/hooks/useJellyTheme';
import JellyShell, { JellyPaletteButton } from '@/components/ui/JellyShell';
import {
  Eye,
  EyeOff,
  Lock,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import LoadingIndicator from '@/components/ui/LoadingIndicator';

function ResetPasswordForm() {
  const [formData, setFormData] = useState({ newPassword: '', confirmPassword: '' });
  const [showPasswords, setShowPasswords] = useState({ new: false, confirm: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [token, setToken] = useState('');
  const [tokenValid, setTokenValid] = useState(false);
  const [validatingToken, setValidatingToken] = useState(true);

  const router = useRouter();
  const { navigateWithLoader } = useNavigation();
  const searchParams = useSearchParams();
  const { theme, nextTheme } = useJellyTheme();

  useEffect(() => {
    const tokenFromUrl = searchParams.get('token');
    if (tokenFromUrl) {
      setToken(tokenFromUrl);
      validateToken(tokenFromUrl);
    } else {
      setValidatingToken(false);
      setError('No reset token provided');
    }
  }, [searchParams]);

  const validateToken = async (resetToken) => {
    try {
      const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');
      const response = await fetch(`${API_BASE_URL}/auth/validate-reset-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken }),
      });

      const data = await response.json();
      if (response.ok) {
        setTokenValid(true);
      } else {
        setError(data.message || 'Invalid or expired reset token');
      }
    } catch {
      setError('Failed to validate reset token');
    } finally {
      setValidatingToken(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.newPassword || !formData.confirmPassword) {
      setError('All fields are required');
      return;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (formData.newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');
      const response = await fetch(`${API_BASE_URL}/auth/reset-password-with-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword: formData.newPassword }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to reset password');
      }
      setSuccess('Password reset successfully! Redirecting to login...');
      setTimeout(() => {
        navigateWithLoader(router, '/auth');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  if (validatingToken) {
    return <LoadingIndicator text="Validating reset token..." />;
  }

  return (
    <JellyShell theme={theme} className="flex flex-col">
      <header className="pt-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <nav className="jc-nav-pill rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigateWithLoader(router, '/auth')}
              className="jc-btn-soft px-3.5 py-2 text-xs sm:text-sm gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Login</span>
            </button>

            <Link href="/" className="flex items-center flex-shrink-0">
              <Image
                src="/logo.png"
                alt="AboutWebsite Logo"
                width={120}
                height={42}
                className="w-24 sm:w-28 h-10 object-contain"
                unoptimized={true}
              />
            </Link>

            <JellyPaletteButton theme={theme} onSwap={nextTheme} />
          </nav>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
        <div className="relative max-w-md w-full">
          <div
            className="hidden lg:flex jc-orb-gloss w-14 h-14 text-white absolute -top-8 -right-20 lp-shape-squircle"
            style={{ background: 'radial-gradient(circle at 30% 25%, #FFFDF2, #FFD644 55%, #B45309)' }}
            aria-hidden="true"
          >
            <Sparkles className="w-6 h-6 relative z-10" />
          </div>

          {!tokenValid ? (
            <div className="jc-soft-pill-card p-8 text-center">
              <div
                className="jc-orb-gloss lp-shape-blob w-20 h-18 mx-auto mb-5 text-white"
                style={{ background: 'radial-gradient(circle at 30% 25%, #FFB4A8, #FB5A5A 55%, #C81E46)' }}
              >
                <ShieldAlert className="w-8 h-8 relative z-10" />
              </div>
              <h2 className="jc-display jc-ink text-3xl font-bold mb-3">Invalid Reset Link</h2>
              <p className="jc-muted text-sm sm:text-base font-medium mb-7">
                {error || 'This password reset link is invalid or has expired.'}
              </p>
              <button
                type="button"
                onClick={() => navigateWithLoader(router, '/auth')}
                className="jc-btn-primary w-full py-3.5 text-base"
              >
                <ArrowLeft className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Back to Login</span>
              </button>
            </div>
          ) : (
            <>
              <div className="text-center mb-7">
                <div
                  className="jc-orb-gloss lp-shape-squircle w-20 h-18 mx-auto mb-4 text-white"
                  style={{ background: 'var(--jc-jelly-grad)' }}
                >
                  <Lock className="w-8 h-8 relative z-10" />
                </div>
                <h1 className="jc-display jc-ink text-4xl font-bold mb-2">Reset Password</h1>
                <p className="jc-muted text-sm sm:text-base font-medium">
                  Enter your new password below
                </p>
              </div>

              <div className="jc-soft-pill-card p-6 sm:p-8">
                {success && (
                  <div className="mb-5 p-3.5 rounded-2xl bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center gap-2.5 text-emerald-950">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-700" />
                    <p className="text-sm font-semibold">{success}</p>
                  </div>
                )}

                {error && (
                  <div className="mb-5 p-3.5 rounded-2xl bg-rose-500/20 border-2 border-rose-500/40 flex items-center gap-2.5 text-rose-950">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-700" />
                    <p className="text-sm font-semibold">{error}</p>
                  </div>
                )}

                <form className="space-y-5" onSubmit={handleSubmit}>
                  {[
                    { id: 'newPassword', key: 'new', label: 'New Password', placeholder: 'Enter new password' },
                    { id: 'confirmPassword', key: 'confirm', label: 'Confirm New Password', placeholder: 'Confirm new password' },
                  ].map((field) => (
                    <div key={field.id}>
                      <label htmlFor={field.id} className="jc-ink block text-sm font-bold mb-2">
                        {field.label}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none jc-muted opacity-70">
                          <Lock className="w-4 h-4" />
                        </div>
                        <input
                          id={field.id}
                          name={field.id}
                          type={showPasswords[field.key] ? 'text' : 'password'}
                          autoComplete="new-password"
                          required
                          value={formData[field.id]}
                          onChange={handleChange}
                          className="jc-input pl-11 pr-12 py-3 text-sm sm:text-base font-medium"
                          placeholder={field.placeholder}
                        />
                        <button
                          type="button"
                          aria-label={showPasswords[field.key] ? 'Hide password' : 'Show password'}
                          className="absolute inset-y-0 right-0 pr-4 flex items-center jc-muted opacity-70 hover:opacity-100"
                          onClick={() => togglePasswordVisibility(field.key)}
                        >
                          {showPasswords[field.key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  ))}

                  <button
                    type="submit"
                    disabled={loading}
                    className="jc-btn-primary w-full py-3.5 text-base disabled:opacity-60"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <span>{loading ? 'Resetting Password...' : 'Reset Password'}</span>
                      {!loading && <ArrowRight className="w-4 h-4" />}
                    </span>
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </main>
    </JellyShell>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<LoadingIndicator text="Loading..." />}>
      <ResetPasswordForm />
    </Suspense>
  );
}
