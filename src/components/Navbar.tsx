import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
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
import { PRODUCTS } from '../data/products';
import { formatINR } from '../utils/format';
import EditorialImage from './EditorialImage';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'New Arrivals', to: '/shop?tag=new' },
  { label: 'Dresses', to: '/shop?category=dresses' },
  { label: 'Tops', to: '/shop?category=tops' },
  { label: 'Ethnic Wear', to: '/shop?category=ethnic-wear' },
  { label: 'Western Wear', to: '/shop?category=western-wear' },
  { label: 'Collections', to: '/shop' },
  { label: 'About', to: '/about' },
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
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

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

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  const isNavLinkActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    if (to === '/about') return location.pathname === '/about';
    if (to === '/shop') return location.pathname === '/shop' && !location.search;
    return `${location.pathname}${location.search}` === to;
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F8F5F0]/95 backdrop-blur-md border-b border-[#E4DDD2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Left: Brand wordmark + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="xl:hidden p-2 -ml-2 text-[#171717] hover:text-[#B08D57] transition-colors"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <Link
              to="/"
              className="font-serif-display text-2xl lg:text-[28px] tracking-[0.18em] text-[#171717] whitespace-nowrap shrink-0 leading-none"
            >
              ÉLORA
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6 2xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const active = isNavLinkActive(link.to);
              return (
                <NavLink
                  key={link.label}
                  to={link.to}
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
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search collection"
              className="p-2.5 text-[#171717] hover:text-[#B08D57] transition-colors"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.5} />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="relative p-2.5 text-[#171717] hover:text-[#B08D57] transition-colors"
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
              aria-label={user ? `Account (${user.fullName})` : 'Account sign in'}
              className="relative p-2.5 text-[#171717] hover:text-[#B08D57] transition-colors"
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
            className="bg-[#F8F5F0] border-b border-[#E4DDD2] shadow-xl animate-fade-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 border-b border-[#171717] pb-3">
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

              <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs tracking-[0.08em] uppercase text-[#665F57]">
                    {searchQuery.trim()
                      ? `Matching Pieces (${searchResults.length})`
                      : 'Curated Suggestions'}
                  </p>
                  <Link
                    to={searchQuery.trim() ? `/shop?q=${encodeURIComponent(searchQuery.trim())}` : '/shop'}
                    onClick={() => setSearchOpen(false)}
                    className="text-xs text-[#171717] hover:text-[#B08D57] inline-flex items-center gap-1 transition-colors"
                  >
                    View all results
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {searchResults.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-sm text-[#665F57]">
                      No pieces found for “{searchQuery}”. Try searching for Satin, Saree, Linen, or Gown.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {searchResults.slice(0, 4).map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        onClick={() => setSearchOpen(false)}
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
            className="w-[82%] max-w-[340px] h-full bg-[#F8F5F0] border-r border-[#E4DDD2] flex flex-col animate-slide-in-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-16 px-5 border-b border-[#E4DDD2] flex items-center justify-between">
              <span className="font-serif-display text-2xl tracking-[0.18em] text-[#171717]">
                ÉLORA
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#171717] hover:text-[#B08D57]"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-[#EAE3D8] text-base text-[#171717] hover:text-[#B08D57] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#B08D57]" strokeWidth={1.3} />
                </Link>
              ))}
              <Link
                to="/shop?category=occasion-wear"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-3 border-b border-[#EAE3D8] text-base text-[#171717] hover:text-[#B08D57] transition-colors"
              >
                <span>Occasion Wear</span>
                <ArrowRight className="w-4 h-4 text-[#B08D57]" strokeWidth={1.3} />
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-3 border-b border-[#EAE3D8] text-base text-[#171717] hover:text-[#B08D57] transition-colors"
              >
                <span>Contact</span>
                <ArrowRight className="w-4 h-4 text-[#B08D57]" strokeWidth={1.3} />
              </Link>
            </nav>

            <div className="p-5 border-t border-[#E4DDD2] bg-[#F2EDE6] space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-2.5 bg-white border border-[#E4DDD2] text-[#171717]"
                >
                  <Heart className="w-4 h-4" strokeWidth={1.5} />
                  Wishlist ({wishlistCount})
                </Link>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-2.5 bg-[#171717] text-[#F8F5F0]"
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
