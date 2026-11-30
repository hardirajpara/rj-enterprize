import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export const ContactUsPage: React.FC = () => {
  const { showToast } = useStore();
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFullName('');
    setMobile('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const handleCopyWhatsApp = async () => {
    try {
      await navigator.clipboard.writeText('+91 98250 12346');
      showToast('WhatsApp desk number copied: +91 98250 12346');
    } catch {
      showToast('WhatsApp Wholesale Desk: +91 98250 12346');
    }
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
      <div className="mb-gutter-xl">
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
          Contact RJ Enterprise
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant mt-1 max-w-prose">
          Connect with our wholesale distribution desk for bulk pricing enquiries, stock availability, or retailer onboarding.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Contact Form */}
        <section className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-md p-6 lg:p-8">
          <h2 className="font-headline text-headline-md text-deep-navy mb-2">
            Send a Wholesale Enquiry
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant mb-6">
            Fill in your details below and our distribution team will respond within business hours.
          </p>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Full Name *</span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Suresh Patel"
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Mobile Number *
              </span>
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-label text-label-md text-light-on-surface">Email *</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@store.in"
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-label text-label-md text-light-on-surface">Subject *</span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., Bulk order quote for Supermarket"
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-label text-label-md text-light-on-surface">Message *</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share the Patanjali categories or quantities you are looking to stock..."
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-light-secondary hover:bg-accent-maroon text-light-on-secondary px-4 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
                <span>Send Enquiry</span>
              </button>
            </div>
          </form>

          {submitted && (
            <div className="mt-6 p-4 rounded-md bg-success-container text-on-success-container font-body text-body-md">
              Your enquiry has been logged. Our wholesale desk will reach out to you shortly.
            </div>
          )}
        </section>

        {/* Direct Contact Details & Map Card */}
        <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-deep-navy">
              Distribution Office Details
            </h2>

            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-light-primary mt-0.5" aria-hidden="true">
                call
              </span>
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant block">
                  Company Phone
                </span>
                <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                  +91 98250 12345
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-light-secondary mt-0.5"
                aria-hidden="true"
              >
                chat
              </span>
              <div className="flex-1">
                <span className="font-label text-label-md text-light-on-surface-variant block">
                  WhatsApp Wholesale Desk
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                    +91 98250 12346
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyWhatsApp}
                    className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-light-primary mt-0.5" aria-hidden="true">
                mail
              </span>
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant block">
                  Email Address
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  orders@rjenterprise.in
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-light-primary mt-0.5" aria-hidden="true">
                location_on
              </span>
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant block">
                  Business Address
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  Plot 42, Wholesale Distribution Estate, Ring Road, Ahmedabad, Gujarat 380001
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-light-primary mt-0.5" aria-hidden="true">
                schedule
              </span>
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant block">
                  Business Hours
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  Monday – Saturday: 9:30 AM – 7:00 PM
                </span>
              </div>
            </div>
          </div>

          {/* Location Card */}
          <div className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden">
            <div className="bg-light-surface-container h-56 flex flex-col items-center justify-center p-6 text-center gap-2">
              <span
                className="material-symbols-outlined text-light-primary text-headline-lg"
                aria-hidden="true"
              >
                map
              </span>
              <p className="font-headline text-title-md text-deep-navy">Google Maps Location</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Plot 42, Wholesale Distribution Estate, Ring Road, Ahmedabad
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};
