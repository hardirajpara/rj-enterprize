import React, { useEffect, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, formatINR, getProductById } from '../data/catalog';

export const ProductDetailsPage: React.FC = () => {
  const { route, navigate, addToCart } = useStore();
  const product = getProductById(route.productId || '') || PRODUCTS[0];

  const [quantity, setQuantity] = useState<number>(product.moq);

  useEffect(() => {
    setQuantity(product.moq);
  }, [product.id, product.moq]);

  const similarProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(product.moq, prev - product.step));
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + product.step);
  };

  const handleQtyChange = (val: string) => {
    const parsed = parseInt(val, 10);
    if (Number.isNaN(parsed)) {
      setQuantity(product.moq);
    } else {
      setQuantity(Math.max(product.moq, parsed));
    }
  };

  const handleAddAndNavigate = () => {
    addToCart(product.id, quantity);
    navigate('/cart');
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-gutter-lg flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="hover:text-light-primary"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <a
          href="/products"
          onClick={(e) => {
            e.preventDefault();
            navigate('/products');
          }}
          className="hover:text-light-primary"
        >
          Products
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-light-on-surface font-medium">{product.name}</span>
      </nav>

      {/* Product Detail Card */}
      <section className="bg-light-surface border border-light-outline-variant rounded-md p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl mb-section">
        <div className="lg:col-span-5 bg-light-surface-container-low rounded-md border border-light-outline-variant overflow-hidden flex items-center justify-center">
          <ResilientImage
            src={product.image}
            alt={product.imageAlt}
            className="w-full h-96 object-cover"
          />
        </div>

        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label text-label-md text-light-primary bg-light-surface-container px-2.5 py-1 rounded-sm">
              {product.categoryLabel}
            </span>
            <span
              className={`font-label text-label-md px-2.5 py-1 rounded-sm ${
                product.stockStatus === 'In Stock'
                  ? 'text-on-success-container bg-success-container'
                  : 'text-on-warning-container bg-warning-container'
              }`}
            >
              {product.stockDetail}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant ml-auto">
              SKU: {product.sku}
            </span>
          </div>

          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
            {product.name}
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {product.description}
          </p>

          {/* Key Wholesale Attributes */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-md p-4 rounded-md bg-light-surface-container border border-light-outline-variant">
            <div>
              <span className="font-label text-label-md text-light-on-surface-variant block">
                Wholesale Price
              </span>
              <span className="font-headline text-headline-md text-deep-navy tabular-nums">
                {formatINR(product.price)}{' '}
                <span className="font-body text-body-sm text-light-on-surface-variant">/ unit</span>
              </span>
            </div>
            <div>
              <span className="font-label text-label-md text-light-on-surface-variant block">
                Pack Size / Weight
              </span>
              <span className="font-headline text-title-md text-light-on-surface">
                {product.caseDetail}
              </span>
            </div>
            <div>
              <span className="font-label text-label-md text-light-on-surface-variant block">
                Minimum Order Qty
              </span>
              <span className="inline-block mt-0.5 font-label text-label-md text-light-on-secondary-container bg-light-secondary-container px-2.5 py-0.5 rounded-sm tabular-nums">
                MOQ: {product.moq} units
              </span>
            </div>
          </div>

          {/* Quantity Selector + Add to Cart */}
          <div className="flex flex-wrap items-end gap-gutter-md pt-2">
            <div>
              <label
                htmlFor="detail-qty"
                className="font-label text-label-md text-light-on-surface block mb-1.5"
              >
                Order Quantity (Units)
              </label>
              <div className="inline-flex items-center border border-light-outline-variant rounded-sm bg-light-surface">
                <button
                  type="button"
                  onClick={handleDecrement}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center hover:bg-light-surface-container text-light-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md">remove</span>
                </button>
                <input
                  id="detail-qty"
                  type="number"
                  value={quantity}
                  min={product.moq}
                  step={product.step}
                  onChange={(e) => handleQtyChange(e.target.value)}
                  className="w-16 text-center border-0 border-x border-light-outline-variant py-2 font-headline text-title-md tabular-nums focus:outline-none focus:ring-0"
                />
                <button
                  type="button"
                  onClick={handleIncrement}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center hover:bg-light-surface-container text-light-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md">add</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddAndNavigate}
              className="inline-flex items-center justify-center gap-2 bg-light-secondary hover:bg-accent-maroon text-light-on-secondary px-4 py-2.5 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add_shopping_cart
              </span>
              <span>
                Add to Wholesale Cart —{' '}
                <span className="tabular-nums">{formatINR(quantity * product.price)}</span>
              </span>
            </button>
          </div>

          <p className="font-body text-body-sm text-light-on-surface-variant">
            Estimated line total excludes applicable GST. Final wholesale invoice is confirmed by RJ Enterprise upon order review.
          </p>
        </div>
      </section>

      {/* Similar Products */}
      <section>
        <div className="flex items-end justify-between gap-gutter-md mb-gutter-lg">
          <h2 className="font-headline text-headline-md text-deep-navy">
            Similar Wholesale Products
          </h2>
          <a
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              navigate('/products');
            }}
            className="font-label text-label-lg text-light-primary hover:text-light-secondary inline-flex items-center gap-1 whitespace-nowrap"
          >
            View All{' '}
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {similarProducts.map((sim) => (
            <article
              key={sim.id}
              className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full"
            >
              <a
                href={`/product/${sim.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/product/${sim.id}`);
                }}
                className="bg-light-surface-container-low h-44 border-b border-light-outline-variant overflow-hidden block"
              >
                <ResilientImage
                  src={sim.image}
                  alt={sim.imageAlt}
                  className="w-full h-full object-cover"
                />
              </a>
              <div className="p-4 flex flex-col gap-1.5 flex-1">
                <span className="font-label text-label-md text-light-primary">
                  {sim.shortCategory}
                </span>
                <a
                  href={`/product/${sim.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/product/${sim.id}`);
                  }}
                  className="font-headline text-title-md text-light-on-surface hover:text-light-primary"
                >
                  {sim.name}
                </a>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Pack Size: {sim.packSize}
                </p>
                <div className="pt-2 mt-auto flex items-baseline justify-between">
                  <span className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                    {formatINR(sim.price)}
                  </span>
                  <span className="font-label text-label-md text-light-on-secondary-container bg-light-secondary-container px-2 py-0.5 rounded-sm tabular-nums">
                    MOQ: {sim.moq}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};
