import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram } from 'lucide-react';
import {
  CATEGORIES,
  INSTAGRAM_GALLERY,
  MEDIA,
  PRODUCTS,
  TESTIMONIALS,
} from '../data/products';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import EditorialImage from '../components/EditorialImage';
import { useToast } from '../context/ToastContext';

export default function HomePage() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const { showToast } = useToast();

  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  const trendingNow = PRODUCTS.filter((p) => p.isTrending).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      showToast('Please enter a valid email address.', 'warning');
      return;
    }
    setNewsletterDone(true);
    setNewsletterEmail('');
    showToast('Subscribed to ÉLORA Private Dispatch (demo).');
  };

  return (
    <div className="bg-[#F8F5F0]">
      {/* 1. Editorial Hero Section */}
      <section className="relative min-h-[78vh] lg:min-h-[84vh] w-full flex items-end overflow-hidden bg-[#241E19]">
        <img
          src={MEDIA.hero}
          alt="ÉLORA woman in flowing ivory champagne silk maxi dress inside a sunlit limestone villa"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[56%_20%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/30 to-[#171717]/10"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-28">
          <div className="max-w-xl animate-fade-slide-up">
            <p className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#E4D5BF] mb-4">
              Elegance Begins With You.
            </p>
            <h1 className="font-serif-display text-[clamp(2.6rem,5.4vw,4.75rem)] leading-[1.03] font-normal text-[#F8F5F0] tracking-[-0.01em]">
              Style That Speaks Elegance.
            </h1>
            <p className="mt-5 text-[15px] sm:text-base text-[#EFE9DF]/90 leading-relaxed max-w-md">
              Discover timeless fashion designed for the modern woman.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="h-12 px-8 bg-[#F8F5F0] hover:bg-white text-[#171717] text-xs tracking-[0.14em] uppercase font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                Shop Now
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/shop?tag=new"
                className="h-12 px-8 border border-[#F8F5F0]/75 hover:border-white hover:bg-white/10 text-[#F8F5F0] text-xs tracking-[0.14em] uppercase font-medium inline-flex items-center transition-colors whitespace-nowrap shrink-0"
              >
                Explore Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop By Category */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#E4DDD2]">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
              Curated Wardrobe
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] text-[#171717] leading-tight">
              Shop By Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs tracking-[0.12em] uppercase text-[#171717] hover:text-[#B08D57] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            View All Pieces
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/shop?category=${category.slug}`}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EFE9E0]">
                <EditorialImage
                  src={category.image.src}
                  alt={category.image.alt}
                  objectPosition={category.image.objectPosition}
                  className="w-full h-full group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#171717]/65 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between">
                  <span className="font-serif-display text-2xl text-[#F8F5F0]">
                    {category.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#F8F5F0] -translate-x-1 opacity-80 group-hover:translate-x-0 group-hover:opacity-100 transition-all" strokeWidth={1.4} />
                </div>
              </div>
              <p className="mt-2.5 text-xs text-[#665F57] leading-relaxed">
                {category.shortDescription}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. New Arrivals */}
      <section className="bg-white border-y border-[#EAE3D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
                Winter Edit
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] text-[#171717]">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/shop?tag=new"
              className="text-xs tracking-[0.12em] uppercase text-[#171717] hover:text-[#B08D57] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              Shop New Arrivals
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Seasonal Editorial Collection Banner */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#171717] text-[#F8F5F0]">
          <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[540px]">
            <EditorialImage
              src={MEDIA.occasion}
              alt="ÉLORA Autumn-Winter Evening Wear espresso velvet gown"
              objectPosition="center 16%"
              className="w-full h-full"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B08D57] mb-4">
              Seasonal Capsule
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-[#F8F5F0]">
              The Midnight Atelier &amp; Silk Festive Edit
            </h2>
            <p className="mt-5 text-sm sm:text-[15px] text-[#CFC7BC] leading-relaxed max-w-md">
              Sculptural micro-velvet evening gowns alongside handwoven ivory Banarasi silk
              drapes. Designed to move gracefully from candlelit receptions to intimate festive
              gatherings.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop?category=occasion-wear"
                className="h-11 px-7 bg-[#B08D57] hover:bg-[#9B7A47] text-white text-xs tracking-[0.12em] uppercase font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                Explore Occasion Wear
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/shop?category=ethnic-wear"
                className="h-11 px-7 border border-[#4E4841] hover:border-[#D8C8B5] text-[#F8F5F0] text-xs tracking-[0.12em] uppercase inline-flex items-center transition-colors whitespace-nowrap shrink-0"
              >
                View Ethnic Edit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Trending Now */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 lg:pb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4DDD2] mb-10">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
              In The Spotlight
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] text-[#171717]">
              Trending Now
            </h2>
          </div>
          <Link
            to="/shop?tag=trending"
            className="text-xs tracking-[0.12em] uppercase text-[#171717] hover:text-[#B08D57] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            View Trending
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {trendingNow.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      {/* 6. Best Sellers */}
      <section className="bg-white border-y border-[#EAE3D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
                Most Loved Signatures
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] text-[#171717]">
                Best Sellers
              </h2>
            </div>
            <Link
              to="/shop?tag=bestseller"
              className="text-xs tracking-[0.12em] uppercase text-[#171717] hover:text-[#B08D57] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              Shop Best Sellers
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
            Words From Our Patrons
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#171717]">
            Worn With Quiet Confidence
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="bg-white border border-[#E4DDD2] p-7 sm:p-8 flex flex-col justify-between"
            >
              <blockquote className="font-serif-display text-xl sm:text-[22px] leading-snug text-[#171717]">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-[#EAE3D8]">
                <p className="text-sm font-medium text-[#171717]">
                  {item.name}
                  <span className="mx-1.5 text-[#B08D57]" aria-hidden="true">·</span>
                  <span className="font-normal text-[#665F57]">{item.city}</span>
                </p>
                <p className="mt-1 text-xs text-[#665F57]">{item.purchased}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 8. Newsletter Subscription */}
      <section className="bg-[#EFE9E0] border-y border-[#E4DDD2]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 lg:py-20 text-center">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#8F6F3E] mb-3">
            The Private List
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#171717]">
            Receive Seasonal Edits First
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#554E46] max-w-md mx-auto">
            Join for quiet updates on new silk weaves, private styling previews, and 10% off your
            first demo order with code <span className="font-medium text-[#171717]">ELORA10</span>.
          </p>

          {newsletterDone ? (
            <div className="mt-8 inline-block bg-white border border-[#D8C8B5] px-6 py-4 text-sm text-[#171717]">
              Thank you — you’re on the ÉLORA Private List (frontend demo).
            </div>
          ) : (
            <form
              onSubmit={handleNewsletter}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="flex-1 h-12 px-4 bg-white border border-[#D8C8B5] text-sm text-[#171717] placeholder:text-[#8E867C] focus:outline-none focus:border-[#171717]"
              />
              <button
                type="submit"
                className="h-12 px-8 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.14em] uppercase font-medium transition-colors whitespace-nowrap shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 9. Instagram-Inspired Fashion Gallery */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
              @elora.atelier
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#171717]">
              Styled by ÉLORA
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs tracking-[0.12em] uppercase text-[#171717] hover:text-[#B08D57] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-3.5 h-3.5" strokeWidth={1.6} />
            Follow Journal
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTAGRAM_GALLERY.map((shot) => (
            <Link
              key={shot.id}
              to={shot.link}
              className="group relative aspect-[3/4] overflow-hidden bg-[#EFE9E0] block"
            >
              <EditorialImage
                src={shot.src}
                alt={shot.alt}
                objectPosition={shot.objectPosition}
                className="w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-[#171717]/0 group-hover:bg-[#171717]/45 transition-colors duration-300 flex items-end p-3">
                <span className="text-[11px] text-[#F8F5F0] opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-snug">
                  {shot.caption}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
