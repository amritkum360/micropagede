'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Info,
} from 'lucide-react';
import useJellyTheme from '@/hooks/useJellyTheme';
import JellyShell, { JellyPaletteButton } from '@/components/ui/JellyShell';

export default function ContactUs() {
  const { theme, nextTheme } = useJellyTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const whatsappMessage = `*New Contact Form Submission*

*Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone || 'Not provided'}
*Inquiry Type:* ${formData.inquiryType}
*Subject:* ${formData.subject}

*Message:*
${formData.message}

---
Sent from AboutWebsite Contact Form`;

      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/917667267787?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        inquiryType: 'general'
      });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <JellyShell theme={theme}>
      <header className="pt-4 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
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

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center mb-12">
          <div
            className="jc-orb-gloss lp-shape-blob w-20 h-18 mx-auto mb-5 text-white"
            style={{ background: theme.jellyGrad }}
          >
            <MessageCircle className="w-8 h-8 relative z-10" />
          </div>
          <h1 className="jc-display jc-ink text-4xl sm:text-5xl font-bold mb-3">
            Contact Us
          </h1>
          <p className="jc-muted text-base sm:text-xl font-medium max-w-xl mx-auto">
            Get in touch with our team for support, inquiries, or feedback
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="jc-soft-pill-card p-6 sm:p-8">
            <h2 className="jc-display jc-ink text-2xl sm:text-3xl font-bold mb-6">
              Send us a Message
            </h2>

            {submitStatus === 'success' && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center gap-3 text-emerald-950">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-700" />
                <span className="text-sm font-semibold">
                  WhatsApp opened! Please send the message to complete your inquiry.
                </span>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 rounded-2xl bg-rose-500/20 border-2 border-rose-500/40 flex items-center gap-3 text-rose-950">
                <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-700" />
                <span className="text-sm font-semibold">
                  Failed to send message. Please try again.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="jc-ink block text-sm font-bold mb-1.5">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="jc-input px-4 py-3 text-sm font-medium"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="jc-ink block text-sm font-bold mb-1.5">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="jc-input px-4 py-3 text-sm font-medium"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label htmlFor="phone" className="jc-ink block text-sm font-bold mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="jc-input px-4 py-3 text-sm font-medium"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label htmlFor="inquiryType" className="jc-ink block text-sm font-bold mb-1.5">Inquiry Type *</label>
                <select
                  id="inquiryType"
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleInputChange}
                  required
                  className="jc-input px-4 py-3 text-sm font-semibold"
                >
                  <option value="general">General Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="billing">Billing &amp; Payments</option>
                  <option value="feature">Feature Request</option>
                  <option value="partnership">Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="subject" className="jc-ink block text-sm font-bold mb-1.5">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="jc-input px-4 py-3 text-sm font-medium"
                  placeholder="Brief subject of your inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="jc-ink block text-sm font-bold mb-1.5">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="jc-input px-4 py-3 text-sm font-medium resize-y"
                  placeholder="Please describe your inquiry in detail..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="jc-btn-primary w-full py-3.5 text-base disabled:opacity-60"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Opening WhatsApp...' : 'Send via WhatsApp'}</span>
                </span>
              </button>
            </form>
          </div>

          {/* Contact Info & Hours & FAQ */}
          <div className="space-y-6">
            <div className="jc-soft-pill-card p-6 sm:p-8">
              <h2 className="jc-display jc-ink text-2xl font-bold mb-6">Get in Touch</h2>
              <div className="space-y-5">
                {[
                  {
                    title: 'Email',
                    sub: 'Send us an email anytime',
                    value: 'support@aboutwebsite.in',
                    href: 'mailto:support@aboutwebsite.in',
                    icon: Mail,
                    grad: 'radial-gradient(circle at 30% 25%, #EFF9FF, #38BDF8 55%, #075985)',
                    shape: 'lp-shape-blob',
                  },
                  {
                    title: 'Phone',
                    sub: 'Call us during business hours',
                    value: '+91-7667267787',
                    href: 'tel:+91-7667267787',
                    icon: Phone,
                    grad: 'radial-gradient(circle at 30% 25%, #EDFFF8, #34D399 55%, #047857)',
                    shape: 'lp-shape-squircle',
                  },
                  {
                    title: 'Address',
                    sub: 'Our office location',
                    value: 'India',
                    href: null,
                    icon: MapPin,
                    grad: 'radial-gradient(circle at 30% 25%, #FFE7D8, #FF7D4E 55%, #D92D20)',
                    shape: 'lp-shape-drop',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div
                        className={`jc-orb-gloss ${item.shape} w-13 h-12 text-white flex-shrink-0`}
                        style={{ background: item.grad }}
                      >
                        <Icon className="w-5 h-5 relative z-10" />
                      </div>
                      <div>
                        <h3 className="jc-display jc-ink text-lg font-bold">{item.title}</h3>
                        <p className="jc-muted text-sm font-medium">{item.sub}</p>
                        {item.href ? (
                          <a href={item.href} className="jc-ink font-bold text-sm underline decoration-2 underline-offset-2 hover:opacity-70">
                            {item.value}
                          </a>
                        ) : (
                          <p className="jc-ink font-bold text-sm">{item.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="jc-soft-pill-card p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="jc-orb-gloss lp-shape-squircle w-11 h-11 text-white flex-shrink-0"
                  style={{ background: 'radial-gradient(circle at 30% 25%, #F8F3FF, #A78BFA 55%, #5B21B6)' }}
                >
                  <Clock className="w-5 h-5 relative z-10" />
                </div>
                <h2 className="jc-display jc-ink text-2xl font-bold">Business Hours</h2>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center jc-subpill rounded-2xl px-4 py-2.5">
                  <span className="jc-muted font-semibold">Monday - Friday</span>
                  <span className="jc-ink font-bold">9:00 AM - 6:00 PM IST</span>
                </div>
                <div className="flex justify-between items-center jc-subpill rounded-2xl px-4 py-2.5">
                  <span className="jc-muted font-semibold">Saturday</span>
                  <span className="jc-ink font-bold">10:00 AM - 4:00 PM IST</span>
                </div>
                <div className="flex justify-between items-center jc-subpill rounded-2xl px-4 py-2.5">
                  <span className="jc-muted font-semibold">Sunday</span>
                  <span className="jc-muted opacity-75 font-semibold">Closed</span>
                </div>
              </div>

              <div className="mt-5 jc-subpill rounded-2xl p-4 flex items-center gap-3">
                <Info className="w-5 h-5 jc-ink flex-shrink-0" />
                <span className="jc-muted text-xs sm:text-sm font-semibold">
                  We typically respond to emails within 24 hours during business days.
                </span>
              </div>
            </div>

            <div className="jc-soft-pill-card p-6 sm:p-8">
              <h2 className="jc-display jc-ink text-2xl font-bold mb-5">Frequently Asked Questions</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="jc-display jc-ink text-base font-bold mb-1">How quickly do you respond?</h3>
                  <p className="jc-muted text-sm font-medium">We typically respond to all inquiries within 24 hours during business days.</p>
                </div>
                <div>
                  <h3 className="jc-display jc-ink text-base font-bold mb-1">Do you offer phone support?</h3>
                  <p className="jc-muted text-sm font-medium">Yes, we provide phone support during business hours for urgent technical issues.</p>
                </div>
                <div>
                  <h3 className="jc-display jc-ink text-base font-bold mb-1">What&apos;s the best way to reach you?</h3>
                  <p className="jc-muted text-sm font-medium">Email is usually the fastest way to get help, but feel free to call for urgent matters.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </JellyShell>
  );
}
