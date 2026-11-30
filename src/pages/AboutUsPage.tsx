import React from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import { WAREHOUSE_IMAGE } from '../data/catalog';

export const AboutUsPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <>
      {/* Page Header */}
      <section className="bg-light-surface border-b border-light-outline-variant py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-navy text-balance">
              About RJ Enterprise
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              RJ Enterprise is a wholesale distribution business dedicated to supplying a wide range of Patanjali products to retailers and businesses. We focus on making product purchasing convenient, reliable, and accessible for our retail partners.
            </p>
            <div className="flex flex-wrap gap-gutter-md pt-2">
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/products');
                }}
                className="inline-flex items-center gap-2 bg-light-primary hover:bg-primary-blue text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
              >
                Explore Catalog
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className="inline-flex items-center gap-2 border border-light-outline-variant bg-light-surface hover:bg-light-surface-container text-light-primary px-5 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
              >
                Connect With Us
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant">
              <ResilientImage
                src={WAREHOUSE_IMAGE}
                alt="RJ Enterprise wholesale warehouse and distribution racks"
                className="w-full h-72 lg:h-80 object-cover"
                fallbackIcon="warehouse"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are & What We Do */}
      <section className="bg-light-background py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <article className="bg-light-surface border border-light-outline-variant rounded-md p-8 flex flex-col gap-4">
            <div className="w-11 h-11 rounded bg-light-surface-container flex items-center justify-center text-light-primary">
              <span className="material-symbols-outlined" aria-hidden="true">
                business
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-deep-navy">Who We Are</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              RJ Enterprise operates as a focused B2B wholesale distributor sourcing directly from Patanjali. We bridge the gap between wholesale inventory and local retail shelves—serving grocery stores, supermarkets, Ayurvedic and medical stores, cosmetic shops, and regional resellers.
            </p>
          </article>

          <article className="bg-light-surface border border-light-outline-variant rounded-md p-8 flex flex-col gap-4">
            <div className="w-11 h-11 rounded bg-light-surface-container flex items-center justify-center text-light-secondary">
              <span className="material-symbols-outlined" aria-hidden="true">
                local_shipping
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-deep-navy">What We Do</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              We maintain stocked inventory across six core Patanjali categories—Food &amp; Grocery, Ayurvedic Products, Cosmetics &amp; Personal Care, Health &amp; Wellness, Beverages, and Home Care—so retailers can consolidate their wholesale purchasing through one dependable order workflow.
            </p>
          </article>
        </div>
      </section>

      {/* Our Mission & Our Vision */}
      <section className="bg-soft-cream py-section border-t border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-8 flex flex-col gap-3">
            <span className="font-label text-label-md text-light-secondary tracking-wide">
              Our Mission
            </span>
            <h2 className="font-headline text-headline-md text-deep-navy">
              Simplifying Wholesale Replenishment
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              To give every retail partner—from neighborhood general stores to multi-aisle supermarkets—clear wholesale pricing, dependable stock availability, and a straightforward bulk ordering process.
            </p>
          </div>

          <div className="bg-light-surface border border-light-outline-variant rounded-md p-8 flex flex-col gap-3">
            <span className="font-label text-label-md text-light-primary tracking-wide">
              Our Vision
            </span>
            <h2 className="font-headline text-headline-md text-deep-navy">
              Long-Term Retail Partnerships
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              To be the most trusted regional wholesale distribution partner for Patanjali products, recognized for transparent communication, consistent supply, and responsive support for growing retail businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Why Retailers Choose Us */}
      <section className="bg-light-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="max-w-2xl mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
              Why Retailers Choose Us
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2">
              Designed around the day-to-day purchasing needs of retail store buyers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <div className="border border-light-outline-variant rounded-md p-6 flex flex-col gap-2">
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                storefront
              </span>
              <h3 className="font-headline text-title-md text-light-on-surface">
                Grocery &amp; Supermarkets
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                High-turnover food staples, ghee, honey, and home care packs ready for shelf restocking.
              </p>
            </div>
            <div className="border border-light-outline-variant rounded-md p-6 flex flex-col gap-2">
              <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                medical_services
              </span>
              <h3 className="font-headline text-title-md text-light-on-surface">
                Medical &amp; Ayurvedic Stores
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Authentic Ayurvedic formulations, herbal juices, and wellness supplements with clear batch supply.
              </p>
            </div>
            <div className="border border-light-outline-variant rounded-md p-6 flex flex-col gap-2">
              <span className="material-symbols-outlined text-light-secondary" aria-hidden="true">
                inventory
              </span>
              <h3 className="font-headline text-title-md text-light-on-surface">
                Clear MOQ &amp; Wholesale Rates
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Upfront unit pricing and minimum order quantities so buyers can plan margins accurately.
              </p>
            </div>
            <div className="border border-light-outline-variant rounded-md p-6 flex flex-col gap-2">
              <span className="material-symbols-outlined text-light-secondary" aria-hidden="true">
                support_agent
              </span>
              <h3 className="font-headline text-title-md text-light-on-surface">
                Direct Team Coordination
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Responsive order confirmation and dispatch updates via phone and WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
