'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigation } from '@/contexts/NavigationContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import useSubscription from '../dashboard/subscriptions/useSubscription';
import SubscriptionModal from '../dashboard/subscriptions/SubscriptionModal';
import RenewModal from '../dashboard/subscriptions/RenewModal';
import useJellyTheme from '@/hooks/useJellyTheme';
import JellyShell, { JellyPaletteButton } from '@/components/ui/JellyShell';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  CreditCard,
  User,
  Mail,
  Phone,
  Lock,
  LogOut,
  Pencil,
  Crown,
  Calendar,
  CheckCircle2,
  AlertCircle,
  X,
  RefreshCw,
} from 'lucide-react';

function ProfileContent() {
  const { user, logout, updateProfile, token, getProfile } = useAuth();
  const { navigateWithLoader } = useNavigation();
  const { theme, nextTheme } = useJellyTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showProfilePasswordModal, setShowProfilePasswordModal] = useState(false);
  const [profilePassword, setProfilePassword] = useState('');
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [showPasswords, setShowPasswords] = useState({ current: false, new: false, confirm: false });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [formData, setFormData] = useState({ phone: '', fullName: '', email: '' });
  const router = useRouter();

  const {
    subscription,
    subscriptionPlans,
    showSubscriptionModal,
    showRenewModal,
    daysUntilExpiry,
    creatingSubscription,
    setShowSubscriptionModal,
    setShowRenewModal,
    handleCreateSubscription,
    handleRenewSubscription,
    handleShowRenewModal,
    handleShowSubscriptionModal,
    loadSubscription
  } = useSubscription();

  useEffect(() => {
    if (user) {
      setFormData({ phone: user.phone || '', fullName: user.fullName || '', email: user.email || '' });
    }
    loadSubscription();
  }, [user, loadSubscription]);

  const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');

  const handleConfirmProfileSave = async () => {
    if (!profilePassword) {
      setError('Please enter your password to confirm changes');
      return;
    }
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ password: profilePassword }),
      });
      if (!response.ok) throw new Error('Incorrect password. Please try again.');
      await updateProfile(formData);
      await getProfile();
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      setShowProfilePasswordModal(false);
      setProfilePassword('');
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async () => {
    setPasswordLoading(true);
    setPasswordError('');
    setPasswordSuccess('');
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      setPasswordError('All fields are required');
      setPasswordLoading(false);
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('New passwords do not match');
      setPasswordLoading(false);
      return;
    }
    if (passwordData.newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters long');
      setPasswordLoading(false);
      return;
    }
    try {
      const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ currentPassword: passwordData.currentPassword, newPassword: passwordData.newPassword }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to reset password');
      setPasswordSuccess('Password updated successfully!');
      setTimeout(() => {
        setShowPasswordModal(false);
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setPasswordSuccess('');
      }, 2000);
    } catch (err) {
      setPasswordError(err.message || 'Failed to reset password');
    } finally {
      setPasswordLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '-';
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const getSubscriptionStatus = () => {
    if (!subscription) return { status: 'No Subscription', color: 'bg-white/60 jc-muted border-white/80' };
    if (subscription.status === 'active') {
      if (new Date() > new Date(subscription.expiresAt)) {
        return { status: 'Expired', color: 'bg-rose-500/20 text-rose-900 border-rose-500/40' };
      }
      return { status: 'Active', color: 'bg-emerald-500/20 text-emerald-900 border-emerald-500/40' };
    }
    return { status: subscription.status || 'Inactive', color: 'bg-amber-500/20 text-amber-900 border-amber-500/40' };
  };

  return (
    <JellyShell theme={theme}>
      <header className="pt-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <nav className="jc-nav-pill rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigateWithLoader(router, '/dashboard')}
              className="jc-btn-soft px-3.5 py-2 text-xs sm:text-sm gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>

            <h1 className="jc-display jc-ink text-lg sm:text-2xl font-bold truncate">My Profile</h1>

            <JellyPaletteButton theme={theme} onSwap={nextTheme} />
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto py-8 sm:py-10 px-4 sm:px-6">
        {success && (
          <div className="mb-6 jc-subpill rounded-2xl p-4 border-2 border-emerald-500/40 bg-emerald-50/80 flex items-center gap-3 text-emerald-900">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-700" />
            <p className="text-sm font-bold">{success}</p>
          </div>
        )}

        {error && (
          <div className="mb-6 jc-subpill rounded-2xl p-4 border-2 border-rose-500/40 bg-rose-50/80 flex items-center gap-3 text-rose-900">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-700" />
            <p className="text-sm font-bold">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {/* Profile Card */}
          <div className="lg:col-span-2 jc-soft-pill-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/60">
              <div className="flex items-center gap-4">
                <div
                  className="jc-orb-gloss lp-shape-blob w-20 h-18 flex-shrink-0 text-white"
                  style={{ background: 'var(--jc-jelly-grad)' }}
                >
                  <User className="w-8 h-8 relative z-10" />
                </div>
                <div>
                  <h2 className="jc-display jc-ink text-2xl sm:text-3xl font-bold">
                    {user?.fullName || 'User Profile'}
                  </h2>
                  <p className="jc-muted text-sm font-medium">Manage your account information</p>
                </div>
              </div>
              {!isEditing && (
                <button
                  type="button"
                  onClick={() => { setIsEditing(true); setError(''); setSuccess(''); }}
                  className="jc-btn-soft px-4 py-2 text-xs sm:text-sm gap-1.5"
                >
                  <Pencil className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>

            <div className="space-y-5">
              {[
                { key: 'fullName', label: 'Full Name', icon: User, type: 'text', placeholder: 'Enter your full name' },
                { key: 'email', label: 'Email Address', icon: Mail, type: 'email', placeholder: 'Enter email address' },
                { key: 'phone', label: 'Phone Number', icon: Phone, type: 'tel', placeholder: 'Enter phone number' },
              ].map((field) => {
                const Icon = field.icon;
                return (
                  <div key={field.key}>
                    <label className="jc-ink flex items-center gap-2 text-sm font-bold mb-2">
                      <Icon className="w-4 h-4" />
                      <span>{field.label}</span>
                    </label>
                    {isEditing ? (
                      <input
                        type={field.type}
                        value={formData[field.key]}
                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                        className="jc-input px-4 py-3 text-sm sm:text-base font-medium"
                        placeholder={field.placeholder}
                      />
                    ) : (
                      <p className="jc-subpill jc-ink text-base font-semibold px-4 py-3 rounded-[22px] break-all">
                        {user?.[field.key] || 'Not set'}
                      </p>
                    )}
                  </div>
                );
              })}

              <div className="pt-4 border-t border-white/60 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordModal(true);
                    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                    setShowPasswords({ current: false, new: false, confirm: false });
                    setPasswordError('');
                    setPasswordSuccess('');
                  }}
                  className="jc-btn-soft px-5 py-2.5 text-sm gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Change Password</span>
                </button>
                <button
                  type="button"
                  onClick={() => { logout(); navigateWithLoader(router, '/auth'); }}
                  className="jc-btn-soft px-5 py-2.5 text-sm gap-2 text-rose-700"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>

              {isEditing && (
                <div className="pt-4 border-t border-white/60 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({ phone: user.phone || '', fullName: user.fullName || '', email: user.email || '' });
                      setError('');
                      setSuccess('');
                    }}
                    className="jc-btn-soft px-5 py-2.5 text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowProfilePasswordModal(true); setProfilePassword(''); setError(''); setSuccess(''); }}
                    disabled={loading}
                    className="jc-btn-primary px-6 py-2.5 text-sm disabled:opacity-60"
                  >
                    <span className="relative z-10">{loading ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Subscription Card */}
          <div className="lg:col-span-1 jc-soft-pill-card p-6 sm:p-7 h-fit">
            <div className="flex items-center gap-3.5 pb-5 mb-5 border-b border-white/60">
              <div
                className="jc-orb-gloss lp-shape-squircle w-14 h-14 flex-shrink-0 text-white"
                style={{ background: 'radial-gradient(circle at 30% 25%, #F8F3FF, #A78BFA 55%, #5B21B6)' }}
              >
                <Crown className="w-7 h-7 relative z-10" />
              </div>
              <div>
                <h3 className="jc-display jc-ink text-xl font-bold">Subscription</h3>
                <p className="jc-muted text-xs font-medium">Your publishing plan</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="jc-muted block text-xs font-extrabold uppercase tracking-wider mb-1.5">Status</label>
                <span className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold border ${getSubscriptionStatus().color}`}>
                  {getSubscriptionStatus().status}
                </span>
              </div>

              {subscription?.expiresAt && (
                <div>
                  <label className="jc-muted flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider mb-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Expires On</span>
                  </label>
                  <p className="jc-subpill jc-ink text-sm font-bold px-4 py-2.5 rounded-2xl">
                    {formatDate(subscription.expiresAt)}
                  </p>
                </div>
              )}

              {daysUntilExpiry !== null && daysUntilExpiry > 0 && (
                <div>
                  <label className="jc-muted block text-xs font-extrabold uppercase tracking-wider mb-1.5">Days Remaining</label>
                  <p className="jc-subpill jc-display jc-ink text-xl font-bold px-4 py-2.5 rounded-2xl">
                    {daysUntilExpiry} days
                  </p>
                </div>
              )}

              {(!subscription || subscription.status !== 'active') && (
                <button
                  type="button"
                  onClick={handleShowSubscriptionModal}
                  className="jc-btn-primary w-full py-3 text-sm"
                >
                  <CreditCard className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">Upgrade Plan</span>
                </button>
              )}

              {subscription && subscription.status === 'active' && daysUntilExpiry <= 7 && (
                <button
                  type="button"
                  onClick={handleShowRenewModal}
                  className="jc-btn-primary w-full py-3 text-sm"
                >
                  <RefreshCw className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">Renew Subscription</span>
                </button>
              )}

              <Link href="/dashboard/billing" className="jc-btn-soft w-full py-3 text-sm">
                <CreditCard className="w-4 h-4" />
                <span>View Billing History</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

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

      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="jc-modal w-full max-w-md p-6 sm:p-7 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setShowPasswordModal(false)}
              className="jc-btn-soft w-9 h-9 p-0 absolute top-4 right-4"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3.5 mb-5 pr-10">
              <div
                className="jc-orb-gloss lp-shape-squircle w-12 h-12 flex-shrink-0 text-white"
                style={{ background: 'var(--jc-jelly-grad)' }}
              >
                <Lock className="w-5 h-5 relative z-10" />
              </div>
              <h3 className="jc-display jc-ink text-2xl font-bold">Change Password</h3>
            </div>

            {passwordSuccess && (
              <div className="mb-4 p-3 rounded-2xl bg-emerald-500/20 border-2 border-emerald-500/40 text-emerald-950 text-sm font-semibold">
                {passwordSuccess}
              </div>
            )}
            {passwordError && (
              <div className="mb-4 p-3 rounded-2xl bg-rose-500/20 border-2 border-rose-500/40 text-rose-950 text-sm font-semibold">
                {passwordError}
              </div>
            )}

            <div className="space-y-4">
              {[
                { key: 'current', label: 'Current Password', placeholder: 'Enter current password', field: 'currentPassword' },
                { key: 'new', label: 'New Password', placeholder: 'Enter new password', field: 'newPassword' },
                { key: 'confirm', label: 'Confirm New Password', placeholder: 'Confirm new password', field: 'confirmPassword' },
              ].map((item) => (
                <div key={item.key}>
                  <label className="jc-ink block text-sm font-bold mb-1.5">{item.label}</label>
                  <div className="relative">
                    <input
                      type={showPasswords[item.key] ? 'text' : 'password'}
                      value={passwordData[item.field]}
                      onChange={(e) => setPasswordData({ ...passwordData, [item.field]: e.target.value })}
                      className="jc-input pl-4 pr-12 py-3 text-sm font-medium"
                      placeholder={item.placeholder}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswords(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                      aria-label={showPasswords[item.key] ? 'Hide password' : 'Show password'}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center jc-muted opacity-70 hover:opacity-100"
                    >
                      {showPasswords[item.key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setShowPasswordModal(false)} className="jc-btn-soft flex-1 py-3 text-sm">
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePasswordChange}
                disabled={passwordLoading}
                className="jc-btn-primary flex-1 py-3 text-sm disabled:opacity-60"
              >
                <span className="relative z-10">{passwordLoading ? 'Updating...' : 'Update Password'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {showProfilePasswordModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="jc-modal w-full max-w-md p-6 sm:p-7 relative">
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => { setShowProfilePasswordModal(false); setProfilePassword(''); setError(''); }}
              className="jc-btn-soft w-9 h-9 p-0 absolute top-4 right-4"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3.5 mb-4 pr-10">
              <div
                className="jc-orb-gloss lp-shape-blob w-12 h-11 flex-shrink-0 text-white"
                style={{ background: 'var(--jc-jelly-grad)' }}
              >
                <Lock className="w-5 h-5 relative z-10" />
              </div>
              <h3 className="jc-display jc-ink text-2xl font-bold">Confirm Changes</h3>
            </div>

            <p className="jc-muted text-sm font-medium mb-4">
              Please enter your password to confirm your profile updates.
            </p>

            <div>
              <label className="jc-ink block text-sm font-bold mb-1.5">Your Password</label>
              <input
                type="password"
                value={profilePassword}
                onChange={(e) => setProfilePassword(e.target.value)}
                className="jc-input px-4 py-3 text-sm font-medium"
                placeholder="Enter your password"
                onKeyPress={(e) => { if (e.key === 'Enter') handleConfirmProfileSave(); }}
              />
            </div>

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => { setShowProfilePasswordModal(false); setProfilePassword(''); setError(''); }}
                className="jc-btn-soft flex-1 py-3 text-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmProfileSave}
                disabled={loading}
                className="jc-btn-primary flex-1 py-3 text-sm disabled:opacity-60"
              >
                <span className="relative z-10">{loading ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </JellyShell>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}
