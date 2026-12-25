'use client';

import React from 'react';
import LegalPageLayout from '@/components/ui/LegalPageLayout';
import { AlertTriangle, Mail, Phone, MapPin } from 'lucide-react';

export default function RefundPolicy() {
  return (
    <LegalPageLayout
      title="Refund Policy"
      lastUpdated="January 2025"
      effectiveNote="This Refund Policy is effective as of January 2025 and will remain in effect until modified or terminated."
    >
      <section>
        <h2>1. No Refund Policy</h2>
        <div className="rounded-[26px] bg-rose-500/15 border-2 border-rose-500/40 p-5 sm:p-6 mb-5">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-rose-700 flex-shrink-0" />
            <h3 className="!m-0 !text-rose-900">Important Notice</h3>
          </div>
          <p className="!text-rose-950 font-medium">
            <strong>AboutWebsite operates on a strict NO REFUND policy.</strong> All payments made for our services are final and non-refundable. By making a payment, you acknowledge and agree to this policy.
          </p>
        </div>
        <p className="mb-3">This Refund Policy outlines our position regarding refunds, cancellations, and payment disputes. Please read this policy carefully before making any payments for our services.</p>
        <p>We believe in transparency and want to ensure you understand our refund policy before committing to our services.</p>
      </section>

      <section>
        <h2>2. Refund Policy Details</h2>
        <h3>2.1 No Refunds Under Any Circumstances</h3>
        <p>AboutWebsite does not provide refunds for any of the following situations:</p>
        <ul>
          <li>Change of mind or decision to discontinue service</li>
          <li>Dissatisfaction with AI-generated content quality</li>
          <li>Technical issues or service interruptions</li>
          <li>Website performance or functionality issues</li>
          <li>Custom domain setup or SSL certificate problems</li>
          <li>Image upload limitations or restrictions</li>
          <li>User error or misunderstanding of service features</li>
          <li>Account suspension or termination</li>
          <li>Service modifications or updates</li>
          <li>Third-party service disruptions (Vercel, Razorpay, etc.)</li>
        </ul>
        <h3>2.2 Subscription Services</h3>
        <p>For subscription-based services:</p>
        <ul>
          <li>No refunds for unused subscription time</li>
          <li>No refunds for partial months or days</li>
          <li>No refunds for automatic renewals</li>
          <li>No refunds for subscription upgrades or downgrades</li>
          <li>No refunds for cancellation requests</li>
        </ul>
        <h3>2.3 One-Time Payments</h3>
        <p>For one-time payments or purchases:</p>
        <ul>
          <li>No refunds for domain purchases</li>
          <li>No refunds for SSL certificate purchases</li>
          <li>No refunds for premium feature access</li>
          <li>No refunds for custom development work</li>
          <li>No refunds for consultation or support services</li>
        </ul>
      </section>

      <section>
        <h2>3. Payment Processing and Charges</h2>
        <h3>3.1 Payment Authorization</h3>
        <p>By making a payment, you authorize us to:</p>
        <ul>
          <li>Charge your payment method for the full amount</li>
          <li>Process payments through Razorpay</li>
          <li>Apply any applicable taxes and fees</li>
          <li>Set up automatic renewals for subscription services</li>
        </ul>
        <h3>3.2 Payment Disputes</h3>
        <p>If you dispute a charge with your bank or payment provider:</p>
        <ul>
          <li>We will provide transaction records and service documentation</li>
          <li>We will not process any refunds as per this policy</li>
          <li>Your account may be suspended pending dispute resolution</li>
          <li>We reserve the right to terminate your account</li>
        </ul>
      </section>

      <section>
        <h2>4. Service Guarantees and Limitations</h2>
        <h3>4.1 What We Provide</h3>
        <ul>
          <li>Access to our website building platform</li>
          <li>AI-powered content generation services</li>
          <li>Technical support during business hours</li>
          <li>Platform updates and maintenance</li>
          <li>Documentation and user guides</li>
        </ul>
        <h3>4.2 Service Limitations</h3>
        <ul>
          <li>100% uptime or uninterrupted service</li>
          <li>Specific performance metrics or results</li>
          <li>Compatibility with all third-party services</li>
          <li>AI-generated content accuracy or appropriateness</li>
          <li>Custom domain availability or approval</li>
        </ul>
      </section>

      <section>
        <h2>5. Cancellation Policy</h2>
        <h3>5.1 Subscription Cancellation</h3>
        <p>You may cancel your subscription at any time, but:</p>
        <ul>
          <li>No refunds will be provided for unused time</li>
          <li>Your service will continue until the end of the billing period</li>
          <li>Access to premium features will be revoked immediately</li>
          <li>Your data will be retained according to our data retention policy</li>
        </ul>
        <h3>5.2 Account Termination</h3>
        <p>We may terminate your account for:</p>
        <ul>
          <li>Violation of our Terms of Service</li>
          <li>Fraudulent payment activities</li>
          <li>Abuse of our services or resources</li>
          <li>Non-payment of fees</li>
        </ul>
        <p>Account termination does not entitle you to any refunds.</p>
      </section>

      <section>
        <h2>6. Alternative Solutions</h2>
        <h3>6.1 Support and Assistance</h3>
        <ul>
          <li>Technical support to resolve issues</li>
          <li>Account adjustments or modifications</li>
          <li>Service credits for future use (at our discretion)</li>
          <li>Extended support periods for complex issues</li>
          <li>Documentation and training resources</li>
        </ul>
        <h3>6.2 Contact Support</h3>
        <ul>
          <li>Contact our support team first</li>
          <li>Provide detailed information about the issue</li>
          <li>Allow reasonable time for resolution</li>
          <li>Work with us to find alternative solutions</li>
        </ul>
      </section>

      <section>
        <h2>7. Legal Compliance</h2>
        <h3>7.1 Consumer Rights</h3>
        <p>This policy complies with applicable consumer protection laws. However, by using our services, you acknowledge that:</p>
        <ul>
          <li>Our services are provided &quot;as is&quot; without warranties</li>
          <li>You have read and understood this refund policy</li>
          <li>You agree to the no-refund terms</li>
          <li>You accept the risks associated with our services</li>
        </ul>
        <h3>7.2 Dispute Resolution</h3>
        <p>Any disputes regarding payments or refunds will be resolved through our standard dispute resolution process as outlined in our Terms of Service.</p>
      </section>

      <section>
        <h2>8. Policy Updates</h2>
        <p>We reserve the right to modify this Refund Policy at any time. Changes will be effective immediately upon posting on our website. We will notify users of significant changes by:</p>
        <ul>
          <li>Posting the updated policy on our website</li>
          <li>Sending email notifications to active users</li>
          <li>Updating the &quot;Last updated&quot; date</li>
        </ul>
        <p>Continued use of our services after policy changes constitutes acceptance of the new terms.</p>
      </section>

      <section>
        <h2>9. Contact Information</h2>
        <p className="mb-4">If you have questions about this Refund Policy, please contact us:</p>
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
        <h2>10. Final Notice</h2>
        <div className="rounded-[26px] bg-amber-500/15 border-2 border-amber-500/45 p-5 sm:p-6">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-amber-800 flex-shrink-0" />
            <h3 className="!m-0 !text-amber-950">Important Reminder</h3>
          </div>
          <p className="!text-amber-950 font-medium">
            <strong>By making any payment to AboutWebsite, you explicitly agree to this No Refund Policy.</strong> We encourage you to carefully consider your decision before making any payments and to contact our support team if you have any questions about our services.
          </p>
        </div>
      </section>
    </LegalPageLayout>
  );
}
