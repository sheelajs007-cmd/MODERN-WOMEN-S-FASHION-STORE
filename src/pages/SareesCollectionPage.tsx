import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  CURATED_SAREE_MODELS,
  CuratedSareeModel,
  SAREE_FILTERS,
  SareeFilterSlug,
} from '../data/sarees';
import { formatINR } from '../utils/format';
import {
  WHATSAPP_MESSAGES,
  buildSareeModelWhatsAppUrl,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import EditorialImage from '../components/EditorialImage';
import WhatsAppIcon from '../components/WhatsAppIcon';

const VALID_STYLE_SLUGS = new Set<string>(SAREE_FILTERS.map((f) => f.slug));

function resolveFilterSlug(
  styleParam: string | null,
  hash: string
): SareeFilterSlug {
  if (styleParam && VALID_STYLE_SLUGS.has(styleParam)) {
    return styleParam as SareeFilterSlug;
  }
  const cleanHash = hash.replace(/^#/, '').trim();
  if (cleanHash && VALID_STYLE_SLUGS.has(cleanHash)) {
    return cleanHash as SareeFilterSlug;
  }
  return 'all';
}

function SareeSubSectionCard({ saree }: { saree: CuratedSareeModel }) {
  const detailPath = `/product/${saree.id}`;
  const [frontSlot, backSlot, pairedSlot] = saree.slots;

  return (
    <section
      id={saree.filter}
      aria-labelledby={`heading-${saree.filter}`}
      className="scroll-mt-24 pt-10 first:pt-8 border-t first:border-t-0 border-white/10"
    >
      {/* Clear Sub-Section Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#DFC496]">
            {saree.badge} • {saree.designModel}
          </p>
          <h2
            id={`heading-${saree.filter}`}
            className="mt-1 font-serif-display text-3xl sm:text-4xl font-normal text-[#F8F5F0] leading-tight"
          >
            {saree.subcategoryHeading}
          </h2>
        </div>
        <span className="text-[11px] tracking-[0.1em] uppercase text-[#CBD2DA]/80">
          {saree.editionNote}
        </span>
      </div>

      {/* 3-Slot Structure + Curated Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch bg-[#171C23] border border-white/12 p-4 sm:p-5 shadow-[0_18px_40px_rgba(0,0,0,0.32)]">
        {/* 3 Real Image Slots: Main / Front, Back, Paired Dress */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {[frontSlot, backSlot, pairedSlot].map((slot) => (
            <Link
              key={slot.key}
              to={detailPath}
              className="group relative block aspect-[3/4] overflow-hidden bg-[#1E242C] border border-white/10 hover:border-[#DFC496]/60 transition-colors"
            >
              <EditorialImage
                src={slot.src}
                alt={slot.alt}
                objectPosition={slot.objectPosition}
                scale={slot.scale}
                backdrop="#1E242C"
                darkFallback
                className="w-full h-full group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#12161C]/85 via-[#12161C]/30 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#12161C]/80 backdrop-blur-md border border-white/15 text-[9px] font-medium tracking-[0.12em] uppercase text-[#DFC496]">
                {slot.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Curated Single-Model Details & Actions */}
        <div className="lg:col-span-4 flex flex-col justify-between p-2 sm:p-3 lg:p-4 bg-[#1E242C]/65 border border-white/8">
          <div className="space-y-4">
            <div>
              <p className="text-[10px] tracking-[0.16em] uppercase text-[#DFC496]">
                {saree.designModel} • SKU {saree.sku}
              </p>
              <h3 className="mt-1.5 font-serif-display text-2xl sm:text-[28px] leading-tight text-[#F8F5F0]">
                {saree.title}
              </h3>
              <div className="mt-2 flex items-baseline gap-2.5 tabular-nums">
                <span className="text-xl font-medium text-[#F8F5F0]">
                  {formatINR(saree.price)}
                </span>
                {saree.originalPrice && (
                  <span className="text-xs text-[#CBD2DA]/60 line-through">
                    {formatINR(saree.originalPrice)}
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs sm:text-[13px] text-[#D7DCE2]/85 leading-relaxed">
              {saree.description}
            </p>

            <div className="pt-3 border-t border-white/10 space-y-1.5 text-xs text-[#CBD2DA]">
              <p>
                <span className="text-[#DFC496] uppercase tracking-[0.08em] text-[10px] mr-1.5">
                  Fabric:
                </span>
                {saree.fabric}
              </p>
              <p>
                <span className="text-[#DFC496] uppercase tracking-[0.08em] text-[10px] mr-1.5">
                  Drape:
                </span>
                {saree.fit}
              </p>
              <p>
                <span className="text-[#DFC496] uppercase tracking-[0.08em] text-[10px] mr-1.5">
                  Colour:
                </span>
                {saree.colors.map((c) => c.name).join(' / ')}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <Link
              to={detailPath}
              className="h-10 px-4 bg-[#F5EFE4] hover:bg-white text-[#1A2028] text-[11px] font-medium tracking-[0.12em] uppercase inline-flex items-center justify-between transition-colors"
            >
              <span>View Design Details</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} />
            </Link>

            <a
              href={buildSareeModelWhatsAppUrl({
                subcategoryName: saree.subcategoryHeading,
                itemName: saree.title,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 bg-[#25D366]/20 hover:bg-[#25D366]/34 border border-[#34D399]/60 hover:border-[#4ADE80] text-[#EAFBF0] text-[11px] font-medium tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#4ADE80] shrink-0" />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SareesCollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const initialFilter = resolveFilterSlug(
    searchParams.get('style'),
    location.hash
  );
  const [activeFilter, setActiveFilter] = useState<SareeFilterSlug>(initialFilter);

  // Sync filter tab with URL query param / hash (e.g. from Navbar instant autocomplete)
  useEffect(() => {
    setActiveFilter(resolveFilterSlug(searchParams.get('style'), location.hash));
  }, [searchParams, location.hash]);

  const handleFilterChange = (slug: SareeFilterSlug) => {
    setActiveFilter(slug);
    const next = new URLSearchParams();
    if (slug !== 'all') {
      next.set('style', slug);
    }
    setSearchParams(next, { replace: true });
  };

  const visibleSarees = useMemo(() => {
    if (activeFilter === 'all') return CURATED_SAREE_MODELS;
    return CURATED_SAREE_MODELS.filter((item) => item.filter === activeFilter);
  }, [activeFilter]);

  return (
    <div className="min-h-[82vh] w-full bg-gradient-to-b from-[#1e242c] via-[#222933] to-[#1a2028] text-[#F8F5F0]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#CBD2DA]/80 mb-6"
        >
          <Link to="/" className="hover:text-[#DFC496] transition-colors">
            Home
          </Link>
          <span className="text-white/30" aria-hidden="true">/</span>
          <Link
            to="/shop?category=ethnic-wear"
            className="hover:text-[#DFC496] transition-colors"
          >
            Ethnic Wear
          </Link>
          <span className="text-white/30" aria-hidden="true">/</span>
          <span className="text-[#DFC496]">Sarees</span>
        </nav>

        {/* Header */}
        <header className="max-w-3xl">
          <p className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#DFC496] mb-3">
            ÉLORA Heritage Archive • One Distinct Design Per Style
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[60px] leading-[1.02] font-normal text-[#F8F5F0]">
            Sarees
          </h1>
          <p className="mt-4 text-sm sm:text-[15px] text-[#D7DCE2]/88 leading-relaxed max-w-2xl">
            A curated edit of individual handcrafted masterworks — one distinct design per
            heritage style, directly orderable on WhatsApp.
          </p>
        </header>

        {/* Filter Pill Bar / Tabs + Right-Aligned WhatsApp Assistance Pill */}
        <div className="mt-9 pb-7 border-b border-white/12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter sarees by heritage style"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0 lg:flex-wrap"
          >
            {SAREE_FILTERS.map((filter) => {
              const selected = activeFilter === filter.slug;
              return (
                <button
                  key={filter.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleFilterChange(filter.slug)}
                  className={`h-9 px-4 rounded-full text-[11px] tracking-[0.08em] uppercase font-medium whitespace-nowrap shrink-0 border transition-colors ${
                    selected
                      ? 'bg-[#DFC496] text-[#1A2028] border-[#DFC496]'
                      : 'bg-white/[0.04] text-[#D7DCE2] border-white/16 hover:border-[#DFC496]/60 hover:text-[#F8F5F0]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.sareeAssistance)}
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-5 rounded-full bg-[#25D366]/18 hover:bg-[#25D366]/30 border border-[#34D399]/55 hover:border-[#4ADE80]/85 text-[#EAFBF0] text-[11px] font-medium tracking-[0.06em] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
            Chat for Personal Saree Assistance
          </a>
        </div>

        {/* Distinct Sequential Overview Strip (Quick Jump) */}
        {activeFilter === 'all' && (
          <div className="mt-8 flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 no-scrollbar xl:grid xl:grid-cols-5 xl:overflow-visible xl:pb-0">
            {CURATED_SAREE_MODELS.map((saree) => (
              <button
                key={saree.id}
                type="button"
                onClick={() => {
                  const target = document.getElementById(saree.filter);
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="group flex items-center gap-3 p-2 bg-[#171C23] border border-white/10 hover:border-[#DFC496]/60 text-left shrink-0 snap-start w-[240px] xl:w-auto transition-colors"
              >
                <div className="w-12 h-16 shrink-0 overflow-hidden bg-[#1E242C]">
                  <EditorialImage
                    src={saree.image}
                    alt={saree.subcategoryHeading}
                    objectPosition={saree.objectPosition}
                    backdrop="#1E242C"
                    darkFallback
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[9px] tracking-[0.14em] uppercase text-[#DFC496]">
                    {saree.number} / {saree.styleLabel}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#F8F5F0] truncate">
                    {saree.subcategoryHeading}
                  </p>
                  <p className="text-[10px] text-[#CBD2DA]/70 truncate">
                    {saree.designModel}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Distinct Saree Sub-Sections (3-Slot Structure: Main/Front, Back, Paired Dress) */}
        <div className="mt-2 space-y-12">
          {visibleSarees.map((saree) => (
            <SareeSubSectionCard key={saree.id} saree={saree} />
          ))}
        </div>

        {/* Curated Single-Edition Note */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#CBD2DA]/80">
          <p>
            Each masterwork above is presented as{' '}
            <span className="text-[#DFC496]">one distinct weave &amp; design model</span> (max 2
            tones) with Front, Back &amp; Paired Dress views.
          </p>
          <Link
            to="/shop?category=ethnic-wear"
            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase text-[#DFC496] hover:text-[#F8F5F0] transition-colors whitespace-nowrap shrink-0"
          >
            Browse All Ethnic Wear
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
