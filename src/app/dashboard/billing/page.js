'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import useJellyTheme from '@/hooks/useJellyTheme';
import JellyShell, { JellyPaletteButton } from '@/components/ui/JellyShell';
import {
  CreditCard,
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  Filter,
  Search,
  ArrowLeft,
  RefreshCw,
} from 'lucide-react';
import LoadingIndicator from '@/components/ui/LoadingIndicator';

function BillingHistoryContent() {
  const { user } = useAuth();
  const { theme, nextTheme } = useJellyTheme();
  const [billingHistory, setBillingHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const loadBillingHistory = useCallback(async () => {
    try {
      setLoading(true);
      const userId = user?._id || user?.id || user?.userId;
      if (!userId) {
        setBillingHistory([]);
        return;
      }

      const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');
      const response = await fetch(`${API_BASE_URL}/razorpay/payments?userId=${userId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setBillingHistory(data.payments || []);
      } else {
        setBillingHistory([]);
      }
    } catch (error) {
      console.error('❌ Error loading billing history:', error);
      setBillingHistory([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadBillingHistory();
  }, [loadBillingHistory]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-emerald-700" />;
      case 'pending': return <Clock className="w-4 h-4 text-amber-700" />;
      case 'failed': return <AlertCircle className="w-4 h-4 text-rose-700" />;
      default: return <Clock className="w-4 h-4 jc-muted" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-emerald-500/20 text-emerald-900 border-emerald-500/40';
      case 'pending': return 'bg-amber-500/20 text-amber-900 border-amber-500/40';
      case 'failed': return 'bg-rose-500/20 text-rose-900 border-rose-500/40';
      default: return 'bg-white/60 jc-muted border-white/80';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'pending': return 'Pending';
      case 'failed': return 'Failed';
      default: return 'Unknown';
    }
  };

  const formatAmount = (amount, currency) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency || 'INR',
      minimumFractionDigits: 2
    }).format(amount / 100);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredBillingHistory = billingHistory.filter(bill => {
    const matchesFilter = filter === 'all' || bill.status === filter;
    const description = bill.description || '';
    const paymentId = bill.paymentId || bill.razorpayPaymentId || '';
    const orderId = bill.orderId || bill.razorpayOrderId || '';
    const matchesSearch =
      description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paymentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      orderId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const downloadInvoice = async (bill) => {
    try {
      const { downloadInvoice: downloadInvoiceService } = await import('@/services/billingService');
      await downloadInvoiceService(bill);
    } catch (error) {
      console.error('❌ Error downloading invoice:', error);
      const invoiceData = `
INVOICE

Payment Details:
Payment ID: ${bill.paymentId || bill.razorpayPaymentId || 'N/A'}
Order ID: ${bill.orderId || bill.razorpayOrderId || 'N/A'}
Amount: ${formatAmount(bill.amount, bill.currency)}
Description: ${bill.description || 'Website Publishing Subscription'}
Status: ${getStatusText(bill.status)}

Transaction Details:
Created: ${formatDate(bill.createdAt)}
${bill.completedAt && bill.status === 'completed' ? `Completed: ${formatDate(bill.completedAt)}` : ''}

Plan Details:
${bill.notes?.plan ? `Plan: ${bill.notes.plan}` : ''}
${bill.notes?.days ? `Duration: ${bill.notes.days} days` : ''}

Thank you for your business!
      `.trim();

      const blob = new Blob([invoiceData], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice_${bill.paymentId || bill.razorpayPaymentId || bill.orderId || 'unknown'}.txt`;
      a.click();
      window.URL.revokeObjectURL(url);
    }
  };

  if (loading) {
    return <LoadingIndicator text="Loading billing history..." />;
  }

  return (
    <JellyShell theme={theme}>
      <header className="pt-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <nav className="jc-nav-pill rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="jc-btn-soft px-3.5 py-2 text-xs sm:text-sm gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </button>

            <h1 className="jc-display jc-ink text-lg sm:text-2xl font-bold truncate">
              Billing History
            </h1>

            <div className="flex items-center gap-2">
              <JellyPaletteButton theme={theme} onSwap={nextTheme} />
              <button
                type="button"
                onClick={loadBillingHistory}
                disabled={loading}
                className="jc-btn-soft w-10 h-10 sm:w-auto sm:px-4 p-0 text-xs sm:text-sm gap-1.5 disabled:opacity-50"
                aria-label="Refresh billing history"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="jc-soft-pill-card p-6 flex items-center gap-4">
            <div
              className="jc-orb-gloss lp-shape-blob w-14 h-13 flex-shrink-0 text-white"
              style={{ background: 'radial-gradient(circle at 30% 25%, #EDFFF8, #34D399 55%, #047857)' }}
            >
              <CheckCircle2 className="w-6 h-6 relative z-10" />
            </div>
            <div>
              <p className="jc-muted text-xs font-bold uppercase tracking-wider">Total Paid</p>
              <p className="jc-display jc-ink text-2xl sm:text-3xl font-bold mt-0.5">
                ₹{billingHistory
                  .filter(bill => bill.status === 'completed')
                  .reduce((sum, bill) => sum + (bill.amount / 100), 0)
                  .toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="jc-soft-pill-card p-6 flex items-center gap-4">
            <div
              className="jc-orb-gloss lp-shape-squircle w-14 h-14 flex-shrink-0 text-white"
              style={{ background: 'radial-gradient(circle at 30% 25%, #EFF9FF, #38BDF8 55%, #075985)', animationDelay: '0.6s' }}
            >
              <Calendar className="w-6 h-6 relative z-10" />
            </div>
            <div>
              <p className="jc-muted text-xs font-bold uppercase tracking-wider">Transactions</p>
              <p className="jc-display jc-ink text-2xl sm:text-3xl font-bold mt-0.5">{billingHistory.length}</p>
            </div>
          </div>

          <div className="jc-soft-pill-card p-6 flex items-center gap-4">
            <div
              className="jc-orb-gloss lp-shape-drop w-13 h-14 flex-shrink-0 text-white"
              style={{ background: 'radial-gradient(circle at 30% 25%, #FFFDF2, #FFD644 55%, #B45309)', animationDelay: '1.2s' }}
            >
              <Clock className="w-6 h-6 relative z-10" />
            </div>
            <div>
              <p className="jc-muted text-xs font-bold uppercase tracking-wider">Pending</p>
              <p className="jc-display jc-ink text-2xl sm:text-3xl font-bold mt-0.5">
                {billingHistory.filter(bill => bill.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>

        <div className="jc-soft-pill-card overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-white/60">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 jc-muted opacity-70 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search description, payment ID, or order ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="jc-input pl-10 pr-4 py-3 text-sm font-medium"
                />
              </div>

              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 jc-muted flex-shrink-0" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="jc-input px-4 py-3 text-sm font-semibold sm:w-auto"
                >
                  <option value="all">All Transactions</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>
          </div>

          {billingHistory.length === 0 && !loading ? (
            <div className="p-12 text-center">
              <div
                className="jc-orb-gloss lp-shape-blob w-20 h-18 mx-auto mb-4 text-white"
                style={{ background: 'var(--jc-jelly-grad)' }}
              >
                <CreditCard className="w-8 h-8 relative z-10" />
              </div>
              <h3 className="jc-display jc-ink text-2xl font-bold mb-2">No Payment History</h3>
              <p className="jc-muted text-sm font-medium mb-6 max-w-md mx-auto">
                Your billing history will appear here after subscribing to a publishing plan.
              </p>
              <button
                type="button"
                onClick={() => window.history.back()}
                className="jc-btn-primary px-6 py-3 text-sm"
              >
                <ArrowLeft className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Back to Dashboard</span>
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="border-b border-white/60">
                  <tr>
                    <th className="px-6 py-3.5 text-left text-xs font-extrabold jc-ink uppercase tracking-wider">Transaction</th>
                    <th className="px-6 py-3.5 text-left text-xs font-extrabold jc-ink uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3.5 text-left text-xs font-extrabold jc-ink uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3.5 text-left text-xs font-extrabold jc-ink uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3.5 text-left text-xs font-extrabold jc-ink uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/40">
                  {filteredBillingHistory.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center">
                        <CreditCard className="w-10 h-10 jc-muted mx-auto mb-3 opacity-60" />
                        <p className="jc-display jc-ink text-lg font-bold">No transactions found</p>
                        <p className="jc-muted text-sm mt-1">Try adjusting your search or filter</p>
                      </td>
                    </tr>
                  ) : (
                    filteredBillingHistory.map((bill) => (
                      <tr key={bill.id || bill._id} className="hover:bg-white/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="jc-ink text-sm font-bold">
                            {bill.description || `Website Publishing - ${bill.notes?.plan || 'Subscription'}`}
                          </div>
                          <div className="jc-muted text-xs space-y-0.5 mt-1 font-mono">
                            <div>Payment: {bill.paymentId || bill.razorpayPaymentId || 'N/A'}</div>
                            <div>Order: {bill.orderId || bill.razorpayOrderId || 'N/A'}</div>
                            {bill.notes?.plan && <div className="font-sans font-semibold">Plan: {bill.notes.plan}</div>}
                            {bill.notes?.days && <div className="font-sans font-semibold">Duration: {bill.notes.days} days</div>}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="jc-display jc-ink text-base font-bold">
                            {formatAmount(bill.amount, bill.currency)}
                          </div>
                          <div className="jc-muted text-xs font-semibold">{bill.currency}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full border ${getStatusColor(bill.status)}`}>
                            {getStatusIcon(bill.status)}
                            <span>{getStatusText(bill.status)}</span>
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="jc-ink text-sm font-semibold">{formatDate(bill.createdAt)}</div>
                          {bill.completedAt && bill.status === 'completed' && (
                            <div className="jc-muted text-xs mt-0.5">Completed: {formatDate(bill.completedAt)}</div>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            type="button"
                            onClick={() => downloadInvoice(bill)}
                            className="jc-btn-soft px-3.5 py-2 text-xs gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Invoice</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </JellyShell>
  );
}

export default function BillingHistoryPage() {
  return (
    <ProtectedRoute>
      <BillingHistoryContent />
    </ProtectedRoute>
  );
}
