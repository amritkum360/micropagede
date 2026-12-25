'use client';

import React from 'react';
import LegalPageLayout from '@/components/ui/LegalPageLayout';
import { CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';

export default function ShippingPolicy() {
  return (
    <LegalPageLayout
      title="Shipping Policy"
      lastUpdated="January 2025"
      effectiveNote="This Shipping Policy is effective as of January 2025 and will remain in effect until modified or terminated."
    >
      <section>
        <h2>1. Digital Service Delivery</h2>
        <div className="rounded-[26px] bg-sky-500/15 border-2 border-sky-500/40 p-5 sm:p-6 mb-5">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle2 className="w-6 h-6 text-sky-800 flex-shrink-0" />
            <h3 className="!m-0 !text-sky-950">Important Notice</h3>
          </div>
          <p className="!text-sky-950 font-medium">
            <strong>AboutWebsite provides digital services only.</strong> We do not ship physical products. All our services are delivered digitally through our online platform, including website building, AI content generation, domain management, and hosting services.
          </p>
        </div>
        <p className="mb-3">This Shipping Policy outlines how we deliver our digital services, including website creation, AI content generation, domain setup, and hosting services. Since we provide digital services only, there are no physical shipping requirements.</p>
        <p>All services are delivered instantly or within specified timeframes through our online platform.</p>
      </section>

      <section>
        <h2>2. Service Delivery Methods</h2>
        <h3>2.1 Instant Digital Delivery</h3>
        <ul>
          <li>Platform access and account activation</li>
          <li>Website building tools and templates</li>
          <li>AI content generation services</li>
          <li>Image upload and management features</li>
          <li>Basic hosting and deployment services</li>
          <li>SSL certificate provisioning</li>
        </ul>
        <h3>2.2 Time-Delayed Services</h3>
        <ul>
          <li><strong>Custom Domain Setup:</strong> 24-48 hours for DNS propagation</li>
          <li><strong>SSL Certificate Installation:</strong> 1-2 hours for certificate validation</li>
          <li><strong>Website Deployment:</strong> 5-15 minutes for build and deployment</li>
          <li><strong>AI Content Generation:</strong> 30 seconds to 2 minutes per request</li>
          <li><strong>Technical Support:</strong> Response within 24 hours during business days</li>
        </ul>
        <h3>2.3 Delivery Confirmation</h3>
        <ul>
          <li>Email notifications for service activation</li>
          <li>Dashboard updates showing service status</li>
          <li>Real-time status indicators on the platform</li>
          <li>Automated deployment notifications</li>
        </ul>
      </section>

      <section>
        <h2>3. Service Availability and Access</h2>
        <h3>3.1 Global Availability</h3>
        <ul>
          <li>24/7 platform access from anywhere</li>
          <li>No geographical restrictions</li>
          <li>Internet connection required for service access</li>
          <li>Compatible with all modern web browsers</li>
        </ul>
        <h3>3.2 Service Hours</h3>
        <ul>
          <li><strong>Platform Access:</strong> 24/7 availability</li>
          <li><strong>AI Content Generation:</strong> 24/7 availability</li>
          <li><strong>Technical Support:</strong> Monday-Friday, 9 AM - 6 PM IST</li>
          <li><strong>Domain Management:</strong> 24/7 with automated processing</li>
          <li><strong>Hosting Services:</strong> 24/7 uptime target</li>
        </ul>
      </section>

      <section>
        <h2>4. Delivery Timeframes</h2>
        <h3>4.1 Standard Delivery Times</h3>
        <div className="jc-subpill rounded-[26px] p-5 sm:p-6 space-y-3 mb-4 text-sm">
          {[
            ['Account Activation', 'Immediate'],
            ['Website Building Tools', 'Immediate'],
            ['AI Content Generation', '30 seconds - 2 minutes'],
            ['Website Deployment', '5-15 minutes'],
            ['Custom Domain Setup', '24-48 hours'],
            ['SSL Certificate', '1-2 hours'],
          ].map(([label, time]) => (
            <div key={label} className="flex justify-between items-center border-b border-black/10 last:border-0 pb-2 last:pb-0">
              <span className="jc-muted font-semibold">{label}</span>
              <span className="jc-ink font-bold">{time}</span>
            </div>
          ))}
        </div>
        <h3>4.2 Delivery Delays</h3>
        <ul>
          <li>Technical issues or maintenance</li>
          <li>Third-party service disruptions</li>
          <li>High server load or traffic</li>
          <li>Domain registrar processing delays</li>
          <li>SSL certificate authority delays</li>
        </ul>
      </section>

      <section>
        <h2>5. Service Access Requirements</h2>
        <h3>5.1 Technical Requirements</h3>
        <ul>
          <li>Internet connection (broadband recommended)</li>
          <li>Modern web browser (Chrome, Firefox, Safari, Edge)</li>
          <li>JavaScript enabled in your browser</li>
          <li>Valid email address for account verification</li>
          <li>Payment method for subscription services</li>
        </ul>
        <h3>5.2 Account Requirements</h3>
        <ul>
          <li>Active account with valid payment</li>
          <li>Completed account verification</li>
          <li>Compliance with Terms of Service</li>
          <li>No account restrictions or suspensions</li>
        </ul>
      </section>

      <section>
        <h2>6. Service Delivery Confirmation</h2>
        <h3>6.1 Delivery Notifications</h3>
        <ul>
          <li>Email notifications for service activation</li>
          <li>Dashboard status updates</li>
          <li>Real-time service indicators</li>
          <li>Automated deployment confirmations</li>
          <li>Domain setup completion notifications</li>
        </ul>
        <h3>6.2 Service Status Tracking</h3>
        <ul>
          <li>User dashboard with service status</li>
          <li>Email notifications and updates</li>
          <li>Real-time deployment logs</li>
          <li>Domain management interface</li>
          <li>Support ticket system</li>
        </ul>
      </section>

      <section>
        <h2>7. Service Modifications and Updates</h2>
        <h3>7.1 Service Updates</h3>
        <ul>
          <li>Platform improvements and new features</li>
          <li>Security updates and patches</li>
          <li>Performance optimizations</li>
          <li>Third-party service integrations</li>
          <li>UI/UX enhancements</li>
        </ul>
        <h3>7.2 Service Maintenance</h3>
        <ul>
          <li>Advance notice provided for planned maintenance</li>
          <li>Minimal downtime during maintenance windows</li>
          <li>Emergency maintenance for critical issues</li>
          <li>Service restoration as quickly as possible</li>
        </ul>
      </section>

      <section>
        <h2>8. Service Quality Assurance</h2>
        <h3>8.1 Service Standards</h3>
        <ul>
          <li>99.9% uptime target for hosting services</li>
          <li>Fast response times for AI content generation</li>
          <li>Secure and reliable platform infrastructure</li>
          <li>Regular security updates and monitoring</li>
          <li>Quality assurance testing for all features</li>
        </ul>
        <h3>8.2 Service Monitoring</h3>
        <ul>
          <li>24/7 system monitoring and alerting</li>
          <li>Performance metrics and analytics</li>
          <li>User feedback and satisfaction tracking</li>
          <li>Automated error detection and resolution</li>
          <li>Regular service health checks</li>
        </ul>
      </section>

      <section>
        <h2>9. Contact Information</h2>
        <p className="mb-4">If you have questions about service delivery or experience any issues, please contact us:</p>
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
        <h2>10. Policy Updates</h2>
        <p>We reserve the right to modify this Shipping Policy at any time. Changes will be effective immediately upon posting on our website. We will notify users of significant changes by:</p>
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
