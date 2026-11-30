import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = () => {
  const { route, navigate, cartCount } = useStore();
  const [searchTerm, setSearchTerm] = useState(route.query || '');

  useEffect(() => {
    setSearchTerm(route.query || '');
  }, [route.query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  const navLinkClass = (active: boolean) =>
    active
      ? 'py-3 font-label text-label-lg text-light-secondary border-b-2 border-light-secondary whitespace-nowrap shrink-0'
      : 'py-3 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary border-b-2 border-transparent whitespace-nowrap shrink-0 transition-colors duration-state-change';

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-deep-navy text-light-on-primary py-2 px-gutter-md lg:px-page-margin">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="font-body text-body-sm text-light-on-primary">
            B2B Wholesale Supply for Retailers, Supermarkets &amp; Medical Stores
          </p>
          <div className="flex items-center gap-gutter-lg">
            <a
              href="tel:+919825012345"
              className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-primary tabular-nums hover:underline"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                call
              </span>
              +91 98250 12345
            </a>
            <a
              href="mailto:orders@rjenterprise.in"
              className="hidden sm:inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-primary hover:underline"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                mail
              </span>
              orders@rjenterprise.in
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-light-surface border-b border-light-outline-variant sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-3 flex flex-wrap items-center justify-between gap-gutter-md">
          {/* Brand */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="flex items-center gap-3 shrink-0"
          >
            <div className="w-10 h-10 rounded bg-deep-navy flex items-center justify-center text-light-on-primary font-headline text-headline-sm">
              RJ
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-headline-sm text-deep-navy leading-tight whitespace-nowrap">
                RJ Enterprise
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant tracking-wide whitespace-nowrap">
                Patanjali Wholesale Distribution
              </span>
            </div>
          </a>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md hidden md:flex items-center">
            <div className="relative w-full flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-light-outline absolute left-3 text-title-md pointer-events-none"
              >
                search
              </span>
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Patanjali products..."
                aria-label="Search Patanjali products"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container pl-10 pr-4 py-2 text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:bg-light-surface focus:ring-1 focus:ring-light-primary"
              />
            </div>
          </form>

          {/* Header Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/account"
              onClick={(e) => {
                e.preventDefault();
                navigate('/account');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded border font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                route.page === 'account'
                  ? 'border-light-primary bg-light-surface-container text-light-primary'
                  : 'border-light-outline-variant bg-light-surface hover:bg-light-surface-container text-light-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                person
              </span>
              <span className="hidden sm:inline">My Account</span>
            </a>

            <a
              href="/cart"
              onClick={(e) => {
                e.preventDefault();
                navigate('/cart');
              }}
              aria-label={`Shopping Cart with ${cartCount} items`}
              className={`relative inline-flex items-center justify-center w-10 h-10 rounded border transition-colors duration-state-change shrink-0 ${
                route.page === 'cart'
                  ? 'border-light-secondary bg-light-secondary-container text-light-secondary'
                  : 'border-light-outline-variant bg-light-surface hover:bg-light-surface-container text-light-primary'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_cart
              </span>
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-light-secondary text-light-on-secondary"
              >
                <span className="text-label-md font-label tabular-nums">{cartCount}</span>
              </span>
            </a>

            <a
              href="/cart"
              onClick={(e) => {
                e.preventDefault();
                navigate('/cart');
              }}
              className="inline-flex items-center justify-center gap-2 bg-light-secondary hover:bg-accent-maroon text-light-on-secondary px-4 py-2.5 rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change"
            >
              <span>Place Bulk Order</span>
            </a>
          </div>
        </div>

        {/* Navigation Bar */}
        <nav aria-label="Primary" className="border-t border-light-outline-variant bg-light-surface">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex items-center gap-gutter-lg overflow-x-auto">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className={navLinkClass(route.page === 'home' && route.hash !== 'categories')}
            >
              Home
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                navigate('/about');
              }}
              className={navLinkClass(route.page === 'about')}
            >
              About Us
            </a>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                navigate('/products');
              }}
              className={navLinkClass(route.page === 'products' || route.page === 'product-details')}
            >
              Products
            </a>
            <a
              href="/#categories"
              onClick={(e) => {
                e.preventDefault();
                navigate('/#categories');
              }}
              className={navLinkClass(route.page === 'home' && route.hash === 'categories')}
            >
              Categories
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className={navLinkClass(route.page === 'contact')}
            >
              Contact Us
            </a>
          </div>
        </nav>
      </header>
    </>
  );
};
