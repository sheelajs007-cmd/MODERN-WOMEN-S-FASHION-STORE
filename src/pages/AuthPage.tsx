import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Info, LogOut, Package, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { MEDIA } from '../data/products';
import { formatINR, formatSizeLabel } from '../utils/format';
import EditorialImage from '../components/EditorialImage';

interface AuthPageProps {
  defaultMode: 'login' | 'signup';
}

export default function AuthPage({ defaultMode }: AuthPageProps) {
  const { user, orders, login, signup, logout } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'login' | 'signup'>(defaultMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setMode(defaultMode);
    setError('');
  }, [defaultMode]);

  const switchMode = (next: 'login' | 'signup') => {
    setMode(next);
    setError('');
    navigate(next === 'login' ? '/login' : '/signup', { replace: true });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'signup') {
      if (fullName.trim().length < 2) {
        setError('Please enter your full name.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      const res = signup(fullName, trimmedEmail, password);
      if (!res.success) {
        setError(res.error || 'Unable to create demo account.');
      }
    } else {
      if (!password) {
        setError('Please enter your password.');
        return;
      }
      const res = login(trimmedEmail, password);
      if (!res.success) {
        setError(res.error || 'Invalid credentials.');
      }
    }
  };

  // Signed-in Demo Profile View
  if (user) {
    return (
      <div className="bg-[#F8F5F0] min-h-[75vh] py-14 lg:py-20 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-[#E4DDD2] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-1.5">
                Demo Member Account
              </p>
              <h1 className="font-serif-display text-4xl text-[#171717]">
                Welcome, {user.fullName}
              </h1>
              <p className="mt-1 text-sm text-[#665F57]">
                {user.email} · Member since {user.joinedAt}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/wishlist"
                className="h-10 px-5 border border-[#D8C8B5] hover:border-[#171717] text-xs tracking-[0.1em] uppercase text-[#171717] inline-flex items-center gap-2 transition-colors"
              >
                <Heart className="w-3.5 h-3.5" />
                Wishlist
              </Link>
              <button
                type="button"
                onClick={logout}
                className="h-10 px-5 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.1em] uppercase inline-flex items-center gap-2 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="font-serif-display text-2xl sm:text-3xl text-[#171717] mb-5">
              Demo Order History
            </h2>

            {orders.length === 0 ? (
              <div className="bg-white border border-[#E4DDD2] p-10 text-center">
                <Package className="w-9 h-9 text-[#B08D57] mx-auto mb-3" strokeWidth={1.3} />
                <p className="text-sm text-[#554E46]">
                  No demo orders placed yet in this browser.
                </p>
                <Link
                  to="/shop"
                  className="mt-5 inline-flex h-10 px-6 bg-[#171717] text-[#F8F5F0] text-xs tracking-[0.12em] uppercase items-center"
                >
                  Explore Collections
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.orderNumber} className="bg-white border border-[#E4DDD2] p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EAE3D8]">
                      <div>
                        <p className="text-sm font-medium text-[#171717] tabular-nums">
                          {order.orderNumber}
                        </p>
                        <p className="text-xs text-[#665F57]">{order.date} · Simulated Order</p>
                      </div>
                      <span className="text-base font-medium text-[#171717] tabular-nums">
                        {formatINR(order.total)}
                      </span>
                    </div>
                    <div className="pt-4 space-y-2 text-xs text-[#554E46]">
                      {order.items.map((item, idx) => (
                        <p key={idx}>
                          {item.quantity} × {item.name} ({formatSizeLabel(item.size)}, {item.color})
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F5F0] min-h-[82vh] grid grid-cols-1 lg:grid-cols-12">
      {/* Left editorial image */}
      <div className="hidden lg:block lg:col-span-6 relative bg-[#EFE9E0]">
        <EditorialImage
          src={MEDIA.dresses}
          alt="ÉLORA champagne satin midi dress lookbook portrait"
          objectPosition="center 16%"
          loading="eager"
          className="w-full h-full min-h-[680px]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/65 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="absolute bottom-12 left-12 right-12 text-[#F8F5F0]">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#E4D5BF] mb-2">
            ÉLORA Private Circle
          </p>
          <p className="font-serif-display text-3xl leading-snug max-w-md">
            Elegance begins with timeless silhouettes curated exclusively for you.
          </p>
        </div>
      </div>

      {/* Right form */}
      <div className="lg:col-span-6 flex items-center justify-center px-5 sm:px-10 py-14 lg:py-20">
        <div className="w-full max-w-md">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#8F6F3E] mb-2">
            Frontend Demonstration
          </p>
          <h1 className="font-serif-display text-4xl text-[#171717]">
            {mode === 'login' ? 'Sign In to ÉLORA' : 'Create Demo Account'}
          </h1>

          {/* Demo note */}
          <div className="mt-4 bg-[#F2EDE6] border border-[#D8C8B5] p-3 flex items-start gap-2.5 text-xs text-[#4E4740]">
            <Info className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              This authentication flow is a <strong>frontend demonstration</strong> stored only in
              your browser’s LocalStorage. No backend server or real credentials are used.
            </p>
          </div>

          {/* Mode tabs */}
          <div className="mt-7 grid grid-cols-2 border-b border-[#E4DDD2]">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`pb-3 text-xs tracking-[0.12em] uppercase font-medium border-b-2 transition-colors ${
                mode === 'login'
                  ? 'border-[#171717] text-[#171717]'
                  : 'border-transparent text-[#8E867C] hover:text-[#171717]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`pb-3 text-xs tracking-[0.12em] uppercase font-medium border-b-2 transition-colors ${
                mode === 'signup'
                  ? 'border-[#171717] text-[#171717]'
                  : 'border-transparent text-[#8E867C] hover:text-[#171717]'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className="block text-xs text-[#554E46] mb-1.5">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full h-11 px-3.5 bg-white border border-[#D8C8B5] text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs text-[#554E46] mb-1.5">
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-11 px-3.5 bg-white border border-[#D8C8B5] text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs text-[#554E46] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'signup' ? 'At least 6 characters' : 'Enter password'}
                  className="w-full h-11 pl-3.5 pr-11 bg-white border border-[#D8C8B5] text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#665F57] hover:text-[#171717]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-confirm" className="block text-xs text-[#554E46] mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="auth-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full h-11 pl-3.5 pr-11 bg-white border border-[#D8C8B5] text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((s) => !s)}
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#665F57] hover:text-[#171717]"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {error && (
              <p className="text-xs text-[#9C2F2F] bg-[#FDF2F2] border border-[#EBCACA] px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full h-12 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.14em] uppercase font-medium transition-colors"
            >
              {mode === 'login' ? 'Sign In (Demo)' : 'Create Demo Account'}
            </button>
          </form>

          <p className="mt-6 text-xs text-[#665F57] text-center">
            {mode === 'login' ? (
              <>
                New to ÉLORA?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="text-[#171717] underline underline-offset-4 decoration-[#B08D57]"
                >
                  Create a demo account
                </button>
              </>
            ) : (
              <>
                Already registered?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="text-[#171717] underline underline-offset-4 decoration-[#B08D57]"
                >
                  Sign in here
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
