'use client';

import React from 'react';
import LegalPageLayout from '@/components/ui/LegalPageLayout';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function TermsOfService() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      lastUpdated="January 2025"
      effectiveNote="These Terms of Service are effective as of January 2025 and will remain in effect until modified or terminated."
    >
      <section>
        <h2>1. Acceptance of Terms</h2>
        <p className="mb-3">
          Welcome to AboutWebsite (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). These Terms of Service (&quot;Terms&quot;) govern your use of our website building platform and services. By accessing or using our services, you agree to be bound by these Terms.
        </p>
        <p>
          If you do not agree to these Terms, please do not use our services. We reserve the right to modify these Terms at any time, and your continued use of our services constitutes acceptance of any changes.
        </p>
      </section>

      <section>
        <h2>2. Description of Services</h2>
        <p>AboutWebsite provides a comprehensive website building platform that includes:</p>
        <ul>
          <li>AI-powered website content generation</li>
          <li>Custom domain management and SSL certificates</li>
          <li>Website hosting and deployment services</li>
          <li>Template-based website building tools</li>
          <li>Image upload and management (up to 30 images per user)</li>
          <li>Subscription-based premium features</li>
          <li>Customer support and technical assistance</li>
        </ul>
        <p>We reserve the right to modify, suspend, or discontinue any aspect of our services at any time without notice.</p>
      </section>

      <section>
        <h2>3. User Accounts and Registration</h2>
        <h3>3.1 Account Creation</h3>
        <p>To use our services, you must create an account by providing accurate and complete information. You are responsible for:</p>
        <ul>
          <li>Maintaining the confidentiality of your account credentials</li>
          <li>All activities that occur under your account</li>
          <li>Notifying us immediately of any unauthorized use</li>
          <li>Providing accurate and up-to-date information</li>
        </ul>
        <h3>3.2 Account Eligibility</h3>
        <p>You must be at least 18 years old to create an account and use our services. By creating an account, you represent and warrant that:</p>
        <ul>
          <li>You are of legal age to form a binding contract</li>
          <li>You have the legal capacity to enter into these Terms</li>
          <li>You are not prohibited from using our services under applicable law</li>
          <li>All information provided is accurate and truthful</li>
        </ul>
      </section>

      <section>
        <h2>4. Acceptable Use Policy</h2>
        <h3>4.1 Permitted Uses</h3>
        <p>You may use our services only for lawful purposes and in accordance with these Terms. You agree to:</p>
        <ul>
          <li>Use our services for legitimate business or personal purposes</li>
          <li>Comply with all applicable laws and regulations</li>
          <li>Respect the intellectual property rights of others</li>
          <li>Maintain the security and integrity of our platform</li>
        </ul>
        <h3>4.2 Prohibited Uses</h3>
        <p>You agree not to use our services for any of the following prohibited activities:</p>
        <ul>
          <li>Creating websites that promote illegal activities, violence, or hate speech</li>
          <li>Uploading malicious software, viruses, or harmful code</li>
          <li>Attempting to gain unauthorized access to our systems</li>
          <li>Interfering with or disrupting our services</li>
          <li>Creating spam or unsolicited commercial content</li>
          <li>Violating any intellectual property rights</li>
          <li>Engaging in fraudulent or deceptive practices</li>
          <li>Creating adult content or inappropriate material</li>
          <li>Exceeding your allocated image upload limit (30 images)</li>
        </ul>
      </section>

      <section>
        <h2>5. Payment Terms and Subscriptions</h2>
        <h3>5.1 Subscription Plans</h3>
        <p>We offer various subscription plans with different features and pricing. All prices are in Indian Rupees (INR) and are subject to applicable taxes.</p>
        <h3>5.2 Payment Processing</h3>
        <p>Payments are processed securely through Razorpay. By making a payment, you agree to:</p>
        <ul>
          <li>Provide accurate payment information</li>
          <li>Authorize us to charge your payment method</li>
          <li>Pay all applicable taxes and fees</li>
          <li>Comply with Razorpay&apos;s terms and conditions</li>
        </ul>
        <h3>5.3 Billing and Renewal</h3>
        <p>Subscription fees are billed in advance on a monthly or annual basis. Your subscription will automatically renew unless you cancel before the renewal date.</p>
        <h3>5.4 Refunds</h3>
        <p>Refunds are handled in accordance with our Refund Policy. Generally, we offer a 7-day money-back guarantee for new subscriptions, subject to certain conditions.</p>
      </section>

      <section>
        <h2>6. Intellectual Property Rights</h2>
        <h3>6.1 Our Intellectual Property</h3>
        <p>AboutWebsite and its original content, features, and functionality are owned by us and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.</p>
        <h3>6.2 Your Content</h3>
        <p>You retain ownership of all content you create, upload, or publish through our services. However, by using our services, you grant us a limited license to:</p>
        <ul>
          <li>Host, store, and display your content on our platform</li>
          <li>Provide technical support and maintenance</li>
          <li>Generate AI-powered content based on your inputs</li>
          <li>Backup and restore your content</li>
        </ul>
        <h3>6.3 AI-Generated Content</h3>
        <p>AI-generated content created through our platform is provided &quot;as is&quot; and we make no claims to ownership of such content. You are responsible for reviewing and ensuring the accuracy of all AI-generated content.</p>
      </section>

      <section>
        <h2>7. Privacy and Data Protection</h2>
        <p className="mb-3">Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these Terms by reference.</p>
        <p>Key points regarding data handling:</p>
        <ul>
          <li>We collect only necessary information to provide our services</li>
          <li>Your data is encrypted and stored securely</li>
          <li>We do not sell your personal information to third parties</li>
          <li>You can request deletion of your data at any time</li>
          <li>We comply with applicable data protection laws</li>
        </ul>
      </section>

      <section>
        <h2>8. Service Availability and Uptime</h2>
        <p>We strive to maintain high service availability, but we cannot guarantee uninterrupted access to our services. We may experience:</p>
        <ul>
          <li>Scheduled maintenance windows</li>
          <li>Unscheduled downtime due to technical issues</li>
          <li>Third-party service disruptions</li>
          <li>Network connectivity issues</li>
        </ul>
        <p>We will make reasonable efforts to notify users of planned maintenance and to minimize service disruptions.</p>
      </section>

      <section>
        <h2>9. Limitation of Liability</h2>
        <p>To the maximum extent permitted by law, AboutWebsite shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to:</p>
        <ul>
          <li>Loss of profits, revenue, or business opportunities</li>
          <li>Data loss or corruption</li>
          <li>Service interruptions or downtime</li>
          <li>Third-party actions or content</li>
          <li>AI-generated content accuracy or appropriateness</li>
        </ul>
        <p>Our total liability to you for any claims arising from these Terms or our services shall not exceed the amount you paid us in the 12 months preceding the claim.</p>
      </section>

      <section>
        <h2>10. Termination</h2>
        <h3>10.1 Termination by You</h3>
        <p>You may terminate your account at any time by contacting our support team. Upon termination:</p>
        <ul>
          <li>Your access to our services will be discontinued</li>
          <li>Your data will be deleted according to our data retention policy</li>
          <li>You will not be entitled to refunds for unused subscription time</li>
        </ul>
        <h3>10.2 Termination by Us</h3>
        <p>We may terminate or suspend your account immediately if you:</p>
        <ul>
          <li>Violate these Terms of Service</li>
          <li>Engage in fraudulent or illegal activities</li>
          <li>Fail to pay subscription fees</li>
          <li>Misuse our services or resources</li>
        </ul>
      </section>

      <section>
        <h2>11. Disclaimers</h2>
        <p>Our services are provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind. We disclaim all warranties, express or implied, including but not limited to:</p>
        <ul>
          <li>Warranties of merchantability and fitness for a particular purpose</li>
          <li>Warranties regarding the accuracy or reliability of AI-generated content</li>
          <li>Warranties of uninterrupted or error-free service</li>
          <li>Warranties regarding third-party integrations</li>
        </ul>
      </section>

      <section>
        <h2>12. Governing Law and Dispute Resolution</h2>
        <h3>12.1 Governing Law</h3>
        <p>These Terms shall be governed by and construed in accordance with the laws of India, without regard to conflict of law principles.</p>
        <h3>12.2 Dispute Resolution</h3>
        <p>Any disputes arising from these Terms or our services shall be resolved through:</p>
        <ul>
          <li>Good faith negotiations between the parties</li>
          <li>Mediation if negotiations fail</li>
          <li>Binding arbitration in accordance with Indian Arbitration and Conciliation Act</li>
        </ul>
      </section>

      <section>
        <h2>13. Changes to Terms</h2>
        <p>We reserve the right to modify these Terms at any time. We will notify you of any material changes by:</p>
        <ul>
          <li>Posting the updated Terms on our website</li>
          <li>Sending you an email notification</li>
          <li>Updating the &quot;Last updated&quot; date</li>
        </ul>
        <p>Your continued use of our services after any changes constitutes acceptance of the new Terms.</p>
      </section>

      <section>
        <h2>14. Contact Information</h2>
        <p className="mb-4">If you have any questions about these Terms of Service, please contact us:</p>
        <div className="jc-subpill rounded-[26px] p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 jc-ink flex-shrink-0" />
            <span className="jc-muted font-medium">Email: <a href="mailto:legal@aboutwebsite.in">legal@aboutwebsite.in</a></span>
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
        <h2>15. Severability</h2>
        <p>If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary so that the remaining Terms will remain in full force and effect.</p>
      </section>
    </LegalPageLayout>
  );
}
