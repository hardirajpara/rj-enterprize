import React, { useEffect, useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, CategorySlug, PRODUCTS, formatINR } from '../data/catalog';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'moq-asc';
type PriceRange = 'all' | 'under-150' | '150-350' | 'above-350';

export const ProductsPage: React.FC = () => {
  const { route, navigate, addToCart } = useStore();

  const [search, setSearch] = useState(route.query || '');
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>(route.category || 'all');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    if (route.category) {
      setSelectedCategory(route.category);
    }
    if (route.query !== undefined) {
      setSearch(route.query);
    }
  }, [route.category, route.query]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = PRODUCTS.filter((item) => {
      if (q) {
        const hay = `${item.name} ${item.packSize} ${item.categoryLabel} ${item.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (selectedCategory !== 'all' && item.categorySlug !== selectedCategory) {
        return false;
      }
      if (priceRange === 'under-150' && item.price >= 150) return false;
      if (priceRange === '150-350' && (item.price < 150 || item.price > 350)) return false;
      if (priceRange === 'above-350' && item.price <= 350) return false;
      return true;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'moq-asc') sorted.sort((a, b) => a.moq - b.moq);
    return sorted;
  }, [search, selectedCategory, priceRange, sortBy]);

  const handleReset = () => {
    setSearch('');
    setSelectedCategory('all');
    setPriceRange('all');
    setSortBy('featured');
    navigate('/products');
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
      {/* Catalog Header & Toolbar */}
      <div className="flex flex-col gap-gutter-md mb-gutter-lg">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
              Patanjali Wholesale Product Catalog
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Filter by category, search SKUs, and add bulk quantities to your wholesale cart.
            </p>
          </div>
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            Showing {filteredProducts.length} of {PRODUCTS.length} wholesale items
          </span>
        </div>

        {/* Search, Sort, View Toggle Bar */}
        <div className="bg-light-surface border border-light-outline-variant rounded-md p-4 flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="relative flex-1 min-w-[220px] max-w-md flex items-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-light-outline absolute left-3 text-title-md pointer-events-none"
            >
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter products by name or pack size..."
              aria-label="Filter products by name or pack size"
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container pl-10 pr-3 py-2 text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:bg-light-surface focus:ring-1 focus:ring-light-primary"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-sm border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="featured">Featured Wholesale</option>
                <option value="price-asc">Wholesale Price: Low to High</option>
                <option value="price-desc">Wholesale Price: High to Low</option>
                <option value="moq-asc">MOQ: Lowest First</option>
              </select>
            </label>

            <div className="flex items-center border border-light-outline-variant rounded-sm overflow-hidden">
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 inline-flex items-center justify-center cursor-pointer transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-title-md">grid_view</span>
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                className={`px-3 py-2 inline-flex items-center justify-center cursor-pointer transition-colors ${
                  viewMode === 'list'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-title-md">view_list</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Filters + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-3 bg-light-surface border border-light-outline-variant rounded-md p-5 flex flex-col gap-6">
          <div>
            <h2 className="font-headline text-title-md text-deep-navy mb-3">Categories</h2>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="radio"
                  name="cat"
                  value="all"
                  checked={selectedCategory === 'all'}
                  onChange={() => setSelectedCategory('all')}
                  className="accent-light-secondary focus:ring-light-secondary"
                />
                <span className="font-body text-body-md text-light-on-surface">All Categories</span>
              </label>
              {CATEGORIES.map((cat) => (
                <label key={cat.slug} className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="radio"
                    name="cat"
                    value={cat.slug}
                    checked={selectedCategory === cat.slug}
                    onChange={() => setSelectedCategory(cat.slug)}
                    className="accent-light-secondary focus:ring-light-secondary"
                  />
                  <span className="font-body text-body-md text-light-on-surface">{cat.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-light-outline-variant">
            <h2 className="font-headline text-title-md text-deep-navy mb-3">
              Wholesale Price Range
            </h2>
            <div className="flex flex-col gap-2">
              {[
                { value: 'all', label: 'All Prices' },
                { value: 'under-150', label: 'Under ₹150 / unit' },
                { value: '150-350', label: '₹150 – ₹350 / unit' },
                { value: 'above-350', label: 'Above ₹350 / unit' },
              ].map((opt) => (
                <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="radio"
                    name="price"
                    value={opt.value}
                    checked={priceRange === opt.value}
                    onChange={() => setPriceRange(opt.value as PriceRange)}
                    className="accent-light-secondary focus:ring-light-secondary"
                  />
                  <span className="font-body text-body-md text-light-on-surface">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="w-full py-2 px-4 rounded border border-light-outline-variant bg-light-surface-container hover:bg-light-surface-container-high font-label text-label-md text-light-primary transition-colors duration-state-change cursor-pointer"
          >
            Reset Filters
          </button>
        </aside>

        {/* Product Grid / List */}
        <section className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-10 text-center flex flex-col items-center gap-3">
              <span className="material-symbols-outlined text-headline-lg text-light-outline" aria-hidden="true">
                inventory_2
              </span>
              <h2 className="font-headline text-headline-sm text-deep-navy">
                No Wholesale Products Found
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                No items match your active search or category filters. Reset filters to view all 8 featured Patanjali wholesale SKUs.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 inline-flex items-center gap-2 bg-light-primary hover:bg-primary-blue text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter-lg items-stretch">
              {filteredProducts.map((product) => (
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
                    className="bg-light-surface-container-low h-48 flex items-center justify-center border-b border-light-outline-variant overflow-hidden shrink-0"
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
                        Patanjali • {product.shortCategory}
                      </span>
                      <span
                        className={`font-label text-label-md px-2 py-0.5 rounded-sm shrink-0 ${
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
          ) : (
            <div className="grid grid-cols-1 gap-gutter-md">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col sm:flex-row items-stretch"
                >
                  <a
                    href={`/product/${product.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/product/${product.id}`);
                    }}
                    className="bg-light-surface-container-low sm:w-48 h-44 sm:h-auto flex items-center justify-center border-b sm:border-b-0 sm:border-r border-light-outline-variant overflow-hidden shrink-0"
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </a>
                  <div className="p-5 flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-label text-label-md text-light-primary">
                          Patanjali • {product.shortCategory}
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
                        className="font-headline text-headline-sm text-light-on-surface hover:text-light-primary"
                      >
                        {product.name}
                      </a>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Pack Size: {product.packSize} · SKU: {product.sku}
                      </p>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                      <div className="flex items-center gap-3">
                        <div>
                          <span className="font-headline text-headline-sm text-deep-navy tabular-nums">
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
                      <button
                        type="button"
                        onClick={() => addToCart(product.id)}
                        className="inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-primary-blue text-light-on-primary px-4 py-2 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          add_shopping_cart
                        </span>
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
