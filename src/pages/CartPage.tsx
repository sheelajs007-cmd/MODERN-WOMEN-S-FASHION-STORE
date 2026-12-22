import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD, formatINR, formatSizeLabel } from '../utils/format';
import EditorialImage from '../components/EditorialImage';

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    shipping,
    total,
    promoCode,
    applyPromoCode,
    removePromoCode,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback({ ok: res.success, text: res.message });
    if (res.success) setPromoInput('');
  };

  if (items.length === 0) {
    return (
      <div className="bg-[#F8F5F0] min-h-[70vh] flex flex-col items-center justify-center px-6 py-20 text-center">
        <ShoppingBag className="w-12 h-12 text-[#B08D57] mb-5" strokeWidth={1.2} />
        <h1 className="font-serif-display text-4xl text-[#171717]">Your Shopping Bag Is Empty</h1>
        <p className="mt-3 text-sm text-[#665F57] max-w-md leading-relaxed">
          Discover fluid silk dresses, handwoven sarees, and architectural linen tailoring crafted
          exclusively for women.
        </p>
        <Link
          to="/shop"
          className="mt-8 h-12 px-9 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.14em] uppercase font-medium inline-flex items-center gap-2 transition-colors"
        >
          Continue Shopping
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discount));

  return (
    <div className="bg-[#F8F5F0] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="pb-8 border-b border-[#E4DDD2] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
              Your Selection
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl text-[#171717]">
              Shopping Bag
            </h1>
          </div>
          <Link
            to="/shop"
            className="text-xs tracking-[0.1em] uppercase text-[#554E46] hover:text-[#171717] underline underline-offset-4 decoration-[#D8C8B5]"
          >
            Continue Shopping
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Items List */}
          <div className="lg:col-span-8">
            <div className="mb-5 text-xs text-[#554E46] bg-[#F2EDE6] px-4 py-3 border border-[#E4DDD2]">
              {remaining === 0 ? (
                <span>Complimentary express shipping unlocked on your bag.</span>
              ) : (
                <span>
                  Add <strong className="text-[#171717] tabular-nums">{formatINR(remaining)}</strong> more to enjoy complimentary express shipping.
                </span>
              )}
            </div>

            <ul className="divide-y divide-[#E4DDD2] border-t border-b border-[#E4DDD2]">
              {items.map((item) => (
                <li key={item.key} className="py-6 flex gap-5 sm:gap-6">
                  <Link
                    to={`/product/${item.product.id}`}
                    className="w-24 sm:w-28 aspect-[3/4] shrink-0 bg-[#EFE9E0]"
                  >
                    <EditorialImage
                      src={item.product.images[0].src}
                      alt={item.product.name}
                      objectPosition={item.product.images[0].objectPosition}
                      filter={item.product.images[0].filter}
                      className="w-full h-full"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] text-[#665F57] uppercase tracking-[0.06em]">
                          {item.product.categoryLabel}
                        </p>
                        <Link
                          to={`/product/${item.product.id}`}
                          className="mt-1 block font-serif-display text-2xl text-[#171717] hover:text-[#B08D57] transition-colors leading-tight"
                        >
                          {item.product.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#8E867C] hover:text-[#171717] p-1"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>

                    <p className="mt-2 text-xs text-[#665F57]">
                      {item.size.toLowerCase().startsWith('free size') ? (
                        <strong className="text-[#171717] font-medium">{formatSizeLabel(item.size)}</strong>
                      ) : (
                        <>
                          Size: <strong className="text-[#171717] font-medium">{item.size}</strong>
                        </>
                      )}
                      <span className="mx-2" aria-hidden="true">·</span>
                      Colour: <strong className="text-[#171717] font-medium">{item.color}</strong>
                    </p>

                    <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center border border-[#D8C8B5] bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 flex items-center justify-center text-[#171717] hover:bg-[#F2EDE6]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-sm tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-9 h-9 flex items-center justify-center text-[#171717] hover:bg-[#F2EDE6]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <p className="text-base font-medium text-[#171717]">
                          {formatINR(item.product.price * item.quantity)}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-[11px] text-[#8E867C]">
                            {formatINR(item.product.price)} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Summary Panel */}
          <aside className="lg:col-span-4 bg-white border border-[#E4DDD2] p-6 sm:p-8 lg:sticky lg:top-24">
            <h2 className="font-serif-display text-2xl text-[#171717] pb-4 border-b border-[#EAE3D8]">
              Order Summary
            </h2>

            {/* Promo code */}
            <div className="py-5 border-b border-[#EAE3D8]">
              {promoCode ? (
                <div className="flex items-center justify-between text-xs bg-[#F2EDE6] px-3 py-2.5">
                  <span className="text-[#171717]">
                    Code <strong>{promoCode}</strong> applied (10% off)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      removePromoCode();
                      setPromoFeedback(null);
                    }}
                    aria-label="Remove promo code"
                    className="text-[#665F57] hover:text-[#171717]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (try ELORA10)"
                    className="flex-1 h-10 px-3 border border-[#D8C8B5] text-xs bg-[#F8F5F0] text-[#171717] placeholder:text-[#8E867C] focus:outline-none focus:border-[#171717]"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 border border-[#171717] text-xs uppercase tracking-[0.08em] text-[#171717] hover:bg-[#171717] hover:text-[#F8F5F0] transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {promoFeedback && !promoCode && (
                <p
                  className={`mt-2 text-xs ${
                    promoFeedback.ok ? 'text-[#8F6F3E]' : 'text-[#9C2F2F]'
                  }`}
                >
                  {promoFeedback.text}
                </p>
              )}
            </div>

            {/* Breakdown */}
            <div className="py-5 space-y-3 text-sm">
              <div className="flex justify-between text-[#554E46]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#171717]">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#8F6F3E]">
                  <span>Discount ({promoCode})</span>
                  <span className="tabular-nums">−{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#554E46]">
                <span>Estimated Shipping</span>
                <span className="tabular-nums text-[#171717]">
                  {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                </span>
              </div>
              <div className="pt-3 border-t border-[#EAE3D8] flex justify-between text-base font-medium text-[#171717]">
                <span>Total Amount</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="w-full h-12 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.14em] uppercase font-medium flex items-center justify-center gap-2 transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <p className="mt-4 text-[11px] text-[#665F57] text-center leading-relaxed">
              Saved locally in your browser. Checkout is a frontend demonstration with no real
              payment processed.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
