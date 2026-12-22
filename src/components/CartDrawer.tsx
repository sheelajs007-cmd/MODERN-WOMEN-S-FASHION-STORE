import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD, formatINR, formatSizeLabel } from '../utils/format';
import EditorialImage from './EditorialImage';

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    shipping,
    total,
    promoCode,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discount));

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171717]/45 backdrop-blur-[2px] flex justify-end animate-fade-in"
      onClick={closeDrawer}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className="w-full max-w-md h-full bg-[#F8F5F0] border-l border-[#E4DDD2] flex flex-col animate-slide-in-right shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 h-16 border-b border-[#E4DDD2] flex items-center justify-between shrink-0">
          <h2 className="font-serif-display text-2xl text-[#171717]">
            Shopping Bag <span className="font-sans text-xs text-[#665F57] tabular-nums ml-1">({items.reduce((s, i) => s + i.quantity, 0)})</span>
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="p-2 text-[#171717] hover:text-[#B08D57] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Free shipping indicator */}
        {items.length > 0 && (
          <div className="px-6 py-2.5 bg-[#F2EDE6] border-b border-[#E4DDD2] text-xs text-[#554E46]">
            {remainingForFreeShip === 0 ? (
              <span>Your order qualifies for complimentary express shipping.</span>
            ) : (
              <span>
                Add <strong className="text-[#171717] tabular-nums">{formatINR(remainingForFreeShip)}</strong> more for complimentary express shipping.
              </span>
            )}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#B08D57] mb-4" strokeWidth={1.2} />
              <p className="font-serif-display text-2xl text-[#171717]">Your bag is empty</p>
              <p className="mt-2 text-sm text-[#665F57] max-w-xs">
                Explore timeless silk dresses, handwoven sarees, and tailored separates curated for modern femininity.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="mt-6 px-7 py-3 bg-[#171717] text-[#F8F5F0] text-xs tracking-[0.12em] uppercase hover:bg-[#2A2826] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E4DDD2]">
              {items.map((item) => (
                <li key={item.key} className="py-4 flex gap-4">
                  <Link
                    to={`/product/${item.product.id}`}
                    onClick={closeDrawer}
                    className="w-20 h-28 shrink-0 bg-[#EFE9E0]"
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
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.product.id}`}
                        onClick={closeDrawer}
                        className="text-sm font-medium text-[#171717] hover:text-[#B08D57] line-clamp-2 leading-snug"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#8E867C] hover:text-[#171717] p-0.5 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-[#665F57]">
                      {formatSizeLabel(item.size)}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {item.color}
                    </p>
                    <div className="mt-auto pt-3 flex items-center justify-between">
                      <div className="flex items-center border border-[#D8C8B5] bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#171717] hover:bg-[#F2EDE6]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#171717] hover:bg-[#F2EDE6]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-medium text-[#171717] tabular-nums">
                        {formatINR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer totals */}
        {items.length > 0 && (
          <div className="border-t border-[#E4DDD2] bg-white px-6 py-5 space-y-3 shrink-0">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#665F57]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#171717]">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#8F6F3E]">
                  <span>Privilege ({promoCode})</span>
                  <span className="tabular-nums">−{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#665F57]">
                <span>Shipping</span>
                <span className="tabular-nums text-[#171717]">
                  {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#EAE3D8] flex justify-between font-medium text-[#171717]">
                <span>Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-1">
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="w-full h-11 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.12em] uppercase font-medium flex items-center justify-center transition-colors"
              >
                Proceed to Checkout
              </Link>
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="w-full h-10 border border-[#D8C8B5] hover:border-[#171717] text-[#171717] text-xs tracking-[0.1em] uppercase flex items-center justify-center transition-colors"
              >
                View Full Bag
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
