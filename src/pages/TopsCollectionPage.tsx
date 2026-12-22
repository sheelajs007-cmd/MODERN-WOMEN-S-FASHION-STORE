import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  CURATED_TOP_MODELS,
  CuratedTopModel,
  TOP_FILTERS,
  TopFilterSlug,
} from '../data/tops';
import { formatINR } from '../utils/format';
import {
  WHATSAPP_MESSAGES,
  buildTopModelWhatsAppUrl,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import EditorialImage from '../components/EditorialImage';
import WhatsAppIcon from '../components/WhatsAppIcon';

const VALID_TOP_SLUGS = new Set<string>(TOP_FILTERS.map((f) => f.slug));

function resolveTopFilter(
  styleParam: string | null,
  hash: string
): TopFilterSlug {
  if (styleParam && VALID_TOP_SLUGS.has(styleParam)) {
    return styleParam as TopFilterSlug;
  }
  const cleanHash = hash.replace(/^#/, '').trim();
  if (cleanHash && VALID_TOP_SLUGS.has(cleanHash)) {
    return cleanHash as TopFilterSlug;
  }
  return 'all';
}

function TopSubCategoryCard({ top }: { top: CuratedTopModel }) {
  const detailPath = `/product/${top.id}`;
  const [activeSlotIdx, setActiveSlotIdx] = useState<number | null>(null);

  const activePreview =
    activeSlotIdx !== null ? top.slots[activeSlotIdx] : null;

  return (
    <article
      id={top.filter}
      aria-labelledby={`heading-top-${top.filter}`}
      className="scroll-mt-24 bg-white border border-[#E4DDD2] hover:border-[#C8B89F] rounded-lg p-4 sm:p-5 transition-colors shadow-[0_6px_24px_rgba(23,23,23,0.04)] flex flex-col"
    >
      {/* Top Row: Main Photo + 3 Stacked Thumbnails (Front, Back, Styled Look) + Details */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch flex-1">
        {/* Main Large Lifestyle Photo */}
        <div className="sm:col-span-5 relative aspect-[3/4] sm:aspect-auto sm:min-h-[268px] overflow-hidden rounded-md bg-[#EFE9E0] border border-[#EAE3D8]">
          <Link to={detailPath} className="block w-full h-full">
            <EditorialImage
              src={activePreview ? activePreview.src : top.image}
              alt={activePreview ? activePreview.alt : top.alt}
              objectPosition={
                activePreview ? activePreview.objectPosition : top.objectPosition
              }
              scale={activePreview ? activePreview.scale : undefined}
              backdrop="#EFE9E0"
              className="w-full h-full hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          </Link>
          <span className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-0.5 bg-[#F8F5F0]/92 backdrop-blur-sm border border-[#E4DDD2] text-[9px] font-medium tracking-[0.12em] uppercase text-[#554E46]">
            {top.categoryHeading}
          </span>
        </div>

        {/* 3 Small Square Thumbnail Cards: Front, Back, Styled Look */}
        <div className="sm:col-span-2 grid grid-cols-3 sm:flex sm:flex-col gap-2.5 justify-between">
          {top.slots.map((slot, idx) => {
            const isSelected = activeSlotIdx === idx;
            return (
              <button
                key={slot.key}
                type="button"
                onClick={() => setActiveSlotIdx(isSelected ? null : idx)}
                aria-label={`${top.title} — ${slot.label} view`}
                aria-pressed={isSelected}
                className="group flex flex-col items-center gap-1 focus:outline-none"
              >
                <div
                  className={`w-full aspect-square overflow-hidden rounded-md border bg-[#EFE9E0] transition-all ${
                    isSelected
                      ? 'border-[#171717] ring-1 ring-[#171717]'
                      : 'border-[#E4DDD2] group-hover:border-[#B08D57]'
                  }`}
                >
                  <EditorialImage
                    src={slot.src}
                    alt={slot.alt}
                    objectPosition={slot.objectPosition}
                    scale={slot.scale}
                    backdrop="#EFE9E0"
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span
                  className={`text-[10px] leading-none tracking-[0.02em] transition-colors ${
                    isSelected
                      ? 'text-[#171717] font-medium'
                      : 'text-[#665F57] group-hover:text-[#171717]'
                  }`}
                >
                  {slot.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Details Column */}
        <div className="sm:col-span-5 flex flex-col justify-between pt-1 sm:pt-0">
          <div>
            <Link to={detailPath} className="group block">
              <h2
                id={`heading-top-${top.filter}`}
                className="font-serif-display text-2xl sm:text-[26px] leading-[1.12] text-[#171717] group-hover:text-[#8F6F3E] transition-colors"
              >
                {top.title}
              </h2>
            </Link>

            <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
              <span className="text-sm font-medium text-[#171717]">
                {formatINR(top.price)}
              </span>
              {top.originalPrice && (
                <span className="text-xs text-[#8E867C] line-through">
                  {formatINR(top.originalPrice)}
                </span>
              )}
              <span className="text-[11px] text-[#8F6F3E] ml-auto">
                {top.colors[0].name}
              </span>
            </div>

            <p className="mt-3 text-[13px] text-[#554E46] leading-relaxed">
              {top.description}
            </p>
          </div>

          <div className="mt-5 space-y-2.5">
            <Link
              to={detailPath}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.1em] uppercase text-[#171717] hover:text-[#B08D57] transition-colors"
            >
              View Design Details
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </Link>

            <a
              href={buildTopModelWhatsAppUrl({
                subcategoryName: top.categoryHeading,
                itemName: top.title,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-10 px-4 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-medium tracking-[0.04em] inline-flex items-center justify-center gap-2 transition-colors shadow-[0_2px_10px_rgba(37,211,102,0.25)] whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function TopsCollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const initialFilter = resolveTopFilter(
    searchParams.get('style'),
    location.hash
  );
  const [activeFilter, setActiveFilter] = useState<TopFilterSlug>(initialFilter);

  useEffect(() => {
    setActiveFilter(resolveTopFilter(searchParams.get('style'), location.hash));
  }, [searchParams, location.hash]);

  const handleFilterChange = (slug: TopFilterSlug) => {
    setActiveFilter(slug);
    const next = new URLSearchParams();
    if (slug !== 'all') {
      next.set('style', slug);
    }
    setSearchParams(next, { replace: true });
  };

  const visibleTops = useMemo(() => {
    if (activeFilter === 'all') {
      return CURATED_TOP_MODELS.filter((t) => t.featured);
    }
    return CURATED_TOP_MODELS.filter((t) => t.filter === activeFilter);
  }, [activeFilter]);

  const moreTops = useMemo(() => {
    if (activeFilter !== 'all') return [];
    return CURATED_TOP_MODELS.filter((t) => !t.featured);
  }, [activeFilter]);

  return (
    <div className="min-h-[82vh] bg-[#F8F5F0] text-[#171717]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[#665F57] mb-5"
        >
          <Link to="/" className="hover:text-[#171717] transition-colors">
            Home
          </Link>
          <span className="text-[#B8AEA1]" aria-hidden="true">&gt;</span>
          <Link
            to="/shop?category=tops"
            className="hover:text-[#171717] transition-colors"
          >
            Collections
          </Link>
          <span className="text-[#B8AEA1]" aria-hidden="true">&gt;</span>
          <span className="text-[#171717] font-medium">Tops</span>
        </nav>

        {/* Main Header */}
        <header className="max-w-2xl">
          <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#171717] leading-[1.05]">
            Tops Collection
          </h1>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#554E46] leading-relaxed">
            Explore our exquisite tops across contemporary and traditional styles
          </p>
        </header>

        {/* Filter Pills + WhatsApp Assistance */}
        <div className="mt-7 pb-6 border-b border-[#E4DDD2] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter tops by style"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0 lg:flex-wrap"
          >
            {TOP_FILTERS.map((filter) => {
              const selected = activeFilter === filter.slug;
              return (
                <button
                  key={filter.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleFilterChange(filter.slug)}
                  className={`h-9 px-4 rounded-full text-xs font-medium whitespace-nowrap shrink-0 border transition-colors ${
                    selected
                      ? 'bg-[#171717] text-[#F8F5F0] border-[#171717]'
                      : 'bg-white text-[#4E4740] border-[#D8C8B5] hover:border-[#171717] hover:text-[#171717]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.topsAssistance)}
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-4 rounded-full bg-[#EAF7EF] hover:bg-[#DCF1E4] border border-[#25D366]/50 text-[#14532D] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#1FA855] shrink-0" />
            Chat for Styling Assistance
          </a>
        </div>

        {/* 2x2 Sub-Category Card Grid */}
        <section
          aria-label="Curated Tops Edit"
          className={`mt-8 grid grid-cols-1 ${
            visibleTops.length === 1 ? 'max-w-3xl' : 'xl:grid-cols-2'
          } gap-6`}
        >
          {visibleTops.map((top) => (
            <TopSubCategoryCard key={top.id} top={top} />
          ))}
        </section>

        {/* Additional Curated Styles (Graphic Tees & Peplum & Wrap Tops) */}
        {moreTops.length > 0 && (
          <section className="mt-12 pt-10 border-t border-[#E4DDD2]">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#8F6F3E] mb-1">
                  More In The Edit
                </p>
                <h2 className="font-serif-display text-2xl sm:text-3xl text-[#171717]">
                  Graphic Tees &amp; Peplum Silhouettes
                </h2>
              </div>
              <Link
                to="/shop?category=tops"
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.1em] uppercase text-[#171717] hover:text-[#B08D57] whitespace-nowrap shrink-0"
              >
                Shop All Tops
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {moreTops.map((top) => (
                <TopSubCategoryCard key={top.id} top={top} />
              ))}
            </div>
          </section>
        )}

        {/* Footer CTA */}
        <div className="mt-12 pt-6 border-t border-[#E4DDD2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#665F57]">
          <p>
            Click any thumbnail (<span className="text-[#171717]">Front</span>,{' '}
            <span className="text-[#171717]">Back</span>, or{' '}
            <span className="text-[#171717]">Styled Look</span>) to inspect details right on the card.
          </p>
          <Link
            to="/shop?category=tops"
            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.12em] uppercase text-[#171717] hover:text-[#B08D57] transition-colors whitespace-nowrap shrink-0"
          >
            Browse Complete Tops Catalog
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
