import React from 'react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate } = useStore();

  const handleLink = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="bg-deep-navy text-light-on-primary pt-section pb-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-xl border-b border-primary-blue">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded bg-light-surface text-deep-navy flex items-center justify-center font-headline text-title-md">
              RJ
            </div>
            <span className="font-headline text-headline-sm text-light-on-primary">RJ Enterprise</span>
          </div>
          <p className="font-body text-body-sm text-light-on-primary">
            Wholesale distribution partner supplying authentic Patanjali products to grocery stores, supermarkets, medical stores, and local retailers.
          </p>
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact')}
            className="self-start inline-flex items-center gap-2 bg-light-secondary hover:bg-accent-maroon text-light-on-secondary px-4 py-2 rounded font-label text-label-md whitespace-nowrap transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              chat
            </span>
            WhatsApp Contact
          </a>
        </div>

        <div>
          <h3 className="font-headline text-title-md text-light-on-primary mb-3">Quick Links</h3>
          <ul className="flex flex-col gap-2 font-body text-body-sm">
            <li>
              <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:underline">
                Home
              </a>
            </li>
            <li>
              <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="/products" onClick={(e) => handleLink(e, '/products')} className="hover:underline">
                Products Catalog
              </a>
            </li>
            <li>
              <a href="/cart" onClick={(e) => handleLink(e, '/cart')} className="hover:underline">
                Shopping Cart &amp; Bulk Order
              </a>
            </li>
            <li>
              <a href="/account" onClick={(e) => handleLink(e, '/account')} className="hover:underline">
                Retailer Account
              </a>
            </li>
            <li>
              <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:underline">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-headline text-title-md text-light-on-primary mb-3">Product Categories</h3>
          <ul className="flex flex-col gap-2 font-body text-body-sm">
            <li>
              <a href="/products?category=food" onClick={(e) => handleLink(e, '/products?category=food')} className="hover:underline">
                Food &amp; Grocery
              </a>
            </li>
            <li>
              <a href="/products?category=ayurvedic" onClick={(e) => handleLink(e, '/products?category=ayurvedic')} className="hover:underline">
                Ayurvedic Products
              </a>
            </li>
            <li>
              <a href="/products?category=personal-care" onClick={(e) => handleLink(e, '/products?category=personal-care')} className="hover:underline">
                Cosmetics &amp; Personal Care
              </a>
            </li>
            <li>
              <a href="/products?category=health" onClick={(e) => handleLink(e, '/products?category=health')} className="hover:underline">
                Health &amp; Wellness
              </a>
            </li>
            <li>
              <a href="/products?category=beverages" onClick={(e) => handleLink(e, '/products?category=beverages')} className="hover:underline">
                Beverages
              </a>
            </li>
            <li>
              <a href="/products?category=home-care" onClick={(e) => handleLink(e, '/products?category=home-care')} className="hover:underline">
                Home Care &amp; Daily Essentials
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-headline text-title-md text-light-on-primary mb-3">Contact Information</h3>
          <ul className="flex flex-col gap-2.5 font-body text-body-sm">
            <li className="flex items-start gap-2">
              <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">
                location_on
              </span>
              <span>Plot 42, Wholesale Distribution Estate, Ring Road, Ahmedabad, Gujarat 380001</span>
            </li>
            <li className="flex items-center gap-2 tabular-nums">
              <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">
                call
              </span>
              <span>+91 98250 12345</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">
                mail
              </span>
              <span>orders@rjenterprise.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin pt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md font-body text-body-sm">
        <p>© 2026 RJ Enterprise. All rights reserved.</p>
        <p>Patanjali Wholesale &amp; B2B Distribution</p>
      </div>
    </footer>
  );
};
