import React, { useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/catalog';

export const RetailerAccountPage: React.FC = () => {
  const {
    retailer,
    isAuthenticated,
    signInRetailer,
    registerRetailer,
    signOutRetailer,
    orders,
    navigate,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [loginMobile, setLoginMobile] = useState('9825012345');
  const [otpSent, setOtpSent] = useState(true);
  const [otpDigits, setOtpDigits] = useState<string[]>(['4', '8', '2', '9', '1', '5']);
  const [otpError, setOtpError] = useState('');
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Registration form fields
  const [regShopName, setRegShopName] = useState('');
  const [regOwnerName, setRegOwnerName] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regCategory, setRegCategory] = useState('Grocery / General Store');
  const [regGst, setRegGst] = useState('');
  const [regAddress, setRegAddress] = useState('');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpSent(true);
    setOtpError('');
    showToast(`Verification OTP sent to +91 ${loginMobile}`);
  };

  const handleOtpDigitChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    setOtpError('');
    if (clean && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = () => {
    const code = otpDigits.join('');
    if (code.length < 6) {
      setOtpError('Please enter all 6 digits of your verification OTP.');
      return;
    }
    setOtpError('');
    signInRetailer(loginMobile);
  };

  const handleResendOtp = () => {
    setOtpDigits(['4', '8', '2', '9', '1', '5']);
    setOtpSent(true);
    setOtpError('');
    showToast(`New OTP resent to +91 ${loginMobile}`);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = regAddress.split(',').map((s) => s.trim());
    const city = parts.length > 1 ? parts[parts.length - 1] : 'Ahmedabad';
    registerRetailer({
      shopName: regShopName,
      ownerName: regOwnerName,
      mobile: regMobile.startsWith('+91') ? regMobile : `+91 ${regMobile}`,
      whatsapp: regMobile.startsWith('+91') ? regMobile : `+91 ${regMobile}`,
      email: '',
      gstin: regGst || 'Not Provided',
      storeCategory: regCategory,
      address: regAddress,
      city,
      pincode: '380001',
    });
    setActiveTab('login');
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
      <div className="mb-gutter-xl">
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
          Retailer Account Portal
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant mt-1">
          Sign in with your registered mobile number or register your retail business for faster bulk ordering.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Login / OTP / Registration Card */}
        <section className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-md overflow-hidden">
          <div className="grid grid-cols-2 border-b border-light-outline-variant bg-light-surface-container">
            <button
              type="button"
              onClick={() => setActiveTab('login')}
              className={
                activeTab === 'login'
                  ? 'py-3.5 px-4 font-label text-label-lg text-light-secondary border-b-2 border-light-secondary bg-light-surface cursor-pointer'
                  : 'py-3.5 px-4 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary border-b-2 border-transparent cursor-pointer'
              }
            >
              Retailer Login (OTP)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('register')}
              className={
                activeTab === 'register'
                  ? 'py-3.5 px-4 font-label text-label-lg text-light-secondary border-b-2 border-light-secondary bg-light-surface cursor-pointer'
                  : 'py-3.5 px-4 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary border-b-2 border-transparent cursor-pointer'
              }
            >
              New Retailer Registration
            </button>
          </div>

          {activeTab === 'login' ? (
            <div className="p-6 lg:p-8 flex flex-col gap-6">
              <div>
                <h2 className="font-headline text-headline-sm text-deep-navy">
                  Sign in with Mobile Number
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Enter your 10-digit registered mobile number to receive a one-time verification code.
                </p>
              </div>

              <form onSubmit={handleSendOtp} className="flex flex-col gap-4 max-w-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Registered Mobile Number *
                  </span>
                  <div className="flex items-center">
                    <span className="px-3 py-2 bg-light-surface-container border border-r-0 border-light-outline-variant rounded-l-sm font-body text-body-md text-light-on-surface-variant">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={loginMobile}
                      onChange={(e) => setLoginMobile(e.target.value)}
                      placeholder="98XXX XXXXX"
                      className="w-full rounded-r-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                </label>
                <button
                  type="submit"
                  className="self-start inline-flex items-center gap-2 bg-light-primary hover:bg-primary-blue text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer"
                >
                  Send OTP
                </button>
              </form>

              {/* OTP Verification UI */}
              <div className="pt-6 border-t border-light-outline-variant flex flex-col gap-4 max-w-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-deep-navy">Enter 6-Digit OTP</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {otpSent ? `Sent to +91 ${loginMobile}` : 'Request OTP above'}
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      aria-label={`OTP digit ${idx + 1}`}
                      className="text-center rounded-sm border border-light-outline-variant py-2.5 font-headline text-headline-sm tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  ))}
                </div>
                {otpError && (
                  <p className="font-body text-body-sm text-light-error">{otpError}</p>
                )}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    className="inline-flex items-center gap-2 bg-light-secondary hover:bg-accent-maroon text-light-on-secondary px-5 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer"
                  >
                    Verify &amp; Sign In
                  </button>
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
                  >
                    Resend OTP
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 lg:p-8">
              <h2 className="font-headline text-headline-sm text-deep-navy mb-1">
                New Retailer Registration
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mb-6">
                Register your store to access wholesale ordering with RJ Enterprise.
              </p>

              <form onSubmit={handleRegisterSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Shop / Business Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={regShopName}
                    onChange={(e) => setRegShopName(e.target.value)}
                    placeholder="e.g., Patel Provision Store"
                    className="rounded-sm border border-light-outline-variant px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Owner Full Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={regOwnerName}
                    onChange={(e) => setRegOwnerName(e.target.value)}
                    placeholder="e.g., Ramesh Patel"
                    className="rounded-sm border border-light-outline-variant px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Mobile Number *
                  </span>
                  <input
                    type="tel"
                    required
                    value={regMobile}
                    onChange={(e) => setRegMobile(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="rounded-sm border border-light-outline-variant px-3 py-2 text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Store Category *
                  </span>
                  <select
                    value={regCategory}
                    onChange={(e) => setRegCategory(e.target.value)}
                    className="rounded-sm border border-light-outline-variant px-3 py-2 text-body-md bg-light-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  >
                    <option>Grocery / General Store</option>
                    <option>Supermarket</option>
                    <option>Medical / Ayurvedic Store</option>
                    <option>Cosmetic &amp; Personal Care Shop</option>
                    <option>Reseller / Wholesale Buyer</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1.5 sm:col-span-2">
                  <span className="font-label text-label-md text-light-on-surface">
                    GST Number (optional)
                  </span>
                  <input
                    type="text"
                    value={regGst}
                    onChange={(e) => setRegGst(e.target.value.toUpperCase())}
                    placeholder="24AABCR1234F1Z5"
                    className="rounded-sm border border-light-outline-variant px-3 py-2 font-mono text-mono-md uppercase focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5 sm:col-span-2">
                  <span className="font-label text-label-md text-light-on-surface">
                    Business Address &amp; City *
                  </span>
                  <input
                    type="text"
                    required
                    value={regAddress}
                    onChange={(e) => setRegAddress(e.target.value)}
                    placeholder="Shop address, city, and pincode"
                    className="rounded-sm border border-light-outline-variant px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-light-secondary hover:bg-accent-maroon text-light-on-secondary px-6 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer"
                  >
                    Create Retailer Account
                  </button>
                </div>
              </form>
            </div>
          )}
        </section>

        {/* Right: Retailer Business Information Preview */}
        <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <h2 className="font-headline text-headline-sm text-deep-navy">
                Retailer Business Profile
              </h2>
              <span
                className={`font-label text-label-md px-2.5 py-0.5 rounded-sm ${
                  isAuthenticated
                    ? 'text-on-success-container bg-success-container'
                    : 'text-on-warning-container bg-warning-container'
                }`}
              >
                {isAuthenticated ? 'Verified Buyer' : 'Signed Out'}
              </span>
            </div>

            <div className="flex flex-col gap-3 font-body text-body-md">
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant block">
                  Retailer / Shop Name
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  {retailer.shopName}
                </span>
              </div>
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant block">
                  Owner &amp; Contact
                </span>
                <span className="text-light-on-surface tabular-nums">
                  {retailer.ownerName} · {retailer.mobile}
                </span>
              </div>
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant block">
                  GSTIN
                </span>
                <span className="font-mono text-mono-md text-light-on-surface">
                  {retailer.gstin}
                </span>
              </div>
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant block">
                  Registered Delivery Address
                </span>
                <span className="text-light-on-surface">
                  {retailer.address}, {retailer.city} {retailer.pincode}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-2">
              <a
                href="/cart"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/cart');
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-primary-blue text-light-on-primary px-4 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
              >
                Go to Bulk Order Cart
              </a>
              {isAuthenticated && (
                <button
                  type="button"
                  onClick={signOutRetailer}
                  className="w-full inline-flex items-center justify-center gap-2 border border-light-outline-variant bg-light-surface hover:bg-light-surface-container text-light-on-surface-variant px-4 py-2 rounded font-label text-label-md whitespace-nowrap transition-colors cursor-pointer"
                >
                  Sign Out
                </button>
              )}
            </div>
          </div>

          {orders.length > 0 && (
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
              <h2 className="font-headline text-headline-sm text-deep-navy pb-2 border-b border-light-outline-variant">
                Recent Bulk Orders
              </h2>
              <div className="flex flex-col divide-y divide-light-outline-variant">
                {orders.slice(0, 3).map((ord) => (
                  <div key={ord.referenceNumber} className="py-3 first:pt-0 last:pb-0 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-md text-deep-navy tabular-nums">
                        {ord.referenceNumber}
                      </span>
                      <span className="font-headline text-title-md text-light-secondary tabular-nums">
                        {formatINR(ord.estimatedTotal)}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {ord.createdAt} · {ord.itemCount} SKUs ({ord.totalUnits} units)
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
};
