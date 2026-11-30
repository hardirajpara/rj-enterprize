import React from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import {
  CATEGORIES,
  HERO_BANNER_IMAGE,
  PRODUCTS,
  WAREHOUSE_IMAGE,
  formatINR,
} from '../data/catalog';

export const HomePage: React.FC = () => {
  const { navigate, addToCart } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.featuredOnHome);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="w-full bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden">
          <ResilientImage
            src={HERO_BANNER_IMAGE}
            alt="Patanjali food, Ayurvedic, and personal care products arranged for wholesale supply"
            className="w-full h-72 sm:h-96 lg:h-[520px] object-cover"
          />
        </div>

        {/* Hero Content Below Image */}
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-md">Direct Patanjali Wholesale Supply</span>
              </div>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-navy text-balance">
                Your Trusted Wholesale Partner for Patanjali Products
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Bringing quality Patanjali products closer to retailers. Explore our wide product range and order conveniently with RJ Enterprise.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <a
                  href="/products"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/products');
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-primary-blue text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
                >
                  <span>Explore Products</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
                <a
                  href="/cart"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/cart');
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-light-secondary hover:bg-accent-maroon text-light-on-secondary px-4 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
                >
                  <span>Place Bulk Order</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-gutter-md bg-light-surface-container border border-light-outline-variant rounded-md p-6">
              <div>
                <p className="font-headline text-headline-md text-deep-navy tabular-nums">350+</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">Patanjali SKUs</p>
              </div>
              <div>
                <p className="font-headline text-headline-md text-deep-navy tabular-nums">6</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">Core Categories</p>
              </div>
              <div>
                <p className="font-headline text-headline-md text-deep-navy">24–48 hrs</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">Order Dispatch</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Highlights */}
      <section className="bg-light-background py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          <article className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex flex-col gap-3 h-full">
            <div className="w-10 h-10 rounded bg-light-surface-container flex items-center justify-center text-light-primary">
              <span className="material-symbols-outlined" aria-hidden="true">
                inventory_2
              </span>
            </div>
            <h2 className="font-headline text-title-md text-light-on-surface">Wide Product Range</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Complete Patanjali catalog across food, Ayurvedic, personal care, and home essentials.
            </p>
          </article>

          <article className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex flex-col gap-3 h-full">
            <div className="w-10 h-10 rounded bg-light-surface-container flex items-center justify-center text-light-primary">
              <span className="material-symbols-outlined" aria-hidden="true">
                local_shipping
              </span>
            </div>
            <h2 className="font-headline text-title-md text-light-on-surface">Reliable Wholesale Supply</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Consistent stock availability and timely dispatch for grocery stores and supermarkets.
            </p>
          </article>

          <article className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex flex-col gap-3 h-full">
            <div className="w-10 h-10 rounded bg-light-surface-container flex items-center justify-center text-light-secondary">
              <span className="material-symbols-outlined" aria-hidden="true">
                fact_check
              </span>
            </div>
            <h2 className="font-headline text-title-md text-light-on-surface">Easy Bulk Ordering</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Clear MOQ quantities, wholesale unit pricing, and fast online order submission.
            </p>
          </article>

          <article className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex flex-col gap-3 h-full">
            <div className="w-10 h-10 rounded bg-light-surface-container flex items-center justify-center text-light-primary">
              <span className="material-symbols-outlined" aria-hidden="true">
                handshake
              </span>
            </div>
            <h2 className="font-headline text-title-md text-light-on-surface">Trusted Distribution Partner</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Dedicated retailer support for medical stores, general stores, and regional resellers.
            </p>
          </article>
        </div>
      </section>

      {/* Shop by Categories */}
      <section id="categories" className="bg-light-surface py-section border-t border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
                Shop by Categories
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                Browse wholesale Patanjali lines organized for retail shelf replenishment.
              </p>
            </div>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                navigate('/products');
              }}
              className="font-label text-label-lg text-light-primary hover:text-light-secondary inline-flex items-center gap-1 whitespace-nowrap transition-colors duration-state-change"
            >
              View Full Catalog
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {CATEGORIES.map((cat) => (
              <a
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/products?category=${cat.slug}`);
                }}
                className="bg-light-surface border border-light-outline-variant hover:border-light-primary rounded-md overflow-hidden flex flex-col h-full transition-colors duration-state-change group"
              >
                <ResilientImage
                  src={cat.image}
                  alt={cat.imageAlt}
                  className="w-full h-48 object-cover border-b border-light-outline-variant"
                />
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors">
                    {cat.homeTitle}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                    {cat.description}
                  </p>
                  <span className="font-label text-label-lg text-light-secondary inline-flex items-center gap-1 pt-2">
                    Explore Products{' '}
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-light-background py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
                Featured Wholesale Products
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                High-demand Patanjali SKUs with transparent wholesale pricing and MOQ.
              </p>
            </div>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                navigate('/products');
              }}
              className="font-label text-label-lg text-light-primary hover:text-light-secondary inline-flex items-center gap-1 whitespace-nowrap transition-colors duration-state-change"
            >
              Browse All Products
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full"
              >
                <a
                  href={`/product/${product.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/product/${product.id}`);
                  }}
                  className="bg-light-surface-container-low h-52 flex items-center justify-center border-b border-light-outline-variant overflow-hidden shrink-0"
                >
                  <ResilientImage
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </a>
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md text-light-primary">
                      {product.shortCategory}
                    </span>
                    <span
                      className={`font-label text-label-md px-2 py-0.5 rounded-sm ${
                        product.stockStatus === 'In Stock'
                          ? 'text-on-success-container bg-success-container'
                          : 'text-on-warning-container bg-warning-container'
                      }`}
                    >
                      {product.stockStatus}
                    </span>
                  </div>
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
                    Pack Size: {product.packSize}
                  </p>
                  <div className="pt-2 border-t border-light-outline-variant flex items-baseline justify-between gap-2 mt-auto">
                    <div>
                      <span className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                        {formatINR(product.price)}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {' '}
                        / unit
                      </span>
                    </div>
                    <span className="font-label text-label-md text-light-on-secondary-container bg-light-secondary-container px-2 py-0.5 rounded-sm tabular-nums">
                      MOQ: {product.moq}
                    </span>
                  </div>
                </div>
                <footer className="p-4 pt-0">
                  <button
                    type="button"
                    onClick={() => addToCart(product.id)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-primary-blue text-light-on-primary px-4 py-2 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      add_shopping_cart
                    </span>
                    <span>Add to Cart</span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose RJ Enterprise */}
      <section className="bg-soft-cream py-section border-t border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy text-balance">
              Why Choose RJ Enterprise?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant mt-3 text-pretty">
              Built specifically for retail store owners, supermarket buyers, and Ayurvedic medical outlets seeking dependable wholesale fulfillment.
            </p>
            <div className="mt-6 rounded-md overflow-hidden border border-light-outline-variant">
              <ResilientImage
                src={WAREHOUSE_IMAGE}
                alt="RJ Enterprise wholesale distribution warehouse"
                className="w-full h-56 object-cover"
                fallbackIcon="warehouse"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex items-start gap-3">
              <span className="material-symbols-outlined text-light-secondary mt-0.5" aria-hidden="true">
                check_circle
              </span>
              <div>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Wide Range of Patanjali Products
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  Stock all fast-moving grocery, Ayurvedic, and personal care lines from one distributor.
                </p>
              </div>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex items-start gap-3">
              <span className="material-symbols-outlined text-light-secondary mt-0.5" aria-hidden="true">
                check_circle
              </span>
              <div>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Convenient Wholesale Ordering
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  Browse pack sizes, check MOQ requirements, and submit bulk orders in minutes.
                </p>
              </div>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex items-start gap-3">
              <span className="material-symbols-outlined text-light-secondary mt-0.5" aria-hidden="true">
                check_circle
              </span>
              <div>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Reliable Product Supply
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  Consistent inventory levels and direct sourcing to keep your shelves stocked.
                </p>
              </div>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex items-start gap-3">
              <span className="material-symbols-outlined text-light-secondary mt-0.5" aria-hidden="true">
                check_circle
              </span>
              <div>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Retailer-Focused Service
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  Dedicated coordination via phone and WhatsApp for every wholesale enquiry.
                </p>
              </div>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-5 flex items-start gap-3 sm:col-span-2">
              <span className="material-symbols-outlined text-light-secondary mt-0.5" aria-hidden="true">
                check_circle
              </span>
              <div>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Easy Order Management
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  Clear reference numbers, GST billing support, and repeat-order convenience for registered retailers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale Ordering Process */}
      <section className="bg-light-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
              Wholesale Ordering Process
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2">
              Four straightforward steps from product selection to store delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <div className="bg-light-surface-container border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded bg-deep-navy text-light-on-primary font-headline text-title-md flex items-center justify-center tabular-nums">
                  1
                </span>
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  search
                </span>
              </div>
              <h3 className="font-headline text-title-md text-light-on-surface">Browse Products</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Explore categories, pack sizes, and wholesale pricing across our Patanjali catalog.
              </p>
            </div>

            <div className="bg-light-surface-container border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded bg-deep-navy text-light-on-primary font-headline text-title-md flex items-center justify-center tabular-nums">
                  2
                </span>
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  add_shopping_cart
                </span>
              </div>
              <h3 className="font-headline text-title-md text-light-on-surface">Add Products to Cart</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Select bulk quantities meeting the minimum order quantity for each item.
              </p>
            </div>

            <div className="bg-light-surface-container border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded bg-deep-navy text-light-on-primary font-headline text-title-md flex items-center justify-center tabular-nums">
                  3
                </span>
                <span className="material-symbols-outlined text-light-secondary" aria-hidden="true">
                  assignment_turned_in
                </span>
              </div>
              <h3 className="font-headline text-title-md text-light-on-surface">
                Submit Your Wholesale Order
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Enter your shop details and delivery address to submit your wholesale request.
              </p>
            </div>

            <div className="bg-light-surface-container border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded bg-deep-maroon text-light-on-secondary font-headline text-title-md flex items-center justify-center tabular-nums">
                  4
                </span>
                <span className="material-symbols-outlined text-light-secondary" aria-hidden="true">
                  local_shipping
                </span>
              </div>
              <h3 className="font-headline text-title-md text-light-on-surface">
                Get Order Confirmation and Delivery
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Receive an order reference number and timely dispatch from our warehouse.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="bg-primary-blue text-light-on-primary py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-light-on-primary">
              Looking for a Reliable Wholesale Partner?
            </h2>
            <p className="font-body text-body-lg text-light-on-primary mt-1">
              Connect with RJ Enterprise and simplify your Patanjali product purchasing.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigate('/contact');
            }}
            className="shrink-0 inline-flex items-center justify-center gap-2 bg-light-secondary hover:bg-accent-maroon text-light-on-secondary px-4 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
          >
            <span>Contact Our Team</span>
          </a>
        </div>
      </section>
    </>
  );
};
