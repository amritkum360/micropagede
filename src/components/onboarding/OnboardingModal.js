'use client';

import { useState, useEffect, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import useNotification from '@/hooks/useNotification';
import { useAuth } from '@/contexts/AuthContext';
import { APP_DOMAIN, getSubdomainUrl } from '@/config/appConfig';
import Image from 'next/image';

const OnboardingModal = ({ isOpen, onComplete }) => {
  const [formData, setFormData] = useState({
    websiteName: '',
    subdomain: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subdomainStatus, setSubdomainStatus] = useState({
    checking: false,
    available: null,
    message: '',
  });
  const { showError, showSuccess } = useNotification();
  const { completeOnboarding, checkSubdomain } = useAuth();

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
      setFormData({
        websiteName: '',
        subdomain: '',
      });
      setErrors({});
      setSubdomainStatus({ checking: false, available: null, message: '' });
    }
  }, [isOpen]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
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
      const defaultSections = ['header', 'hero', 'about', 'contact', 'footer'];
      const defaultTheme = 'default';

      const result = await completeOnboarding({
        websiteName: formData.websiteName.trim(),
        subdomain: formData.subdomain.trim().toLowerCase(),
        selectedSections: defaultSections,
        selectedTheme: defaultTheme,
      });

      showSuccess('🎉 Welcome! Your website has been created successfully!');

      setTimeout(() => {
        onComplete(result.user);
      }, 1000);
    } catch (error) {
      console.error('❌ Onboarding completion error:', error);
      showError(`❌ Failed to complete onboarding: ${error.message || 'Please try again.'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#000000ab] flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg max-h-[90vh] overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="px-6 py-6 border-b border-gray-100">
          <div className="text-center">
            <Image
              src="/logo.PNG"
              alt="AboutWebsite Logo"
              width={32}
              height={32}
              className="w-32 h-14 object-contain mx-auto"
              unoptimized={true}
            />
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Welcome to AboutWebsite</h2>
            <p className="text-sm text-gray-600">Set your website name and subdomain to get started</p>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Website Name
            </label>
            <input
              type="text"
              value={formData.websiteName}
              onChange={(e) => handleInputChange('websiteName', e.target.value)}
              placeholder="Enter your website name"
              className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.websiteName ? 'border-red-300' : ''
              }`}
            />
            {errors.websiteName && (
              <p className="mt-1 text-sm text-red-600">{errors.websiteName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subdomain
            </label>
            <div className="flex items-center">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={formData.subdomain}
                  onChange={(e) => handleInputChange('subdomain', e.target.value.toLowerCase())}
                  placeholder="mybusiness"
                  className={`w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.subdomain
                      ? 'border-red-300'
                      : subdomainStatus.available === true
                      ? 'border-green-300'
                      : subdomainStatus.available === false
                      ? 'border-red-300'
                      : ''
                  }`}
                />
                {subdomainStatus.checking && (
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                  </div>
                )}
                {!subdomainStatus.checking && subdomainStatus.available === true && (
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                )}
                {!subdomainStatus.checking && subdomainStatus.available === false && (
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
              <div className="px-3 py-2 bg-gray-50 border border-l-0 border-gray-300 rounded-r-md text-gray-600 text-sm">
                .{APP_DOMAIN}
              </div>
            </div>
            {errors.subdomain && (
              <p className="mt-1 text-sm text-red-600">{errors.subdomain}</p>
            )}
            {subdomainStatus.message && !errors.subdomain && (
              <p
                className={`mt-1 text-xs ${
                  subdomainStatus.available === true
                    ? 'text-green-600'
                    : subdomainStatus.available === false
                    ? 'text-red-600'
                    : 'text-gray-500'
                }`}
              >
                {subdomainStatus.message}
              </p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              Your website will be available at:{' '}
              <span className="font-medium text-blue-600">
                {getSubdomainUrl(formData.subdomain || 'yourname')}
              </span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end items-center border-t border-gray-200">
          <button
            onClick={handleCreateWebsite}
            disabled={isSubmitting || subdomainStatus.checking}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating Website...
              </>
            ) : (
              <>
                Create Website
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;
