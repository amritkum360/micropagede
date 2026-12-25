'use client';

import React from 'react';
import LegalPageLayout from '@/components/ui/LegalPageLayout';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="January 2025"
      effectiveNote="This Privacy Policy is effective as of January 2025 and will remain in effect except with respect to any changes in its provisions in the future."
    >
      <section>
        <h2>1. Introduction</h2>
        <p className="mb-3">
          Welcome to AboutWebsite (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website building platform and services.
        </p>
        <p>By using our services, you agree to the collection and use of information in accordance with this policy.</p>
      </section>

      <section>
        <h2>2. Information We Collect</h2>
        <h3>2.1 Personal Information</h3>
        <p>We collect information you provide directly to us, such as:</p>
        <ul>
          <li>Name and contact information (email address, phone number)</li>
          <li>Account credentials (username, password)</li>
          <li>Business information (business name, description, industry)</li>
          <li>Payment information (processed securely through Razorpay)</li>
          <li>Website content and customization preferences</li>
          <li>Communication preferences and support requests</li>
        </ul>

        <h3>2.2 Usage Information</h3>
        <p>We automatically collect certain information about your use of our services:</p>
        <ul>
          <li>Device information (IP address, browser type, operating system)</li>
          <li>Usage patterns and website interactions</li>
          <li>Pages visited and time spent on our platform</li>
          <li>Referral sources and search terms</li>
          <li>Error logs and performance data</li>
        </ul>

        <h3>2.3 Cookies and Tracking</h3>
        <p>
          We use cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and provide personalized content. You can control cookie preferences through your browser settings.
        </p>
      </section>

      <section>
        <h2>3. How We Use Your Information</h2>
        <p>We use the collected information for the following purposes:</p>
        <ul>
          <li>Provide, maintain, and improve our website building services</li>
          <li>Process payments and manage subscriptions</li>
          <li>Generate AI-powered content for your website</li>
          <li>Communicate with you about your account and services</li>
          <li>Provide customer support and respond to inquiries</li>
          <li>Send important updates, newsletters, and promotional content</li>
          <li>Analyze usage patterns to improve our platform</li>
          <li>Ensure security and prevent fraud</li>
          <li>Comply with legal obligations and enforce our terms</li>
        </ul>
      </section>

      <section>
        <h2>4. Information Sharing and Disclosure</h2>
        <p>
          We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
        </p>
        <h3>4.1 Service Providers</h3>
        <p>We may share information with trusted third-party service providers who assist us in operating our platform:</p>
        <ul>
          <li><strong>Razorpay:</strong> Payment processing and subscription management</li>
          <li><strong>OpenAI:</strong> AI content generation services</li>
          <li><strong>Vercel:</strong> Website hosting and deployment</li>
          <li><strong>Email Services:</strong> Communication and notifications</li>
        </ul>
        <h3>4.2 Legal Requirements</h3>
        <p>We may disclose your information if required by law or to:</p>
        <ul>
          <li>Comply with legal processes or government requests</li>
          <li>Protect our rights, property, or safety</li>
          <li>Prevent fraud or security issues</li>
          <li>Enforce our Terms of Service</li>
        </ul>
      </section>

      <section>
        <h2>5. Data Security</h2>
        <p>We implement appropriate security measures to protect your personal information:</p>
        <ul>
          <li>Encryption of data in transit and at rest</li>
          <li>Secure authentication and access controls</li>
          <li>Regular security audits and updates</li>
          <li>Limited access to personal information on a need-to-know basis</li>
          <li>Secure payment processing through Razorpay</li>
        </ul>
        <p>
          However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
        </p>
      </section>

      <section>
        <h2>6. Data Retention</h2>
        <p>We retain your personal information for as long as necessary to:</p>
        <ul>
          <li>Provide our services to you</li>
          <li>Comply with legal obligations</li>
          <li>Resolve disputes and enforce agreements</li>
          <li>Improve our services and user experience</li>
        </ul>
        <p>
          When you delete your account, we will delete or anonymize your personal information, except where we are required to retain it for legal or business purposes.
        </p>
      </section>

      <section>
        <h2>7. Your Rights and Choices</h2>
        <p>You have the following rights regarding your personal information:</p>
        <ul>
          <li><strong>Access:</strong> Request access to your personal information</li>
          <li><strong>Correction:</strong> Request correction of inaccurate information</li>
          <li><strong>Deletion:</strong> Request deletion of your personal information</li>
          <li><strong>Portability:</strong> Request a copy of your data in a portable format</li>
          <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
          <li><strong>Account Closure:</strong> Close your account and delete associated data</li>
        </ul>
        <p>
          To exercise these rights, please contact us at{' '}
          <a href="mailto:privacy@aboutwebsite.in">privacy@aboutwebsite.in</a>
        </p>
      </section>

      <section>
        <h2>8. Third-Party Services</h2>
        <p>Our platform integrates with third-party services that have their own privacy policies:</p>
        <ul>
          <li><strong>Razorpay:</strong> <a href="https://razorpay.com/privacy/" target="_blank" rel="noopener noreferrer">Payment processing privacy policy</a></li>
          <li><strong>OpenAI:</strong> <a href="https://openai.com/privacy/" target="_blank" rel="noopener noreferrer">AI services privacy policy</a></li>
          <li><strong>Vercel:</strong> <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Hosting services privacy policy</a></li>
        </ul>
        <p>We encourage you to review the privacy policies of these third-party services.</p>
      </section>

      <section>
        <h2>9. Children&apos;s Privacy</h2>
        <p>
          Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately.
        </p>
      </section>

      <section>
        <h2>10. International Users</h2>
        <p>
          Our services are operated from India. If you are accessing our services from outside India, please be aware that your information may be transferred to, stored, and processed in India where our servers are located. By using our services, you consent to the transfer of your information to India.
        </p>
      </section>

      <section>
        <h2>11. Changes to This Privacy Policy</h2>
        <p>We may update this Privacy Policy from time to time. We will notify you of any changes by:</p>
        <ul>
          <li>Posting the new Privacy Policy on this page</li>
          <li>Sending you an email notification</li>
          <li>Updating the &quot;Last updated&quot; date at the top of this policy</li>
        </ul>
        <p>We encourage you to review this Privacy Policy periodically for any changes.</p>
      </section>

      <section>
        <h2>12. Contact Us</h2>
        <p className="mb-4">If you have any questions about this Privacy Policy or our privacy practices, please contact us:</p>
        <div className="jc-subpill rounded-[26px] p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 jc-ink flex-shrink-0" />
            <span className="jc-muted font-medium">Email: <a href="mailto:privacy@aboutwebsite.in">privacy@aboutwebsite.in</a></span>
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
    </LegalPageLayout>
  );
}
