import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Truck } from 'lucide-react';
import {
  INSTAGRAM_GALLERY,
  MEDIA,
  PRODUCTS,
  TESTIMONIALS,
} from '../data/products';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import EditorialImage from '../components/EditorialImage';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { smoothScrollToHash } from '../components/ScrollToTop';
import {
  WHATSAPP_MESSAGES,
  buildCategoryWhatsAppUrl,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { useToast } from '../context/ToastContext';

const SEQUENTIAL_CATEGORIES = [
  {
    slug: 'dresses',
    to: '/shop?category=dresses',
    badge: '01 / ARCHIVAL',
    collectionCode: 'ELR-CAT-01',
    name: 'Dresses',
    subtitle: 'Flowing Silhouettes',
    image: MEDIA.dresses,
    alt: 'ÉLORA champagne satin slip midi dress editorial portrait',
    objectPosition: 'center 14%',
  },
  {
    slug: 'tops',
    to: '/collections/tops',
    badge: '02 / SILK ESSENTIALS',
    collectionCode: 'ELR-CAT-02',
    name: 'Tops',
    subtitle: 'Luxury Blouses',
    image: MEDIA.tops,
    alt: 'ÉLORA cream mulberry silk tie-neck blouse portrait',
    objectPosition: 'center 14%',
  },
  {
    slug: 'sarees',
    to: '/collections/sarees',
    badge: '03 / HERITAGE',
    collectionCode: 'ELR-CAT-03',
    name: 'Sarees',
    subtitle: 'Heritage Ethnic Wear',
    image: MEDIA.ethnic,
    alt: 'ÉLORA ivory and gold handwoven silk saree',
    objectPosition: 'center 16%',
  },
  {
    slug: 'western-wear',
    to: '/shop?category=western-wear',
    badge: '04 / CONTEMPORARY',
    collectionCode: 'ELR-CAT-04',
    name: 'Western Wear',
    subtitle: 'Tailored Luxury',
    image: MEDIA.western,
    alt: 'ÉLORA taupe linen blazer and wide-leg trouser suit',
    objectPosition: 'center 14%',
  },
  {
    slug: 'occasion-wear',
    to: '/shop?category=occasion-wear',
    badge: '05 / CELEBRATION',
    collectionCode: 'ELR-CAT-05',
    name: 'Occasion Wear',
    subtitle: 'Evening & Festive',
    image: MEDIA.occasion,
    alt: 'ÉLORA deep espresso-black velvet evening gown',
    objectPosition: 'center 14%',
  },
] as const;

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
      <section
        id="home"
        className="scroll-mt-16 lg:scroll-mt-[72px] relative w-full overflow-hidden bg-gradient-to-br from-[#1f2630] via-[#222933] to-[#1a2029]"
      >
        {/* Subtle ambient champagne glow behind typography */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#B08D57]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* Left Text Column */}
            <div className="lg:col-span-6 xl:col-span-6 relative z-20 animate-fade-slide-up">
              <p className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#DEC599] mb-4">
                <span className="w-6 h-[1px] bg-[#C8A66E]" aria-hidden="true" />
                <span>Elegant Begins With You • WhatsApp Ordering Now Live</span>
              </p>

              <h1 className="font-serif-display text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.02] font-normal text-[#F8F5F0] tracking-[0.01em] uppercase">
                Style That
                <br />
                Speaks{' '}
                <span className="text-[#DFC496] italic font-normal">
                  Elegance.
                </span>
              </h1>

              <p className="mt-5 text-[14px] sm:text-[15px] text-[#D7DCE2]/88 leading-relaxed max-w-lg">
                A curation of fluid mulberry silks, intricate heritage sarees, and contemporary
                western ensembles crafted for the modern woman.
              </p>

              {/* CTA Row */}
              <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-3.5">
                <Link
                  to="/shop"
                  className="h-11 sm:h-12 px-6 sm:px-7 bg-[#F5EFE4] hover:bg-white text-[#1F2630] text-[11px] sm:text-xs tracking-[0.14em] uppercase font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  Shop The Collection
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 sm:h-12 px-5 sm:px-6 bg-[#25D366]/14 hover:bg-[#25D366]/24 backdrop-blur-sm border border-[#34D399]/50 hover:border-[#4ADE80]/80 text-[#EAFBF0] text-[11px] sm:text-xs tracking-[0.12em] uppercase font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#4ADE80] shrink-0" />
                  Order Directly on WhatsApp
                </a>

                <a
                  href="#gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothScrollToHash('#gallery');
                  }}
                  className="py-2 px-1 text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#DFC496] hover:text-[#F8F5F0] underline underline-offset-8 decoration-[#DFC496]/60 hover:decoration-[#F8F5F0] transition-colors whitespace-nowrap shrink-0"
                >
                  View Lookbook
                </a>
              </div>

              {/* Trust Strip */}
              <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-[#CBD2DA]">
                <span className="inline-flex items-center gap-2">
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                  <span>Quick 1-Click WhatsApp Ordering</span>
                </span>
                <span className="hidden sm:inline text-white/25" aria-hidden="true">|</span>
                <span className="inline-flex items-center gap-2">
                  <Truck className="w-3.5 h-3.5 text-[#DFC496] shrink-0" strokeWidth={1.6} />
                  <span>Free Shipping across India on orders above ₹3,999</span>
                </span>
              </div>
            </div>

            {/* Right Visual Showcase: 2 Distinct Outfits */}
            <div className="lg:col-span-6 xl:col-span-6 relative">
              <div className="relative flex justify-end lg:pl-16 xl:pl-24">
                {/* Main Large Image: Intricate Stonework Heritage Silk Saree */}
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.sareeEdit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ethnic Edit: Stonework Sarees — Order on WhatsApp"
                  className="group relative block w-full sm:w-[82%] lg:w-full aspect-[4/5] max-h-[560px] lg:max-h-[580px] overflow-hidden bg-[#2A231E] shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-white/10"
                >
                  <img
                    src={MEDIA.heroSaree}
                    alt="Model wearing an intricate teal and maroon stone-work heritage silk saree against an ornate sandstone architectural backdrop"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[center_14%] group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                  {/* Clean gradient fade from left slate panel into saree imagery */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-32 bg-gradient-to-r from-[#222933]/75 via-[#222933]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#151A21]/80 via-[#151A21]/25 to-transparent"
                    aria-hidden="true"
                  />
                  {/* Dark Frosted Overlay Badge */}
                  <div className="absolute top-3 left-3 right-3 sm:top-auto sm:bottom-3.5 sm:left-auto sm:right-3.5 sm:max-w-[330px] flex items-center gap-2 px-3 sm:px-3.5 py-2 bg-[#161B22]/80 backdrop-blur-md border border-white/15 group-hover:border-[#4ADE80]/60 transition-colors">
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                    <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.1em] uppercase text-[#F8F5F0] leading-snug">
                      Ethnic Edit: Stonework Sarees • Order on WhatsApp
                    </span>
                  </div>
                </a>

                {/* Smaller Inset Floating Card: Flowing Ivory Western Gown */}
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.westernEdit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Western Edit: Luxury Gowns — Order on WhatsApp"
                  className="group absolute -bottom-5 left-2 sm:left-0 lg:left-2 xl:left-4 sm:bottom-8 lg:bottom-10 w-[42%] min-w-[148px] max-w-[240px] aspect-[3/4] overflow-hidden bg-[#241E19] shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-[#DFC496]/35 hover:border-[#DFC496]/75 transition-all duration-300 z-20"
                >
                  <img
                    src={MEDIA.hero}
                    alt="Model wearing a flowing ivory white western gown inside a sunlit limestone villa"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[56%_18%] group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#151A21]/85 via-[#151A21]/30 to-transparent"
                    aria-hidden="true"
                  />
                  {/* Dark Frosted Overlay Badge */}
                  <div className="absolute inset-x-2.5 bottom-2.5 px-2.5 py-2 bg-[#161B22]/82 backdrop-blur-md border border-white/15 group-hover:border-[#4ADE80]/60 transition-colors flex items-start gap-1.5">
                    <WhatsAppIcon className="w-3 h-3 text-[#4ADE80] shrink-0 mt-0.5" />
                    <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.08em] uppercase text-[#F8F5F0] leading-tight">
                      Western Edit: Luxury Gowns • Order on WhatsApp
                    </span>
                  </div>
                </a>
              </div>
              {/* Spacer on mobile so overlapping inset card clears the next section cleanly */}
              <div className="h-8 sm:h-0 lg:hidden" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop By Category — Sequential Luxury Editorial Strip */}
      <section
        id="categories"
        className="scroll-mt-16 lg:scroll-mt-[72px] w-full bg-gradient-to-b from-[#1e242c] via-[#222933] to-[#1e242c] border-t border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16 lg:py-22">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/12">
            <div>
              <p className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#DFC496] mb-2">
                Curated Wardrobe • The 2026 Edit
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[44px] text-[#F8F5F0] leading-tight font-normal">
                Shop By Category
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#CBD2DA]/90 max-w-xl">
                Explore our signature collections or order instantly via WhatsApp
              </p>
            </div>
            <Link
              to="/shop"
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-[#DFC496] hover:text-[#F8F5F0] transition-colors whitespace-nowrap shrink-0 pb-1"
            >
              View All Pieces
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Straight Sequential Row / Horizontal Snap Strip (NO Bento Grid) */}
          <div className="mt-9 flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-5 pb-3 no-scrollbar xl:grid xl:grid-cols-5 xl:overflow-visible xl:pb-0">
            {SEQUENTIAL_CATEGORIES.map((category) => (
              <article
                key={category.slug}
                className="group relative flex flex-col w-[78vw] max-w-[290px] sm:w-[272px] xl:w-auto xl:max-w-none shrink-0 snap-start aspect-[3/4.6] overflow-hidden bg-[#171C23] border border-white/12 hover:border-[#DFC496]/55 transition-colors duration-300 shadow-[0_18px_40px_rgba(0,0,0,0.32)]"
              >
                {/* Full-bleed category image linking to category page */}
                <Link
                  to={category.to}
                  aria-label={`Explore ${category.name} — ${category.subtitle}`}
                  className="absolute inset-0 block"
                >
                  <EditorialImage
                    src={category.image}
                    alt={category.alt}
                    objectPosition={category.objectPosition}
                    backdrop="#171C23"
                    darkFallback
                    className="w-full h-full group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141920]/40 via-transparent to-[#141920]/45"
                    aria-hidden="true"
                  />
                </Link>

                {/* Top Editorial Number / Tag Badge */}
                <div className="relative z-10 p-2.5 sm:p-3 pointer-events-none">
                  <span className="inline-flex items-center px-2.5 py-1 bg-[#141920]/75 backdrop-blur-md border border-white/15 text-[9px] sm:text-[10px] font-medium tracking-[0.14em] uppercase text-[#DFC496]">
                    {category.badge}
                  </span>
                </div>

                {/* Bottom Frosted Glass Panel */}
                <div className="relative z-10 mt-auto p-3 sm:p-3.5 bg-[#141920]/80 backdrop-blur-md border-t border-white/12 space-y-2">
                  <Link
                    to={category.to}
                    className="block"
                  >
                    <h3 className="font-serif-display text-[22px] sm:text-[24px] leading-none text-[#F8F5F0] group-hover:text-[#DFC496] transition-colors">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-[11px] tracking-[0.06em] text-[#DFC496]/90">
                      {category.subtitle}
                    </p>
                  </Link>

                  <div className="flex flex-col gap-1.5 pt-1">
                    <Link
                      to={category.to}
                      className="inline-flex items-center justify-between text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase text-[#F8F5F0] hover:text-[#DFC496] transition-colors"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.6} />
                    </Link>

                    <a
                      href={buildCategoryWhatsAppUrl(
                        category.name,
                        category.badge,
                        category.collectionCode
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-8 px-2.5 bg-[#25D366]/18 hover:bg-[#25D366]/30 border border-[#34D399]/50 hover:border-[#4ADE80]/80 text-[#EAFBF0] text-[10px] font-medium tracking-[0.07em] uppercase inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                      Order on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Subtle bottom-right / mobile View All link */}
          <div className="mt-7 flex justify-end sm:hidden">
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-[#DFC496] hover:text-[#F8F5F0] transition-colors whitespace-nowrap"
            >
              View All Pieces
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. New Arrivals */}
      <section id="new-arrivals" className="scroll-mt-16 lg:scroll-mt-[72px] bg-white border-y border-[#EAE3D8]">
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
      <section id="seasonal-capsule" className="scroll-mt-16 lg:scroll-mt-[72px] max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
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
      <section id="trending" className="scroll-mt-16 lg:scroll-mt-[72px] max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 lg:pb-24">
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
      <section id="best-sellers" className="scroll-mt-16 lg:scroll-mt-[72px] bg-white border-y border-[#EAE3D8]">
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
      <section id="testimonials" className="scroll-mt-16 lg:scroll-mt-[72px] max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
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
      <section id="newsletter" className="scroll-mt-16 lg:scroll-mt-[72px] bg-[#EFE9E0] border-y border-[#E4DDD2]">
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
      <section id="gallery" className="scroll-mt-16 lg:scroll-mt-[72px] max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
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
