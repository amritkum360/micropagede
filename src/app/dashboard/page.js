'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigation } from '@/contexts/NavigationContext';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import SubscriptionModal from './subscriptions/SubscriptionModal';
import RenewModal from './subscriptions/RenewModal';
import ExpiryWarning from './subscriptions/ExpiryWarning';
import SubscriptionStatus from './subscriptions/SubscriptionStatus';
import useSubscription from './subscriptions/useSubscription';
import useJellyTheme from '@/hooks/useJellyTheme';
import JellyShell, { JellyPaletteButton } from '@/components/ui/JellyShell';
import { APP_DOMAIN, getSubdomainUrl } from '@/config/appConfig';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  User,
  Globe,
  X,
  CreditCard,
  Rocket,
  PauseCircle,
  Lock,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ShieldCheck,
  ExternalLink,
  Loader2,
} from 'lucide-react';
import useNotification from '@/hooks/useNotification';
import NotificationContainer from '@/components/ui/NotificationContainer';
import LoadingIndicator from '@/components/ui/LoadingIndicator';
import Image from 'next/image';

function DashboardContent() {
  const { user, getWebsites, deleteWebsite, publishWebsite, unpublishWebsite, updateWebsite, getDomains, updateDomain, checkDomainDNS, getWebsite, checkCustomDomain, requestSSL, getSSLStatus } = useAuth();
  const { navigateWithLoader } = useNavigation();
  const { theme, nextTheme } = useJellyTheme();
  const [websites, setWebsites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [publishingId, setPublishingId] = useState(null);
  const [unpublishingId, setUnpublishingId] = useState(null);
  const [isOperationInProgress, setIsOperationInProgress] = useState(false);
  const [showDomainModal, setShowDomainModal] = useState(false);
  const [selectedWebsite, setSelectedWebsite] = useState(null);
  const [customDomain, setCustomDomain] = useState('');
  const [addingDomain, setAddingDomain] = useState(false);
  const [dnsStatus, setDnsStatus] = useState({});
  const [checkingDNS, setCheckingDNS] = useState({});
  const [customDomainStatus, setCustomDomainStatus] = useState({ checking: false, available: null, message: '' });
  const [sslStatus, setSslStatus] = useState({});
  const [requestingSSL, setRequestingSSL] = useState({});
  const checkedDnsRef = useRef(new Set());
  const checkedSslRef = useRef(new Set());
  const { showSuccess, showError, showWarning, notifications, removeNotification } = useNotification();

  const {
    subscription,
    subscriptionPlans,
    showSubscriptionModal,
    showRenewModal,
    showExpiryWarning,
    daysUntilExpiry,
    creatingSubscription,
    setShowSubscriptionModal,
    setShowRenewModal,
    handleCreateSubscription,
    handleRenewSubscription,
    handleDismissWarning,
    handleShowRenewModal,
    handleShowSubscriptionModal,
    loadSubscription
  } = useSubscription();

  const router = useRouter();

  const loadWebsites = useCallback(async (isInitialLoad = false) => {
    try {
      const userWebsites = await getWebsites();
      setWebsites(userWebsites || []);
      if (isInitialLoad) setInitialLoadComplete(true);
    } catch (error) {
      console.error('❌ Failed to load websites:', error);
      setWebsites([]);
    } finally {
      if (isInitialLoad) setLoading(false);
    }
  }, [getWebsites]);

  useEffect(() => {
    if (user && user.id && !initialLoadComplete) {
      const loadData = async () => {
        try {
          await Promise.all([loadWebsites(true), loadSubscription()]);
        } catch (error) {
          console.error('Error loading dashboard data:', error);
        }
      };
      loadData();
    }
  }, [user?.id, initialLoadComplete]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCreateWebsite = async () => {
    if (websites.length >= 1) {
      showWarning('You already have a website. Creating a new one will replace the existing website.');
    }
    await navigateWithLoader(router, '/builder');
  };

  const handleEditWebsite = (websiteId) => {
    navigateWithLoader(router, `/builder/${websiteId}`);
  };

  const handleDeleteWebsite = async (websiteId) => {
    if (isOperationInProgress) return;
    setIsOperationInProgress(true);
    setDeletingId(websiteId);
    try {
      await deleteWebsite(websiteId);
      setWebsites(websites.filter(w => w._id !== websiteId));
      showSuccess('Website deleted successfully!');
    } catch (error) {
      console.error('Failed to delete website:', error);
      showError('Failed to delete website. Please try again.');
    } finally {
      setDeletingId(null);
      setIsOperationInProgress(false);
    }
  };

  const handlePublishWebsite = async (websiteId) => {
    if (isOperationInProgress) return;
    setIsOperationInProgress(true);
    setPublishingId(websiteId);
    try {
      const result = await publishWebsite(websiteId);
      setWebsites(websites.map(w =>
        w._id === websiteId ? { ...w, isPublished: true, publishedUrl: result.publishedUrl } : w
      ));
      showSuccess('Website published successfully!');
    } catch (error) {
      console.error('Failed to publish website:', error);
      if (error.message && error.message.includes('subscribe')) {
        handleShowSubscriptionModal();
      } else {
        showError('Failed to publish website. Please try again.');
      }
    } finally {
      setPublishingId(null);
      setIsOperationInProgress(false);
    }
  };

  const handleUnpublishWebsite = async (websiteId) => {
    if (isOperationInProgress) return;
    setIsOperationInProgress(true);
    setUnpublishingId(websiteId);
    try {
      await unpublishWebsite(websiteId);
      setWebsites(websites.map(w =>
        w._id === websiteId ? { ...w, isPublished: false, publishedUrl: null } : w
      ));
      showSuccess('Website unpublished successfully!');
    } catch (error) {
      console.error('Failed to unpublish website:', error);
      showError('Failed to unpublish website. Please try again.');
    } finally {
      setUnpublishingId(null);
      setIsOperationInProgress(false);
    }
  };

  const handleAddDomain = (website) => {
    setSelectedWebsite(website);
    setCustomDomain(website.data?.customDomain || '');
    setCustomDomainStatus({ checking: false, available: null, message: '' });
    setShowDomainModal(true);
  };

  const checkCustomDomainAvailability = useCallback(async (domain) => {
    if (!domain || domain.length < 3) {
      setCustomDomainStatus({ checking: false, available: null, message: '' });
      return;
    }
    setCustomDomainStatus({ checking: true, available: null, message: 'Checking availability...' });
    try {
      const result = await checkCustomDomain(domain);
      setCustomDomainStatus({ checking: false, available: result.available, message: result.message });
    } catch (error) {
      console.error('Custom domain check error:', error);
      setCustomDomainStatus({
        checking: false,
        available: false,
        message: error.message || 'Error checking domain availability'
      });
    }
  }, [checkCustomDomain]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (customDomain && showDomainModal) {
        checkCustomDomainAvailability(customDomain);
      }
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [customDomain, showDomainModal, checkCustomDomainAvailability]);

  const handleSaveDomain = async () => {
    if (!customDomain.trim()) {
      showError('Please enter a valid domain name');
      return;
    }
    const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/;
    if (!domainRegex.test(customDomain)) {
      showError('Please enter a valid domain name (e.g., example.com)');
      return;
    }
    if (customDomainStatus.checking) {
      showError('Please wait while we check domain availability');
      return;
    }
    if (customDomainStatus.available === false) {
      showError(customDomainStatus.message);
      return;
    }
    if (customDomainStatus.available === null) {
      try {
        await checkCustomDomainAvailability(customDomain);
        await new Promise(resolve => setTimeout(resolve, 100));
        if (customDomainStatus.available === false) {
          showError(customDomainStatus.message);
          return;
        }
      } catch {
        showError('Failed to verify domain availability');
        return;
      }
    }

    setAddingDomain(true);
    try {
      const currentWebsite = await getWebsite(selectedWebsite._id);
      const updatedData = { ...currentWebsite.data, customDomain: customDomain.trim() };
      const result = await updateWebsite(selectedWebsite._id, {
        name: selectedWebsite.name,
        data: updatedData
      });
      const updatedWebsite = {
        ...(result.website || {}),
        _id: (result.website && result.website._id) || selectedWebsite._id
      };
      setWebsites(websites.map(w => w._id === selectedWebsite._id ? updatedWebsite : w));
      setShowDomainModal(false);
      setSelectedWebsite(null);
      setCustomDomain('');
      showSuccess('Custom domain added successfully!');
      router.refresh?.();
    } catch (error) {
      console.error('Failed to add custom domain:', error);
      showError('Failed to add custom domain. Please try again.');
    } finally {
      setAddingDomain(false);
    }
  };

  const handleRemoveDomain = async (websiteId) => {
    try {
      const currentWebsite = await getWebsite(websiteId);
      const updatedData = { ...currentWebsite.data, customDomain: null };
      const result = await updateWebsite(websiteId, { name: currentWebsite.name, data: updatedData });
      const updatedWebsite = {
        ...(result.website || {}),
        _id: (result.website && result.website._id) || websiteId
      };
      try {
        const domains = await getDomains();
        const existingDomain = domains.find(d => d.websiteId === websiteId);
        if (existingDomain) {
          await updateDomain(existingDomain._id, { customDomain: null });
        }
      } catch (domainError) {
        console.error('Failed to remove custom domain from domains collection:', domainError);
      }
      setWebsites(websites.map(w => w._id === websiteId ? updatedWebsite : w));
      setDnsStatus(prev => {
        const newStatus = { ...prev };
        delete newStatus[websiteId];
        return newStatus;
      });
      showSuccess('Custom domain removed successfully!');
      router.refresh?.();
    } catch (error) {
      console.error('Failed to remove custom domain:', error);
      showError('Failed to remove custom domain. Please try again.');
    }
  };

  const handleCheckDNS = useCallback(async (websiteId, domain) => {
    setCheckingDNS(prev => ({ ...prev, [websiteId]: true }));
    try {
      const result = await checkDomainDNS(domain);
      setDnsStatus(prev => ({ ...prev, [websiteId]: result.dnsStatus }));
    } catch (error) {
      console.error('Failed to check DNS:', error);
      setDnsStatus(prev => ({
        ...prev,
        [websiteId]: { configured: false, message: 'Failed to check DNS configuration' }
      }));
    } finally {
      setCheckingDNS(prev => ({ ...prev, [websiteId]: false }));
    }
  }, [checkDomainDNS]);

  const handleRequestSSL = useCallback(async (websiteId, domain) => {
    setRequestingSSL(prev => ({ ...prev, [websiteId]: true }));
    try {
      await requestSSL(websiteId, domain);
      setSslStatus(prev => ({ ...prev, [websiteId]: { hasRequest: true, status: 'pending' } }));
      showSuccess('SSL certificate request submitted! We will process it within 24 hours.');
    } catch (error) {
      console.error('Failed to request SSL:', error);
      showError('Failed to request SSL certificate. Please try again.');
    } finally {
      setRequestingSSL(prev => ({ ...prev, [websiteId]: false }));
    }
  }, [requestSSL, showSuccess, showError]);

  const checkSSLStatus = useCallback(async (domain) => {
    try {
      return await getSSLStatus(domain);
    } catch (error) {
      console.error('Failed to check SSL status:', error);
      return { hasRequest: false, status: null };
    }
  }, [getSSLStatus]);

  useEffect(() => {
    websites.forEach(website => {
      const domain = website.data?.customDomain;
      if (!domain) return;
      const key = `${website._id}:${domain}`;
      if (!checkedDnsRef.current.has(key)) {
        checkedDnsRef.current.add(key);
        handleCheckDNS(website._id, domain);
      }
      if (!checkedSslRef.current.has(key)) {
        checkedSslRef.current.add(key);
        checkSSLStatus(domain).then((sslResult) => {
          setSslStatus(prev => ({ ...prev, [website._id]: sslResult }));
        });
      }
    });
  }, [websites, handleCheckDNS, checkSSLStatus]);

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '-';
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  if (loading || !initialLoadComplete) {
    return <LoadingIndicator text="Loading your dashboard..." />;
  }

  return (
    <>
      <NotificationContainer notifications={notifications} onRemove={removeNotification} />

      <JellyShell theme={theme}>
        {/* Floating Pill Navbar */}
        <header className="pt-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <nav className="jc-nav-pill rounded-full px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
              <Image
                src="/logo.PNG"
                alt="AboutWebsite Logo"
                width={128}
                height={44}
                className="w-24 sm:w-32 h-10 sm:h-11 object-contain"
                unoptimized={true}
              />

              <div className="flex items-center gap-2 sm:gap-3">
                <JellyPaletteButton theme={theme} onSwap={nextTheme} />
                <button
                  type="button"
                  onClick={() => navigateWithLoader(router, '/profile')}
                  className="jc-btn-soft px-4 py-2 text-xs sm:text-sm gap-1.5"
                >
                  <User className="w-4 h-4" />
                  <span>Profile</span>
                </button>
              </div>
            </nav>
          </div>
        </header>

        <main className="max-w-7xl mx-auto py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
          {showExpiryWarning && (
            <ExpiryWarning
              daysUntilExpiry={daysUntilExpiry}
              onDismiss={handleDismissWarning}
              onRenew={handleShowRenewModal}
            />
          )}

          {/* Welcome Pill Card */}
          <div className="jc-soft-pill-card p-6 sm:p-8 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-start sm:items-center gap-4">
                <div
                  className="jc-orb-gloss lp-shape-blob w-18 h-16 flex-shrink-0 text-white"
                  style={{ background: 'var(--jc-jelly-grad)' }}
                >
                  <User className="w-7 h-7 relative z-10" />
                </div>
                <div>
                  <h1 className="jc-display jc-ink text-2xl sm:text-4xl font-bold">
                    Welcome back, {user?.fullName || 'Creator'}
                  </h1>
                  <p className="jc-muted text-sm sm:text-base font-medium mt-1">
                    Edit, customize, and publish your single-page website anytime.
                  </p>
                </div>
              </div>

              <div className="flex-shrink-0">
                <SubscriptionStatus
                  subscription={subscription}
                  showExpiryWarning={showExpiryWarning}
                  daysUntilExpiry={daysUntilExpiry}
                  onRenew={handleShowRenewModal}
                  handleShowSubscriptionModal={handleShowSubscriptionModal}
                  user={user}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-5 px-1">
            <span className="jc-subpill jc-ink inline-flex items-center px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
              Your Site
            </span>
            <h2 className="jc-display jc-ink text-xl sm:text-2xl font-bold">
              Your Single Page Website
            </h2>
          </div>

          {websites.length === 0 ? (
            <div className="jc-soft-pill-card text-center py-14 px-6">
              <div
                className="jc-orb-gloss lp-shape-blob w-22 h-20 mx-auto mb-5 text-white"
                style={{ background: 'var(--jc-jelly-grad)' }}
              >
                <Globe className="w-10 h-10 relative z-10" />
              </div>
              <h3 className="jc-display jc-ink text-3xl font-bold mb-2">No websites yet</h3>
              <p className="jc-muted text-sm sm:text-base font-medium mb-7 max-w-md mx-auto">
                Let&apos;s build something clean, fast, and unforgettable together!
              </p>
              <button
                type="button"
                onClick={handleCreateWebsite}
                className="jc-btn-primary px-8 py-4 text-base"
              >
                <Plus className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Create Your Website</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {websites.map((website, index) => (
                <div key={website._id || `website-${index}`} className="jc-soft-pill-card p-5 sm:p-8 space-y-6">
                  {/* Website Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-white/60">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="jc-orb-gloss lp-shape-squircle w-14 h-14 flex-shrink-0 text-white"
                        style={{ background: 'var(--jc-jelly-grad)' }}
                      >
                        <Globe className="w-6 h-6 relative z-10" />
                      </div>
                      <div>
                        <h3 className="jc-display jc-ink text-2xl sm:text-3xl font-bold leading-tight">
                          {website.data?.businessName?.trim() || website.name}
                        </h3>
                        <p className="jc-muted text-xs sm:text-sm font-semibold">Single-Page Website</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {website.isPublished ? (
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-900 border-2 border-emerald-500/40 text-xs sm:text-sm font-bold">
                          <span className="w-2.5 h-2.5 bg-emerald-600 rounded-full animate-pulse" />
                          Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-900 border-2 border-amber-500/40 text-xs sm:text-sm font-bold">
                          <span className="w-2.5 h-2.5 bg-amber-600 rounded-full" />
                          Not Live
                        </span>
                      )}

                      {website.isPublished ? (
                        <button
                          type="button"
                          onClick={() => handleUnpublishWebsite(website._id)}
                          disabled={unpublishingId === website._id}
                          className="jc-btn-soft px-4 py-2 text-xs sm:text-sm gap-1.5 disabled:opacity-50"
                        >
                          {unpublishingId === website._id ? (
                            <><Loader2 className="w-3.5 h-3.5 animate-spin" /><span>Unpublishing...</span></>
                          ) : (
                            <><PauseCircle className="w-3.5 h-3.5" /><span>Unpublish</span></>
                          )}
                        </button>
                      ) : subscription ? (
                        <button
                          type="button"
                          onClick={() => handlePublishWebsite(website._id)}
                          disabled={publishingId === website._id}
                          className="jc-btn-primary px-5 py-2 text-xs sm:text-sm disabled:opacity-50"
                        >
                          <span className="relative z-10 flex items-center gap-1.5">
                            {publishingId === website._id ? (
                              <><Loader2 className="w-3.5 h-3.5 animate-spin" /><span>Publishing...</span></>
                            ) : (
                              <><Rocket className="w-3.5 h-3.5" /><span>Publish</span></>
                            )}
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleShowSubscriptionModal}
                          className="jc-btn-primary px-5 py-2 text-xs sm:text-sm"
                        >
                          <span className="relative z-10 flex items-center gap-1.5">
                            <CreditCard className="w-3.5 h-3.5" />
                            <span>Subscribe to Publish</span>
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Domains & DNS */}
                  <div className="flex flex-col lg:flex-row gap-5">
                    <div className="flex-1 space-y-4">
                      <div className="jc-subpill rounded-[24px] p-4 flex flex-wrap items-center gap-2.5">
                        <span className="w-3 h-3 rounded-full bg-emerald-500 flex-shrink-0" />
                        <span className="jc-muted text-sm font-semibold">Subdomain:</span>
                        <a
                          href={getSubdomainUrl(website.data?.subdomain || 'input')}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="jc-ink hover:opacity-70 font-bold text-sm sm:text-base break-all inline-flex items-center gap-1 underline decoration-2 underline-offset-2"
                        >
                          <span>{website.data?.subdomain || 'input'}.{APP_DOMAIN}</span>
                          <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                        </a>
                      </div>

                      <div className="jc-subpill rounded-[24px] p-4 space-y-3">
                        {website.data?.customDomain ? (
                          <>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="w-3 h-3 rounded-full bg-sky-500 flex-shrink-0" />
                              <span className="jc-muted text-sm font-semibold">Your Own Domain:</span>
                              <a
                                href={`https://${website.data.customDomain}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="jc-ink hover:opacity-70 font-bold text-sm sm:text-base break-all inline-flex items-center gap-1 underline decoration-2 underline-offset-2"
                              >
                                <span>{website.data.customDomain}</span>
                                <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                              </a>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {sslStatus[website._id]?.status === 'applied' ? (
                                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-900 border border-emerald-500/40">
                                  <Lock className="w-3.5 h-3.5" />
                                  <span>SSL Applied</span>
                                </span>
                              ) : sslStatus[website._id]?.hasRequest ? (
                                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-900 border border-amber-500/40">
                                  <span className="w-2 h-2 bg-amber-600 rounded-full animate-pulse" />
                                  <span>SSL Requested</span>
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleRequestSSL(website._id, website.data.customDomain)}
                                  disabled={requestingSSL[website._id] || sslStatus[website._id]?.hasRequest}
                                  className="jc-btn-soft px-3.5 py-1.5 text-xs sm:text-sm gap-1.5 disabled:opacity-50"
                                >
                                  <ShieldCheck className="w-3.5 h-3.5" />
                                  <span>{requestingSSL[website._id] ? 'Requesting...' : 'Request SSL'}</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleRemoveDomain(website._id)}
                                className="jc-btn-soft px-3.5 py-1.5 text-xs sm:text-sm text-rose-700"
                              >
                                Remove Your Own Domain
                              </button>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                              <span className="w-3 h-3 rounded-full bg-black/25 flex-shrink-0" />
                              <span className="jc-muted text-sm font-semibold">Your Own Domain:</span>
                              <span className="jc-muted opacity-75 text-sm font-medium">Not configured</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleAddDomain(website)}
                              className="jc-btn-soft px-4 py-1.5 text-xs sm:text-sm gap-1.5"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add Your Domain</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {website.data?.customDomain && (
                      <div className="lg:w-[440px]">
                        <div
                          className={`jc-subpill rounded-[24px] p-4 h-full border-2 ${
                            dnsStatus[website._id]?.configured
                              ? 'border-emerald-500/50 bg-emerald-50/70'
                              : dnsStatus[website._id]?.configured === false
                              ? 'border-rose-500/50 bg-rose-50/70'
                              : 'border-amber-500/50 bg-amber-50/70'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`text-xs sm:text-sm font-bold flex items-center gap-2 ${
                                dnsStatus[website._id]?.configured
                                  ? 'text-emerald-800'
                                  : dnsStatus[website._id]?.configured === false
                                  ? 'text-rose-800'
                                  : 'text-amber-800'
                              }`}
                            >
                              {dnsStatus[website._id]?.configured ? (
                                <><CheckCircle2 className="w-4 h-4 flex-shrink-0" /><span>Custom Domain configured correctly</span></>
                              ) : dnsStatus[website._id]?.configured === false ? (
                                <><AlertCircle className="w-4 h-4 flex-shrink-0" /><span>Custom Domain not configured</span></>
                              ) : (
                                <span>DNS Status Unknown</span>
                              )}
                            </span>

                            {checkingDNS[website._id] ? (
                              <Loader2 className="w-4 h-4 jc-ink animate-spin flex-shrink-0" />
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleCheckDNS(website._id, website.data.customDomain)}
                                className="jc-btn-soft px-3 py-1.5 text-xs gap-1 flex-shrink-0"
                              >
                                <RefreshCw className="w-3 h-3" />
                                <span>Check DNS</span>
                              </button>
                            )}
                          </div>

                          {dnsStatus[website._id] && !dnsStatus[website._id]?.configured && (
                            <div className="mt-3 rounded-2xl p-3 bg-white/80 text-xs space-y-1 font-mono jc-ink">
                              <div className="font-sans font-bold mb-1">DNS Setup Instructions:</div>
                              <div className="font-bold">1. Add A Record</div>
                              <div>Type: A</div>
                              <div>Name: @</div>
                              <div className="font-bold">Value: 76.76.21.21</div>
                              <div className="font-sans jc-muted text-[11px] pt-1">
                                DNS propagation may take up to 24 hours.
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {!subscription && (
                    <div className="jc-subpill rounded-[24px] p-4 border-2 border-amber-400/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-center gap-2.5 jc-ink">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span className="text-sm font-bold">Publishing requires an active subscription</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleShowSubscriptionModal}
                        className="jc-btn-primary px-5 py-2 text-xs sm:text-sm"
                      >
                        <span className="relative z-10">Subscribe Now</span>
                      </button>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => handleEditWebsite(website._id)}
                      className="jc-btn-primary flex-1 min-w-[150px] py-3.5 px-6 text-sm sm:text-base"
                    >
                      <Edit className="w-4 h-4 relative z-10" />
                      <span className="relative z-10">Edit Website</span>
                    </button>

                    {website.isPublished && (
                      <a
                        href={website.publishedUrl || `/published/${website._id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="jc-btn-soft flex-1 min-w-[150px] py-3.5 px-6 text-sm sm:text-base"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Live</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDeleteWebsite(website._id)}
                      disabled={deletingId === website._id}
                      aria-label="Delete website"
                      className="jc-btn-soft w-12 h-12 p-0 text-rose-700 disabled:opacity-50"
                    >
                      {deletingId === website._id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <div className="jc-muted text-xs font-semibold pt-3 border-t border-white/50">
                    Created: {formatDate(website.createdAt)} &nbsp;·&nbsp; Updated: {formatDate(website.updatedAt)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* Custom Domain Modal */}
        {showDomainModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="jc-modal w-full max-w-md p-6 sm:p-7 relative">
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => {
                  setShowDomainModal(false);
                  setSelectedWebsite(null);
                  setCustomDomain('');
                }}
                className="jc-btn-soft w-9 h-9 p-0 absolute top-4 right-4"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3.5 mb-5 pr-10">
                <div
                  className="jc-orb-gloss lp-shape-drop w-13 h-13 flex-shrink-0 text-white"
                  style={{ background: 'radial-gradient(circle at 30% 25%, #EFF9FF, #38BDF8 55%, #075985)' }}
                >
                  <Globe className="w-6 h-6 relative z-10" />
                </div>
                <div>
                  <h3 className="jc-display jc-ink text-2xl font-bold">Add Custom Domain</h3>
                  <p className="jc-muted text-xs font-medium">Point your domain to our servers</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="jc-ink block text-sm font-bold mb-2">Domain Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={customDomain}
                      onChange={(e) => setCustomDomain(e.target.value)}
                      placeholder="example.com"
                      className={`jc-input pl-4 pr-10 py-3 text-sm font-semibold ${
                        customDomainStatus.available === false ? 'jc-input-error' : ''
                      }`}
                    />
                    {customDomainStatus.checking && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <Loader2 className="w-4 h-4 jc-ink animate-spin" />
                      </div>
                    )}
                    {!customDomainStatus.checking && customDomainStatus.available === true && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      </div>
                    )}
                    {!customDomainStatus.checking && customDomainStatus.available === false && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <AlertCircle className="w-4 h-4 text-rose-600" />
                      </div>
                    )}
                  </div>
                  {customDomainStatus.message && (
                    <p
                      className={`mt-1.5 text-xs font-bold ${
                        customDomainStatus.available === true
                          ? 'text-emerald-800'
                          : customDomainStatus.available === false
                          ? 'text-rose-800'
                          : 'jc-muted'
                      }`}
                    >
                      {customDomainStatus.message}
                    </p>
                  )}
                </div>

                <div className="jc-subpill rounded-2xl p-4 space-y-2 text-xs">
                  <h4 className="jc-display jc-ink font-bold text-sm">DNS Setup Instructions</h4>
                  <p className="jc-muted font-medium"><strong>Step 1:</strong> Open DNS Settings at your domain provider.</p>
                  <p className="jc-muted font-medium"><strong>Step 2:</strong> Add an A record pointing to Vercel:</p>
                  <div className="rounded-xl p-3 bg-white/80 font-mono space-y-0.5 text-emerald-800">
                    <div className="font-bold">Type: A</div>
                    <div>Name: @</div>
                    <div>Value: 76.76.21.21</div>
                    <div>TTL: 3600 (or default)</div>
                  </div>
                  <p className="jc-muted text-[11px] font-medium">
                    DNS propagation may take up to 24 hours. Use &quot;Check DNS&quot; anytime.
                  </p>
                </div>

                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setShowDomainModal(false);
                      setSelectedWebsite(null);
                      setCustomDomain('');
                    }}
                    className="jc-btn-soft flex-1 py-3 text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveDomain}
                    disabled={addingDomain || !customDomain.trim() || customDomainStatus.checking || customDomainStatus.available === false}
                    className="jc-btn-primary flex-1 py-3 text-sm disabled:opacity-50"
                  >
                    <span className="relative z-10">
                      {addingDomain ? 'Adding...' : customDomainStatus.checking ? 'Checking...' : 'Add Domain'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <SubscriptionModal
          isOpen={showSubscriptionModal}
          onClose={() => setShowSubscriptionModal(false)}
          onCreateSubscription={handleCreateSubscription}
          subscriptionPlans={subscriptionPlans}
          isLoading={creatingSubscription}
          user={user}
        />
        <RenewModal
          isOpen={showRenewModal}
          onClose={() => setShowRenewModal(false)}
          onRenewSubscription={handleRenewSubscription}
          subscription={subscription}
          subscriptionPlans={subscriptionPlans}
          isLoading={creatingSubscription}
          user={user}
        />
      </JellyShell>
    </>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
