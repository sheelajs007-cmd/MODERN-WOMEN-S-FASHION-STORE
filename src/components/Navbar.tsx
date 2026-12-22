import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { PRODUCTS, getProductById } from '../data/products';
import {
  INSTANT_SAREE_SUGGESTIONS,
  curatedSareeToProduct,
  getCuratedSareeById,
} from '../data/sarees';
import {
  INSTANT_TOP_SUGGESTIONS,
  curatedTopToProduct,
  getCuratedTopById,
} from '../data/tops';
import { formatINR } from '../utils/format';
import EditorialImage from './EditorialImage';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../utils/whatsapp';
import { smoothScrollToHash, smoothScrollToTop } from './ScrollToTop';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'New Arrivals', to: '/shop?tag=new' },
  { label: 'Dresses', to: '/shop?category=dresses' },
  { label: 'Tops', to: '/shop?category=tops' },
  { label: 'Ethnic Wear', to: '/shop?category=ethnic-wear' },
  { label: 'Western Wear', to: '/shop?category=western-wear' },
  { label: 'Collections', to: '/shop' },
];

const MOBILE_EXTRA_LINKS = [
  { label: 'Occasion Wear', to: '/shop?category=occasion-wear' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { itemCount, openDrawer } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);
  const wasMobileMenuOpenRef = useRef(false);

  // Track scroll position for sticky header depth feedback
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close overlays on navigation (including hash changes)
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search, location.hash]);

  // Close mobile drawer if viewport expands to desktop breakpoint (xl = 1280px)
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Lock body scroll while mobile drawer or search overlay is open
  useEffect(() => {
    if (!mobileMenuOpen && !searchOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen, searchOpen]);

  // Manage focus when opening/closing the mobile drawer
  useEffect(() => {
    if (mobileMenuOpen) {
      wasMobileMenuOpenRef.current = true;
      window.setTimeout(() => mobileCloseBtnRef.current?.focus(), 60);
    } else if (wasMobileMenuOpenRef.current) {
      wasMobileMenuOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [mobileMenuOpen]);

  // Focus search input when overlay opens
  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  // Close overlays with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const sareeAutocompleteMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const isShortSareeQuery = ['s', 'sa', 'sar', 'sare', 'saree', 'sarees'].includes(q);
    if (isShortSareeQuery) {
      return INSTANT_SAREE_SUGGESTIONS.slice(0, 4);
    }
    return INSTANT_SAREE_SUGGESTIONS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.includes(q))
    );
  }, [searchQuery]);

  const topAutocompleteMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const isShortTopQuery = ['t', 'to', 'top', 'tops'].includes(q);
    if (isShortTopQuery) {
      return INSTANT_TOP_SUGGESTIONS;
    }
    return INSTANT_TOP_SUGGESTIONS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.categoryHeading.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.includes(q))
    );
  }, [searchQuery]);

  const allSearchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const previewResults = useMemo(
    () => allSearchMatches.slice(0, 4),
    [allSearchMatches]
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    const target = q ? `/shop?q=${encodeURIComponent(q)}` : '/shop';
    setSearchOpen(false);
    if (`${location.pathname}${location.search}` === target) {
      smoothScrollToTop();
      return;
    }
    navigate(target);
  };

  // Determine the currently active product's category when viewing a PDP
  const activeProductCategory = useMemo(() => {
    if (location.pathname === '/collections/sarees') return 'ethnic-wear';
    if (location.pathname === '/collections/tops') return 'tops';
    if (!location.pathname.startsWith('/product/')) return null;
    const id = location.pathname.slice('/product/'.length).split('/')[0];
    if (!id) return null;
    return (
      getProductById(id)?.category ??
      (getCuratedSareeById(id) ? curatedSareeToProduct(getCuratedSareeById(id)!).category : null) ??
      (getCuratedTopById(id) ? curatedTopToProduct(getCuratedTopById(id)!).category : null)
    );
  }, [location.pathname]);

  const currentParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search]
  );

  const isNavLinkActive = useCallback(
    (to: string, includeMobileExtras = false) => {
      const [targetPath, targetQuery = ''] = to.split('?');
      const targetParams = new URLSearchParams(targetQuery);

      if (targetPath === '/') {
        return location.pathname === '/';
      }
      if (targetPath === '/about') {
        return location.pathname === '/about';
      }
      if (targetPath === '/contact') {
        return location.pathname === '/contact';
      }

      if (targetPath === '/shop') {
        const targetCategory = targetParams.get('category');
        const targetTag = targetParams.get('tag');

        // Highlight matching category link while viewing a product detail page
        if (activeProductCategory) {
          if (targetCategory) {
            return activeProductCategory === targetCategory;
          }
          if (!targetTag) {
            // Fallback to Collections on desktop if product is in Occasion Wear
            const hasMobileOccasionLink =
              includeMobileExtras && activeProductCategory === 'occasion-wear';
            return (
              !hasMobileOccasionLink &&
              !['dresses', 'tops', 'ethnic-wear', 'western-wear'].includes(
                activeProductCategory
              )
            );
          }
          return false;
        }

        if (location.pathname !== '/shop') return false;

        const currentCategory = currentParams.get('category');
        const currentTag = currentParams.get('tag');

        if (targetTag) {
          return currentTag === targetTag && !currentCategory;
        }
        if (targetCategory) {
          return currentCategory === targetCategory;
        }

        // Bare `/shop` ("Collections") is active when no other visible nav link matches
        if (currentTag === 'new' && !currentCategory) return false;
        if (
          currentCategory &&
          ['dresses', 'tops', 'ethnic-wear', 'western-wear'].includes(
            currentCategory
          )
        ) {
          return false;
        }
        if (includeMobileExtras && currentCategory === 'occasion-wear') {
          return false;
        }
        return true;
      }

      return location.pathname === targetPath;
    },
    [location.pathname, currentParams, activeProductCategory]
  );

  // Ensure clicking a link to the current route/section still smoothly scrolls and closes mobile menu
  const handleNavClick = useCallback(
    (to: string) => {
      setMobileMenuOpen(false);
      setSearchOpen(false);

      const [pathAndQuery, hash = ''] = to.split('#');
      const [targetPath, targetQuery = ''] = pathAndQuery.split('?');
      const normalizedTarget = new URLSearchParams(targetQuery).toString();
      const normalizedCurrent = currentParams.toString();

      if (
        targetPath === location.pathname &&
        normalizedTarget === normalizedCurrent
      ) {
        if (hash) {
          smoothScrollToHash(`#${hash}`);
        } else {
          smoothScrollToTop();
        }
      }
    },
    [location.pathname, currentParams]
  );

  const isWishlistActive = location.pathname === '/wishlist';
  const isAccountActive =
    location.pathname === '/login' || location.pathname === '/signup';

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-[#F8F5F0]/95 backdrop-blur-md border-b border-[#E4DDD2] transition-shadow duration-200 ${
          isScrolled ? 'shadow-[0_2px_12px_rgba(23,23,23,0.06)]' : ''
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Left: Brand wordmark + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="xl:hidden p-2 -ml-2 text-[#171717] hover:text-[#B08D57] transition-colors"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <Link
              to="/"
              onClick={() => handleNavClick('/')}
              className="font-serif-display text-2xl lg:text-[28px] tracking-[0.18em] text-[#171717] whitespace-nowrap shrink-0 leading-none"
            >
              ÉLORA
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-4 2xl:gap-6"
          >
            {NAV_LINKS.map((link) => {
              const active = isNavLinkActive(link.to, false);
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleNavClick(link.to)}
                  className={`relative text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 py-1 transition-colors duration-200 ${
                    active
                      ? 'text-[#171717] font-medium'
                      : 'text-[#554E46] hover:text-[#171717]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1px] bg-[#B08D57] transition-opacity duration-200 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: WhatsApp CTA + Action Icons */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.chat)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order on WhatsApp / Chat Us"
              className="hidden sm:inline-flex items-center gap-2 mr-1 lg:mr-2 px-3 py-1.5 rounded-sm bg-[#EAF7EF] hover:bg-[#DCF1E4] border border-[#25D366]/45 text-[#14532D] transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#1FA855] shrink-0" />
              <span className="flex flex-col leading-tight text-left">
                <span className="text-[9px] font-semibold tracking-[0.1em] uppercase">
                  Order on WhatsApp
                </span>
                <span className="text-[9px] font-medium tracking-[0.06em] uppercase text-[#1E6B3B]">
                  Chat Us
                </span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search collection"
              aria-expanded={searchOpen}
              className="p-2.5 text-[#171717] hover:text-[#B08D57] transition-colors"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.5} />
            </button>

            <Link
              to="/wishlist"
              onClick={() => handleNavClick('/wishlist')}
              aria-current={isWishlistActive ? 'page' : undefined}
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className={`relative p-2.5 transition-colors ${
                isWishlistActive
                  ? 'text-[#B08D57]'
                  : 'text-[#171717] hover:text-[#B08D57]'
              }`}
            >
              <Heart className="w-[19px] h-[19px]" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 flex items-center justify-center bg-[#171717] text-[#F8F5F0] text-[10px] font-medium tabular-nums rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Shopping bag (${itemCount} items)`}
              className="relative p-2.5 text-[#171717] hover:text-[#B08D57] transition-colors"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.5} />
              {itemCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 flex items-center justify-center bg-[#B08D57] text-white text-[10px] font-medium tabular-nums rounded-full">
                  {itemCount}
                </span>
              )}
            </button>

            <Link
              to="/login"
              onClick={() => handleNavClick('/login')}
              aria-current={isAccountActive ? 'page' : undefined}
              aria-label={user ? `Account (${user.fullName})` : 'Account sign in'}
              className={`relative p-2.5 transition-colors ${
                isAccountActive
                  ? 'text-[#B08D57]'
                  : 'text-[#171717] hover:text-[#B08D57]'
              }`}
            >
              <User className="w-[19px] h-[19px]" strokeWidth={1.5} />
              {user && (
                <span className="sr-only">Signed in as {user.fullName}</span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/40 backdrop-blur-[2px] animate-fade-in"
          onClick={() => setSearchOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search collection"
            className="bg-[#F8F5F0] border-b border-[#E4DDD2] shadow-xl animate-fade-slide-up max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-3 border-b border-[#171717] pb-3"
              >
                <Search className="w-5 h-5 text-[#665F57] shrink-0" strokeWidth={1.5} />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search silk dresses, Banarasi sarees, linen co-ords..."
                  className="flex-1 bg-transparent text-base sm:text-lg text-[#171717] placeholder:text-[#8E867C] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-[#665F57] hover:text-[#171717] px-2"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 text-[#171717] hover:text-[#B08D57] transition-colors"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </form>

              {/* Instant Saree Sub-Collection Autocomplete Dropdown */}
              {sareeAutocompleteMatches.length > 0 && (
                <div
                  role="listbox"
                  aria-label="Saree sub-collection suggestions"
                  className="mt-4 bg-white border border-[#E4DDD2] shadow-sm divide-y divide-[#EFE9E0]"
                >
                  <div className="px-4 py-2 bg-[#F2EDE6] flex items-center justify-between">
                    <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#8F6F3E]">
                      Saree Collections
                    </span>
                    <Link
                      to="/collections/sarees"
                      onClick={() => handleNavClick('/collections/sarees')}
                      className="text-[10px] tracking-[0.1em] uppercase text-[#171717] hover:text-[#B08D57] inline-flex items-center gap-1"
                    >
                      View all sarees
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  {sareeAutocompleteMatches.map((item) => (
                    <Link
                      key={item.slug}
                      role="option"
                      aria-selected={false}
                      to={item.to}
                      onClick={() => {
                        setSearchQuery('');
                        handleNavClick(item.to);
                      }}
                      className="flex items-center gap-3.5 px-4 py-2.5 hover:bg-[#F8F5F0] transition-colors group"
                    >
                      <EditorialImage
                        src={item.thumbnail}
                        alt={item.label}
                        objectPosition="center 14%"
                        backdrop="#EFE9E0"
                        className="w-11 h-14 shrink-0 border border-[#E4DDD2]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-[#171717] group-hover:text-[#B08D57] transition-colors truncate">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-[#665F57]">
                          Curated Sarees · {item.designModel}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#B08D57] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  ))}
                </div>
              )}

              {/* Instant Tops Sub-Collection Autocomplete Dropdown */}
              {topAutocompleteMatches.length > 0 && (
                <div
                  role="listbox"
                  aria-label="Tops sub-collection suggestions"
                  className="mt-4 bg-white border border-[#E4DDD2] shadow-sm divide-y divide-[#EFE9E0]"
                >
                  <div className="px-4 py-2 bg-[#F2EDE6] flex items-center justify-between">
                    <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#8F6F3E]">
                      Tops Collections
                    </span>
                    <Link
                      to="/collections/tops"
                      onClick={() => handleNavClick('/collections/tops')}
                      className="text-[10px] tracking-[0.1em] uppercase text-[#171717] hover:text-[#B08D57] inline-flex items-center gap-1"
                    >
                      View all tops
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  {topAutocompleteMatches.map((item) => (
                    <Link
                      key={item.slug}
                      role="option"
                      aria-selected={false}
                      to={item.to}
                      onClick={() => {
                        setSearchQuery('');
                        handleNavClick(item.to);
                      }}
                      className="flex items-center gap-3.5 px-4 py-2.5 hover:bg-[#F8F5F0] transition-colors group"
                    >
                      <EditorialImage
                        src={item.thumbnail}
                        alt={item.label}
                        objectPosition="center 14%"
                        backdrop="#EFE9E0"
                        className="w-11 h-14 shrink-0 border border-[#E4DDD2]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-[#171717] group-hover:text-[#B08D57] transition-colors truncate">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-[#665F57]">
                          Tops Collection · {item.categoryHeading}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#B08D57] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs tracking-[0.08em] uppercase text-[#665F57]">
                    {searchQuery.trim()
                      ? `Matching Pieces (${allSearchMatches.length})`
                      : 'Curated Suggestions'}
                  </p>
                  <Link
                    to={
                      searchQuery.trim()
                        ? `/shop?q=${encodeURIComponent(searchQuery.trim())}`
                        : '/shop'
                    }
                    onClick={() =>
                      handleNavClick(
                        searchQuery.trim()
                          ? `/shop?q=${encodeURIComponent(searchQuery.trim())}`
                          : '/shop'
                      )
                    }
                    className="text-xs text-[#171717] hover:text-[#B08D57] inline-flex items-center gap-1 transition-colors"
                  >
                    View all results
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {previewResults.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-sm text-[#665F57]">
                      No pieces found for “{searchQuery}”. Try searching for Satin, Saree, Linen, or Gown.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {previewResults.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        onClick={() => handleNavClick(`/product/${product.id}`)}
                        className="group block"
                      >
                        <EditorialImage
                          src={product.images[0].src}
                          alt={product.images[0].alt}
                          objectPosition={product.images[0].objectPosition}
                          filter={product.images[0].filter}
                          backdrop={product.images[0].backdrop}
                          className="aspect-[3/4] mb-2 group-hover:opacity-90 transition-opacity"
                        />
                        <p className="text-[11px] text-[#665F57]">{product.subcategory}</p>
                        <p className="text-sm text-[#171717] group-hover:text-[#B08D57] transition-colors truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#171717] tabular-nums mt-0.5">
                          {formatINR(product.price)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden bg-[#171717]/40 backdrop-blur-[2px] animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="w-[82%] max-w-[340px] h-full bg-[#F8F5F0] border-r border-[#E4DDD2] flex flex-col animate-slide-in-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-16 px-5 border-b border-[#E4DDD2] flex items-center justify-between">
              <Link
                to="/"
                onClick={() => handleNavClick('/')}
                className="font-serif-display text-2xl tracking-[0.18em] text-[#171717]"
              >
                ÉLORA
              </Link>
              <button
                ref={mobileCloseBtnRef}
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#171717] hover:text-[#B08D57]"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 py-6 space-y-1">
              {[...NAV_LINKS, ...MOBILE_EXTRA_LINKS].map((link) => {
                const active = isNavLinkActive(link.to, true);
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => handleNavClick(link.to)}
                    className={`flex items-center justify-between py-3 border-b text-base transition-colors ${
                      active
                        ? 'border-[#B08D57] text-[#171717] font-medium'
                        : 'border-[#EAE3D8] text-[#171717] hover:text-[#B08D57]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      className={`w-4 h-4 ${
                        active ? 'text-[#8F6F3E]' : 'text-[#B08D57]'
                      }`}
                      strokeWidth={active ? 1.8 : 1.3}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="p-5 border-t border-[#E4DDD2] bg-[#F2EDE6] space-y-3">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.chat)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 px-4 bg-[#EAF7EF] border border-[#25D366]/50 text-[#14532D] text-xs font-medium tracking-[0.08em] uppercase flex items-center justify-center gap-2 hover:bg-[#DCF1E4] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#1FA855]" />
                Order on WhatsApp · Chat Us
              </a>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Link
                  to="/wishlist"
                  aria-current={isWishlistActive ? 'page' : undefined}
                  onClick={() => handleNavClick('/wishlist')}
                  className={`flex items-center justify-center gap-2 py-2.5 bg-white border transition-colors ${
                    isWishlistActive
                      ? 'border-[#B08D57] text-[#8F6F3E] font-medium'
                      : 'border-[#E4DDD2] text-[#171717]'
                  }`}
                >
                  <Heart className="w-4 h-4" strokeWidth={1.5} />
                  Wishlist ({wishlistCount})
                </Link>
                <Link
                  to="/login"
                  aria-current={isAccountActive ? 'page' : undefined}
                  onClick={() => handleNavClick('/login')}
                  className={`flex items-center justify-center gap-2 py-2.5 transition-colors ${
                    isAccountActive
                      ? 'bg-[#B08D57] text-white'
                      : 'bg-[#171717] text-[#F8F5F0]'
                  }`}
                >
                  <User className="w-4 h-4" strokeWidth={1.5} />
                  {user ? 'Account' : 'Sign In'}
                </Link>
              </div>
              <p className="text-[11px] text-[#665F57] text-center">
                Elegance Begins With You.
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
