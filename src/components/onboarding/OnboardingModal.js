'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  ArrowRight,
  Globe2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Rocket,
} from 'lucide-react';
import useNotification from '@/hooks/useNotification';
import { useAuth } from '@/contexts/AuthContext';
import useJellyTheme from '@/hooks/useJellyTheme';
import JellyShell, { JellyPaletteButton } from '@/components/ui/JellyShell';
import { APP_DOMAIN, getSubdomainUrl } from '@/config/appConfig';

const OnboardingModal = ({ isOpen, onComplete }) => {
  const [formData, setFormData] = useState({ websiteName: '', subdomain: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subdomainStatus, setSubdomainStatus] = useState({
    checking: false,
    available: null,
    message: '',
  });
  const { showError, showSuccess } = useNotification();
  const { completeOnboarding, checkSubdomain } = useAuth();
  const { theme, nextTheme } = useJellyTheme();

  const checkSubdomainAvailability = useCallback(async (subdomain) => {
    if (!subdomain || subdomain.length < 3) {
      setSubdomainStatus({ checking: false, available: null, message: '' });
      return;
    }

    setSubdomainStatus({ checking: true, available: null, message: 'Checking availability...' });
    try {
      const result = await checkSubdomain(subdomain);
      setSubdomainStatus({
        checking: false,
        available: result.available,
        message: result.message,
      });
    } catch (error) {
      console.error('Subdomain check error:', error);
      setSubdomainStatus({
        checking: false,
        available: false,
        message: error.message || 'Error checking subdomain',
      });
    }
  }, [checkSubdomain]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (formData.subdomain) {
        checkSubdomainAvailability(formData.subdomain);
      }
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [formData.subdomain, checkSubdomainAvailability]);

  useEffect(() => {
    if (isOpen) {
      setFormData({ websiteName: '', subdomain: '' });
      setErrors({});
      setSubdomainStatus({ checking: false, available: null, message: '' });
    }
  }, [isOpen]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.websiteName.trim()) {
      newErrors.websiteName = 'Website name is required';
    } else if (formData.websiteName.trim().length < 2) {
      newErrors.websiteName = 'Website name must be at least 2 characters';
    }
    if (!formData.subdomain.trim()) {
      newErrors.subdomain = 'Subdomain is required';
    } else if (!/^[a-z0-9-]+$/.test(formData.subdomain)) {
      newErrors.subdomain = 'Subdomain can only contain lowercase letters, numbers, and hyphens';
    } else if (formData.subdomain.length < 3) {
      newErrors.subdomain = 'Subdomain must be at least 3 characters';
    } else if (subdomainStatus.checking) {
      newErrors.subdomain = 'Please wait while we check subdomain availability';
    } else if (subdomainStatus.available === false) {
      newErrors.subdomain = subdomainStatus.message || 'This subdomain is not available';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateWebsite = async () => {
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      const result = await completeOnboarding({
        websiteName: formData.websiteName.trim(),
        subdomain: formData.subdomain.trim().toLowerCase(),
        selectedSections: ['header', 'hero', 'about', 'contact', 'footer'],
        selectedTheme: 'default',
      });
      showSuccess('Welcome! Your website has been created successfully!');
      setTimeout(() => {
        onComplete(result.user);
      }, 1000);
    } catch (error) {
      console.error('❌ Onboarding completion error:', error);
      showError(`Failed to complete onboarding: ${error.message || 'Please try again.'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <JellyShell theme={theme} className="min-h-screen flex items-center justify-center p-4">
        <div className="fixed top-4 right-4 z-20">
          <JellyPaletteButton theme={theme} onSwap={nextTheme} />
        </div>

        <div className="relative w-full max-w-lg">
          <div
            className="hidden sm:flex jc-orb-gloss lp-shape-squircle w-12 h-12 text-white absolute -top-6 -left-6 z-20"
            style={{ background: 'radial-gradient(circle at 30% 25%, #FFFDF2, #FFD644 55%, #B45309)' }}
            aria-hidden="true"
          >
            <Sparkles className="w-5 h-5 relative z-10" />
          </div>
          <div
            className="hidden sm:flex jc-orb-gloss lp-shape-drop w-12 h-13 text-white absolute -bottom-5 -right-5 z-20"
            style={{ background: 'radial-gradient(circle at 30% 25%, #EFF9FF, #38BDF8 55%, #075985)', animationDelay: '1s' }}
            aria-hidden="true"
          >
            <Globe2 className="w-5 h-5 relative z-10" />
          </div>

          <div className="jc-soft-pill-card p-6 sm:p-8">
            <div className="text-center mb-6">
              <div
                className="jc-orb-gloss lp-shape-blob w-20 h-18 mx-auto mb-4 text-white"
                style={{ background: 'var(--jc-jelly-grad)' }}
              >
                <Rocket className="w-8 h-8 relative z-10" />
              </div>
              <h2 className="jc-display jc-ink text-3xl font-bold mb-1.5">
                Welcome to AboutWebsite
              </h2>
              <p className="jc-muted text-sm font-medium">
                Pick a website name and claim your free subdomain
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="jc-ink block text-sm font-bold mb-2">Website Name</label>
                <input
                  type="text"
                  value={formData.websiteName}
                  onChange={(e) => handleInputChange('websiteName', e.target.value)}
                  placeholder="e.g. Sharma Dental Clinic"
                  className={`jc-input px-4 py-3 text-sm sm:text-base font-medium ${
                    errors.websiteName ? 'jc-input-error' : ''
                  }`}
                />
                {errors.websiteName && (
                  <p className="mt-1.5 text-xs sm:text-sm text-rose-700 flex items-center gap-1.5 font-semibold">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errors.websiteName}</span>
                  </p>
                )}
              </div>

              <div>
                <label className="jc-ink block text-sm font-bold mb-2">Subdomain</label>
                <div className="flex items-stretch gap-2">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={formData.subdomain}
                      onChange={(e) => handleInputChange('subdomain', e.target.value.toLowerCase())}
                      placeholder="mybusiness"
                      className={`jc-input pl-4 pr-10 py-3 text-sm sm:text-base font-medium ${
                        errors.subdomain || subdomainStatus.available === false ? 'jc-input-error' : ''
                      }`}
                    />
                    {subdomainStatus.checking && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <Loader2 className="w-4 h-4 jc-ink animate-spin" />
                      </div>
                    )}
                    {!subdomainStatus.checking && subdomainStatus.available === true && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      </div>
                    )}
                    {!subdomainStatus.checking && subdomainStatus.available === false && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <AlertCircle className="w-4 h-4 text-rose-600" />
                      </div>
                    )}
                  </div>
                  <div className="jc-subpill rounded-[22px] px-3.5 flex items-center jc-ink text-xs sm:text-sm font-bold flex-shrink-0">
                    .{APP_DOMAIN}
                  </div>
                </div>

                {errors.subdomain && (
                  <p className="mt-1.5 text-xs sm:text-sm text-rose-700 flex items-center gap-1.5 font-semibold">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errors.subdomain}</span>
                  </p>
                )}
                {subdomainStatus.message && !errors.subdomain && (
                  <p
                    className={`mt-1.5 text-xs font-bold ${
                      subdomainStatus.available === true
                        ? 'text-emerald-700'
                        : subdomainStatus.available === false
                        ? 'text-rose-700'
                        : 'jc-muted'
                    }`}
                  >
                    {subdomainStatus.message}
                  </p>
                )}

                <div className="mt-3 jc-subpill rounded-2xl px-4 py-2.5 flex items-center gap-2 text-xs sm:text-sm">
                  <Globe2 className="w-4 h-4 jc-ink flex-shrink-0" />
                  <span className="jc-muted font-medium truncate">
                    Live at:{' '}
                    <span className="jc-ink font-bold">
                      {getSubdomainUrl(formData.subdomain || 'yourname')}
                    </span>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCreateWebsite}
                disabled={isSubmitting || subdomainStatus.checking}
                className="jc-btn-primary w-full py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center relative z-10">
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2.5" />
                    Creating Website...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2 relative z-10">
                    <span>Create Website</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </JellyShell>
    </div>
  );
};

export default OnboardingModal;
