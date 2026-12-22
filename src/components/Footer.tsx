import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { smoothScrollToTop } from './ScrollToTop';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useToast();
  const location = useLocation();

  const handleLinkClick = (to: string) => {
    const [targetPath, targetQuery = ''] = to.split('?');
    const normalizedTarget = new URLSearchParams(targetQuery).toString();
    const normalizedCurrent = new URLSearchParams(location.search).toString();
    if (targetPath === location.pathname && normalizedTarget === normalizedCurrent) {
      smoothScrollToTop();
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      showToast('Please enter a valid email address.', 'warning');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to the ÉLORA Private List (demo subscription).');
  };

  return (
    <footer className="bg-[#171717] text-[#F8F5F0] border-t border-[#2A2724]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              onClick={() => handleLinkClick('/')}
              className="font-serif-display text-3xl tracking-[0.2em] text-[#F8F5F0] block"
            >
              ÉLORA
            </Link>
            <p className="text-sm text-[#CFC7BC] leading-relaxed max-w-sm">
              Elegance Begins With You. Timeless women’s silhouettes crafted with quiet luxury,
              heirloom textiles, and contemporary poise.
            </p>
            <div className="flex items-center gap-4 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="ÉLORA on Instagram"
                className="w-9 h-9 border border-[#34302C] flex items-center justify-center text-[#D8C8B5] hover:border-[#B08D57] hover:text-[#B08D57] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <Link
                to="/contact"
                onClick={() => handleLinkClick('/contact')}
                aria-label="Email ÉLORA"
                className="w-9 h-9 border border-[#34302C] flex items-center justify-center text-[#D8C8B5] hover:border-[#B08D57] hover:text-[#B08D57] transition-colors"
              >
                <Mail className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#B08D57]">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC7BC]">
              <li>
                <Link to="/shop?tag=new" onClick={() => handleLinkClick('/shop?tag=new')} className="hover:text-white transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/shop?category=dresses" onClick={() => handleLinkClick('/shop?category=dresses')} className="hover:text-white transition-colors">
                  Dresses
                </Link>
              </li>
              <li>
                <Link to="/shop?category=tops" onClick={() => handleLinkClick('/shop?category=tops')} className="hover:text-white transition-colors">
                  Tops
                </Link>
              </li>
              <li>
                <Link to="/shop?category=ethnic-wear" onClick={() => handleLinkClick('/shop?category=ethnic-wear')} className="hover:text-white transition-colors">
                  Ethnic Wear
                </Link>
              </li>
              <li>
                <Link to="/shop?category=western-wear" onClick={() => handleLinkClick('/shop?category=western-wear')} className="hover:text-white transition-colors">
                  Western Wear
                </Link>
              </li>
              <li>
                <Link to="/shop?category=occasion-wear" onClick={() => handleLinkClick('/shop?category=occasion-wear')} className="hover:text-white transition-colors">
                  Occasion Wear
                </Link>
              </li>
            </ul>
          </div>

          {/* House & Help */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#B08D57]">
              The House
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC7BC]">
              <li>
                <Link to="/about" onClick={() => handleLinkClick('/about')} className="hover:text-white transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={() => handleLinkClick('/contact')} className="hover:text-white transition-colors">
                  Contact Atelier
                </Link>
              </li>
              <li>
                <Link to="/wishlist" onClick={() => handleLinkClick('/wishlist')} className="hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" onClick={() => handleLinkClick('/cart')} className="hover:text-white transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/login" onClick={() => handleLinkClick('/login')} className="hover:text-white transition-colors">
                  Account Access
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Atelier Contact */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="font-sans text-xs tracking-[0.12em] uppercase text-[#B08D57]">
              Private Dispatch
            </h3>
            <p className="text-sm text-[#CFC7BC] leading-relaxed">
              Receive early invitations to seasonal edits, silk weaves, and private trunk shows.
            </p>
            {subscribed ? (
              <p className="text-sm text-[#D8C8B5] border border-[#3B352E] px-4 py-3">
                Thank you for joining the ÉLORA Private List (demo confirmation).
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex border-b border-[#4A443D] pb-2 gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 bg-transparent text-sm text-[#F8F5F0] placeholder:text-[#8E867C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 text-xs tracking-[0.08em] uppercase text-[#D8C8B5] hover:text-[#B08D57] transition-colors whitespace-nowrap shrink-0"
                >
                  Join
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            <div className="pt-2 space-y-1.5 text-xs text-[#A89F95]">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B08D57] shrink-0" strokeWidth={1.5} />
                14 Kala Ghoda, Fort, Mumbai 400001
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#B08D57] shrink-0" strokeWidth={1.5} />
                +91 22 4090 1824 · Mon–Sat, 10:30 AM – 7:30 PM IST
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#2A2724] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9C948A]">
          <p>© {new Date().getFullYear()} ÉLORA Women’s Fashion. All rights reserved.</p>
          <p>Frontend demonstration storefront · No real orders or payments are processed.</p>
        </div>
      </div>
    </footer>
  );
}
