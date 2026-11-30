import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import { WholesaleOrder, formatINR, getProductById } from '../data/catalog';

export const CartBulkOrderPage: React.FC = () => {
  const {
    cart,
    cartCount,
    cartTotalUnits,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    retailer,
    isAuthenticated,
    submitWholesaleOrder,
    navigate,
    showToast,
  } = useStore();

  const [shopName, setShopName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [gstin, setGstin] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<WholesaleOrder | null>(null);

  const handleAutoFill = () => {
    setShopName(retailer.shopName);
    setOwnerName(retailer.ownerName);
    setMobile(retailer.mobile);
    setWhatsapp(retailer.whatsapp);
    setEmail(retailer.email);
    setGstin(retailer.gstin);
    setAddress(retailer.address);
    setCity(retailer.city);
    setPincode(retailer.pincode);
    showToast('Filled form from your saved retailer profile.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast('Please add at least one product before submitting.');
      return;
    }
    const order = submitWholesaleOrder({
      shopName,
      ownerName,
      mobile,
      whatsapp,
      email,
      gstin,
      address,
      city,
      pincode,
      notes,
    });
    setSubmittedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submittedOrder) {
    return (
      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
        <section className="bg-light-surface border border-light-outline-variant rounded-md p-8 lg:p-12 max-w-2xl mx-auto text-center flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
              check_circle
            </span>
          </div>
          <h1 className="font-headline text-headline-lg text-deep-navy">
            Wholesale Order Request Submitted
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Thank you for ordering with RJ Enterprise, {submittedOrder.shopName}. Our distribution team has received your bulk order request ({submittedOrder.itemCount} SKUs, {submittedOrder.totalUnits} units) and will confirm stock availability and dispatch timing shortly.
          </p>
          <div className="bg-light-surface-container border border-light-outline-variant rounded-md px-6 py-4 my-2">
            <span className="font-label text-label-md text-light-on-surface-variant block">
              Order Reference Number
            </span>
            <span className="font-mono text-headline-md text-deep-navy tabular-nums">
              {submittedOrder.referenceNumber}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-2">
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                navigate('/products');
              }}
              className="inline-flex items-center gap-2 bg-light-primary hover:bg-primary-blue text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg whitespace-nowrap"
            >
              Browse More Products
            </a>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-2 border border-light-outline-variant bg-light-surface hover:bg-light-surface-container text-light-on-surface px-5 py-2.5 rounded font-label text-label-lg whitespace-nowrap"
            >
              Return to Home
            </a>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
      <div className="mb-gutter-lg flex flex-wrap items-end justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
            Wholesale Cart &amp; Bulk Order
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Review your selected Patanjali items and submit your wholesale order request. No online payment required.
          </p>
        </div>
        <a
          href="/products"
          onClick={(e) => {
            e.preventDefault();
            navigate('/products');
          }}
          className="font-label text-label-lg text-light-primary hover:text-light-secondary inline-flex items-center gap-1 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          Add More Products
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Cart Items & Order Form */}
        <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
          {/* Cart Table Card */}
          <section className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden">
            <div className="px-6 py-4 bg-light-surface-container border-b border-light-outline-variant flex items-center justify-between">
              <h2 className="font-headline text-headline-sm text-deep-navy">
                Selected Wholesale Products ({cartCount} {cartCount === 1 ? 'Item' : 'Items'})
              </h2>
              <span className="font-label text-label-md text-light-on-surface-variant">
                MOQ Verified
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="p-8 text-center flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-headline-lg text-light-outline" aria-hidden="true">
                  shopping_cart
                </span>
                <h3 className="font-headline text-title-md text-deep-navy">
                  Your wholesale cart is empty
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                  Browse the Patanjali wholesale catalog to add bulk items before submitting an order request.
                </p>
                <a
                  href="/products"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/products');
                  }}
                  className="mt-1 inline-flex items-center gap-2 bg-light-primary hover:bg-primary-blue text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg"
                >
                  Browse Products
                </a>
              </div>
            ) : (
              <div className="divide-y divide-light-outline-variant">
                {cart.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  const lineTotal = product.price * item.quantity;
                  return (
                    <div
                      key={item.productId}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <a
                          href={`/product/${product.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/product/${product.id}`);
                          }}
                          className="shrink-0"
                        >
                          <ResilientImage
                            src={product.image}
                            alt={product.imageAlt}
                            className="w-16 h-16 rounded-sm object-cover border border-light-outline-variant"
                          />
                        </a>
                        <div>
                          <a
                            href={`/product/${product.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              navigate(`/product/${product.id}`);
                            }}
                            className="font-headline text-title-md text-light-on-surface hover:text-light-primary"
                          >
                            {product.name}
                          </a>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            Pack Size: {product.packSize} · Wholesale:{' '}
                            <span className="tabular-nums font-medium text-light-on-surface">
                              {formatINR(product.price)}
                            </span>{' '}
                            / unit
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-5">
                        <div className="inline-flex items-center border border-light-outline-variant rounded-sm">
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, item.quantity - 1)}
                            disabled={item.quantity <= product.moq}
                            aria-label={`Decrease ${product.name} quantity`}
                            className="w-8 h-8 flex items-center justify-center hover:bg-light-surface-container disabled:opacity-40 cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-body-lg">remove</span>
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            min={product.moq}
                            aria-label={`${product.name} quantity`}
                            onChange={(e) =>
                              updateCartQty(product.id, parseInt(e.target.value, 10) || product.moq)
                            }
                            className="w-14 text-center border-0 border-x border-light-outline-variant py-1 text-body-md tabular-nums focus:outline-none focus:ring-0"
                          />
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, item.quantity + 1)}
                            aria-label={`Increase ${product.name} quantity`}
                            className="w-8 h-8 flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-body-lg">add</span>
                          </button>
                        </div>

                        <span className="font-headline text-title-md text-deep-navy tabular-nums min-w-[84px] text-right">
                          {formatINR(lineTotal)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant hover:bg-light-error-container hover:text-light-error text-light-on-surface-variant cursor-pointer transition-colors"
                        >
                          <span className="material-symbols-outlined text-body-lg">delete</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Wholesale Order Form */}
          <section
            id="wholesale-order-form-section"
            className="bg-light-surface border border-light-outline-variant rounded-md p-6 lg:p-8"
          >
            <div className="mb-6 pb-4 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-headline-md text-deep-navy">
                  Wholesale Order Form
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Provide your retail business details to submit this bulk order request.
                </p>
              </div>
              {isAuthenticated && (
                <button
                  type="button"
                  onClick={handleAutoFill}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container hover:bg-light-surface-container-high font-label text-label-md text-light-primary whitespace-nowrap cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    person
                  </span>
                  Auto-fill Saved Profile
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Retailer / Shop Name *
                </span>
                <input
                  type="text"
                  required
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="e.g., Sharma General & Kirana Store"
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Owner Name *
                </span>
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="e.g., Rajesh Sharma"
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

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  WhatsApp Number *
                </span>
                <input
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Email Address (optional)
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="store@example.in"
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  GST Number (optional)
                </span>
                <input
                  type="text"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value.toUpperCase())}
                  placeholder="e.g., 24AABCR1234F1Z5"
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 font-mono text-mono-md uppercase focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Delivery Address *
                </span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Shop No., Street, Market Area, Landmark"
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">City *</span>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Ahmedabad"
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Pincode *</span>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="e.g., 380001"
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Order Notes (optional)
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred delivery window, transport instructions, or special batch requests..."
                  className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={cart.length === 0}
                  className="w-full inline-flex items-center justify-center gap-2 bg-light-secondary hover:bg-accent-maroon disabled:opacity-50 text-light-on-secondary px-4 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    assignment_turned_in
                  </span>
                  <span>Submit Wholesale Order</span>
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Right Column: Sticky Order Summary */}
        <aside className="lg:col-span-4 bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-4 lg:sticky lg:top-36">
          <h2 className="font-headline text-headline-sm text-deep-navy pb-3 border-b border-light-outline-variant">
            Order Summary
          </h2>

          <div className="flex flex-col gap-2.5 font-body text-body-md">
            <div className="flex items-center justify-between gap-2">
              <span className="text-light-on-surface-variant">Total Products</span>
              <span className="font-medium text-light-on-surface tabular-nums">
                {cartCount} SKUs ({cartTotalUnits} units)
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-light-on-surface-variant">Estimated Subtotal</span>
              <span className="font-medium text-light-on-surface tabular-nums">
                {formatINR(cartSubtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-light-on-surface-variant">Billing Mode</span>
              <span className="font-medium text-light-on-surface text-right">
                Wholesale Enquiry / GST Invoice
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-light-outline-variant flex items-baseline justify-between">
            <span className="font-headline text-title-md text-deep-navy">
              Estimated Order Total
            </span>
            <span className="font-headline text-headline-md text-light-secondary tabular-nums">
              {formatINR(cartSubtotal)}
            </span>
          </div>

          <a
            href="#wholesale-order-form-section"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById('wholesale-order-form-section')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="w-full inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-primary-blue text-light-on-primary px-5 py-3 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
          >
            <span>Proceed to Order</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_downward
            </span>
          </a>

          <p className="font-body text-body-sm text-light-on-surface-variant">
            No online payment is collected on this portal. Our wholesale desk confirms stock, GST, and dispatch schedule directly with your store.
          </p>
        </aside>
      </div>
    </main>
  );
};
