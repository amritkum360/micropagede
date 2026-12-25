'use client';

import React from 'react';
import LegalPageLayout from '@/components/ui/LegalPageLayout';
import { AlertTriangle, Mail, Phone, MapPin } from 'lucide-react';

export default function CancellationPolicy() {
  return (
    <LegalPageLayout
      title="Cancellation Policy"
      lastUpdated="January 2025"
      effectiveNote="This Cancellation Policy is effective as of January 2025 and will remain in effect until modified or terminated."
    >
      <section>
        <h2>1. Cancellation Overview</h2>
        <div className="rounded-[26px] bg-amber-500/15 border-2 border-amber-500/45 p-5 sm:p-6 mb-5">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-amber-800 flex-shrink-0" />
            <h3 className="!m-0 !text-amber-950">Important Notice</h3>
          </div>
          <p className="!text-amber-950 font-medium">
            <strong>You may cancel your subscription at any time, but no refunds will be provided.</strong> This policy outlines the cancellation process and what happens when you cancel your AboutWebsite subscription.
          </p>
        </div>
        <p className="mb-3">This Cancellation Policy explains how to cancel your subscription, what happens when you cancel, and the implications of cancellation. Please read this policy carefully before making any cancellation decisions.</p>
        <p>By subscribing to our services, you acknowledge and agree to this cancellation policy.</p>
      </section>

      <section>
        <h2>2. Subscription Cancellation</h2>
        <h3>2.1 How to Cancel</h3>
        <ul>
          <li><strong>Dashboard Cancellation:</strong> Log into your account and cancel from the billing section</li>
          <li><strong>Email Request:</strong> Send cancellation request to support@aboutwebsite.in</li>
          <li><strong>WhatsApp:</strong> Contact us at +91-7667267787 for immediate assistance</li>
          <li><strong>Phone Support:</strong> Call our support team during business hours</li>
        </ul>
        <h3>2.2 Cancellation Processing</h3>
        <ul>
          <li><strong>Immediate Processing:</strong> Cancellation requests are processed immediately</li>
          <li><strong>Confirmation Email:</strong> You will receive a cancellation confirmation email</li>
          <li><strong>Service Continuation:</strong> Your service continues until the end of the current billing period</li>
          <li><strong>No Refunds:</strong> No refunds are provided for unused subscription time</li>
        </ul>
      </section>

      <section>
        <h2>3. Effects of Cancellation</h2>
        <h3>3.1 Immediate Effects</h3>
        <ul>
          <li>Automatic renewal is disabled</li>
          <li>No future charges will be made</li>
          <li>Cancellation confirmation is sent via email</li>
          <li>Account status is updated to &quot;Cancelled&quot;</li>
        </ul>
        <h3>3.2 Service Access</h3>
        <ul>
          <li><strong>Current Billing Period:</strong> Full access until the end of the current period</li>
          <li><strong>After Expiry:</strong> Access to premium features is revoked</li>
          <li><strong>Website Access:</strong> Your published websites remain accessible</li>
          <li><strong>Data Retention:</strong> Your data is retained according to our data retention policy</li>
        </ul>
        <h3>3.3 Feature Limitations</h3>
        <ul>
          <li>Premium templates and features</li>
          <li>AI content generation services</li>
          <li>Custom domain management</li>
          <li>Priority customer support</li>
          <li>Advanced analytics and insights</li>
        </ul>
      </section>

      <section>
        <h2>4. No Refund Policy</h2>
        <h3>4.1 Refund Restrictions</h3>
        <div className="rounded-[26px] bg-rose-500/15 border-2 border-rose-500/40 p-5 sm:p-6 my-4">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-rose-700 flex-shrink-0" />
            <h3 className="!m-0 !text-rose-900">No Refunds</h3>
          </div>
          <p className="!text-rose-950 font-medium">
            <strong>AboutWebsite operates on a strict NO REFUND policy.</strong> Cancellation does not entitle you to any refunds, regardless of the reason for cancellation or the amount of unused service time.
          </p>
        </div>
        <h3>4.2 Unused Service Time</h3>
        <ul>
          <li>No refunds for partial months or days</li>
          <li>No refunds for unused features or services</li>
          <li>No refunds for early cancellation</li>
          <li>No refunds for change of mind</li>
          <li>No refunds for dissatisfaction with services</li>
        </ul>
      </section>

      <section>
        <h2>5. Account Reactivation</h2>
        <h3>5.1 Reactivation Process</h3>
        <ul>
          <li>Log into your account dashboard</li>
          <li>Select a new subscription plan</li>
          <li>Complete the payment process</li>
          <li>Immediate access to all premium features</li>
        </ul>
        <h3>5.2 Data Restoration</h3>
        <ul>
          <li>All your previous data is restored</li>
          <li>Website configurations are maintained</li>
          <li>Custom domains are reconnected</li>
          <li>Full access to all features is restored</li>
        </ul>
      </section>

      <section>
        <h2>6. Account Termination by Us</h2>
        <h3>6.1 Termination Reasons</h3>
        <ul>
          <li>Violation of Terms of Service</li>
          <li>Fraudulent payment activities</li>
          <li>Abuse of our services or resources</li>
          <li>Non-payment of fees</li>
          <li>Illegal or inappropriate use of our platform</li>
        </ul>
        <h3>6.2 Termination Process</h3>
        <ul>
          <li>Immediate suspension of all services</li>
          <li>Notification sent to your registered email</li>
          <li>No refunds provided for termination</li>
          <li>Data retention according to our policy</li>
        </ul>
      </section>

      <section>
        <h2>7. Data Handling After Cancellation</h2>
        <h3>7.1 Data Retention</h3>
        <ul>
          <li><strong>30 Days:</strong> Account data and configurations</li>
          <li><strong>90 Days:</strong> Website content and customizations</li>
          <li><strong>1 Year:</strong> Transaction records and billing information</li>
          <li><strong>Indefinitely:</strong> Published websites remain accessible</li>
        </ul>
        <h3>7.2 Data Deletion</h3>
        <ul>
          <li>Contact our support team</li>
          <li>Provide account verification</li>
          <li>Data deletion within 30 days</li>
          <li>Confirmation email sent upon completion</li>
        </ul>
      </section>

      <section>
        <h2>8. Contact Information</h2>
        <p className="mb-4">For cancellation requests or questions about this policy, please contact us:</p>
        <div className="jc-subpill rounded-[26px] p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 jc-ink flex-shrink-0" />
            <span className="jc-muted font-medium">Email: <a href="mailto:support@aboutwebsite.in">support@aboutwebsite.in</a></span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 jc-ink flex-shrink-0" />
            <span className="jc-muted font-medium">Phone: <a href="tel:+91-7667267787">+91-7667267787</a></span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 jc-ink flex-shrink-0" />
            <span className="jc-muted font-medium">Address: India</span>
          </div>
        </div>
      </section>

      <section>
        <h2>9. Policy Updates</h2>
        <p>We reserve the right to modify this Cancellation Policy at any time. Changes will be effective immediately upon posting on our website. We will notify users of significant changes by:</p>
        <ul>
          <li>Posting the updated policy on our website</li>
          <li>Sending email notifications to active users</li>
          <li>Updating the &quot;Last updated&quot; date</li>
        </ul>
        <p>Continued use of our services after policy changes constitutes acceptance of the new terms.</p>
      </section>
    </LegalPageLayout>
  );
}
