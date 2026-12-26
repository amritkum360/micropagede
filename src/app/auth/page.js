'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigation } from '@/contexts/NavigationContext';
import LoginForm from '@/components/auth/LoginForm';
import RegisterForm from '@/components/auth/RegisterForm';
import { useRouter } from 'next/navigation';
import useNotification from '@/hooks/useNotification';
import NotificationContainer from '@/components/ui/NotificationContainer';
import useJellyTheme from '@/hooks/useJellyTheme';
import JellyShell, { JellyPaletteButton } from '@/components/ui/JellyShell';
import { ArrowLeft, Sparkles, ShieldCheck, Zap, Globe2 } from 'lucide-react';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { login, register } = useAuth();
  const { navigateWithLoader } = useNavigation();
  const router = useRouter();
  const { notifications, showSuccess, showError, removeNotification } = useNotification();
  const { theme, nextTheme } = useJellyTheme();

  const handleLogin = async (credentials) => {
    setIsLoading(true);
    try {
      const result = await login(credentials);
      if (result.success) {
        showSuccess('Login successful! Welcome back!');
        await navigateWithLoader(router, '/dashboard');
      } else {
        showError(result.error);
      }
    } catch {
      showError('Connection error. Please check your internet connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (userData) => {
    setIsLoading(true);
    try {
      const result = await register(userData);
      if (result.success) {
        showSuccess('Registration successful! Welcome to AboutWebsite!');
        await navigateWithLoader(router, '/dashboard');
      } else {
        showError(result.error);
      }
    } catch {
      showError('Connection error. Please check your internet connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (email) => {
    setIsLoading(true);
    try {
      const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');
      const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to send reset email');
      }

      showSuccess('Password reset link sent! Check your email inbox and spam folder.');
    } catch (error) {
      showError(error.message || 'Failed to send reset email');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <JellyShell theme={theme}>
      <NotificationContainer notifications={notifications} onRemove={removeNotification} />

      {/* Floating Pastel Pill Navbar */}
      <header className="pt-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <nav className="jc-nav-pill rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-3">
            <Link href="/" className="jc-btn-soft px-3.5 py-2 text-xs sm:text-sm gap-1.5">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back Home</span>
            </Link>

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

      {/* Main Auth Stage */}
      <main className="flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        <div className="relative max-w-lg w-full">
          {/* Decorative Floating Jelly Orbs (desktop only) */}
          <div
            className="hidden lg:flex jc-orb-gloss w-16 h-14 text-white absolute -top-6 -left-24 lp-shape-blob"
            style={{ background: 'radial-gradient(circle at 30% 25%, #FFE7D8, #FF7D4E 55%, #D92D20)' }}
            aria-hidden="true"
          >
            <Sparkles className="w-6 h-6 relative z-10" />
          </div>
          <div
            className="hidden lg:flex jc-orb-gloss w-14 h-14 text-white absolute top-28 -right-24 lp-shape-squircle"
            style={{ background: 'radial-gradient(circle at 30% 25%, #FFFDF2, #FFD644 55%, #B45309)', animationDelay: '0.9s' }}
            aria-hidden="true"
          >
            <Zap className="w-6 h-6 relative z-10" />
          </div>
          <div
            className="hidden lg:flex jc-orb-gloss w-13 h-14 text-white absolute bottom-24 -left-20 lp-shape-drop"
            style={{ background: 'radial-gradient(circle at 30% 25%, #EFF9FF, #38BDF8 55%, #075985)', animationDelay: '1.6s' }}
            aria-hidden="true"
          >
            <Globe2 className="w-6 h-6 relative z-10" />
          </div>
          <div
            className="hidden lg:flex jc-orb-gloss w-14 h-11 text-white absolute bottom-8 -right-20 lp-shape-bean"
            style={{ background: 'radial-gradient(circle at 30% 25%, #EDFFF8, #34D399 55%, #047857)', animationDelay: '1.2s' }}
            aria-hidden="true"
          >
            <ShieldCheck className="w-5 h-5 relative z-10" />
          </div>

          {isLogin ? (
            <LoginForm
              onLogin={handleLogin}
              onSwitchToRegister={() => setIsLogin(false)}
              onForgotPassword={handleForgotPassword}
              isLoading={isLoading}
            />
          ) : (
            <RegisterForm
              onRegister={handleRegister}
              onSwitchToLogin={() => setIsLogin(true)}
              isLoading={isLoading}
            />
          )}
        </div>
      </main>
    </JellyShell>
  );
}
