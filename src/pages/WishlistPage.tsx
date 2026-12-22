import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Product, Size } from '../types';
import { SAREE_FREE_SIZE, formatINR, isSareeProduct } from '../utils/format';
import EditorialImage from '../components/EditorialImage';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [sizePickers, setSizePickers] = useState<Record<string, boolean>>({});

  const handleMoveToCart = (product: Product, size: Size) => {
    addToCart(product, size, product.colors[0].name, 1, true);
    removeFromWishlist(product.id);
    setSizePickers((prev) => ({ ...prev, [product.id]: false }));
  };

  if (items.length === 0) {
    return (
      <div className="bg-[#F8F5F0] min-h-[70vh] flex flex-col items-center justify-center px-6 py-20 text-center">
        <Heart className="w-12 h-12 text-[#B08D57] mb-5" strokeWidth={1.2} />
        <h1 className="font-serif-display text-4xl text-[#171717]">Your Wishlist Is Empty</h1>
        <p className="mt-3 text-sm text-[#665F57] max-w-md leading-relaxed">
          Tap the heart icon on any dress, silk blouse, saree, or tailored set to curate your
          personal ÉLORA edit.
        </p>
        <Link
          to="/shop"
          className="mt-8 h-12 px-9 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.14em] uppercase font-medium inline-flex items-center gap-2 transition-colors"
        >
          Explore Collection
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F5F0] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="pb-8 border-b border-[#E4DDD2] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
              Saved Edit
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl text-[#171717]">
              Wishlist <span className="font-sans text-sm text-[#665F57] tabular-nums ml-2">({items.length})</span>
            </h1>
          </div>
          <Link
            to="/shop"
            className="text-xs tracking-[0.1em] uppercase text-[#554E46] hover:text-[#171717] underline underline-offset-4 decoration-[#D8C8B5]"
          >
            Continue Browsing
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {items.map((product) => {
            const picking = Boolean(sizePickers[product.id]);
            return (
              <article key={product.id} className="flex flex-col h-full">
                <div className="relative aspect-[3/4] bg-[#EFE9E0] overflow-hidden group">
                  <Link to={`/product/${product.id}`} className="block w-full h-full">
                    <EditorialImage
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      objectPosition={product.images[0].objectPosition}
                      filter={product.images[0].filter}
                      className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute top-3 right-3 w-9 h-9 bg-[#F8F5F0]/92 flex items-center justify-center text-[#171717] hover:text-[#9C2F2F] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>

                <div className="pt-3.5 flex flex-col flex-1">
                  <p className="text-[11px] text-[#665F57]">{product.subcategory}</p>
                  <Link
                    to={`/product/${product.id}`}
                    className="mt-1 text-[15px] font-medium text-[#171717] hover:text-[#B08D57] leading-snug"
                  >
                    {product.name}
                  </Link>
                  <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                    <span className="text-sm font-medium text-[#171717]">
                      {formatINR(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-[#8E867C] line-through">
                        {formatINR(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto pt-4">
                    {picking ? (
                      <div className="border border-[#D8C8B5] bg-white p-2.5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] tracking-[0.08em] uppercase text-[#665F57]">
                            Choose Size
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setSizePickers((prev) => ({ ...prev, [product.id]: false }))
                            }
                            className="text-[10px] text-[#665F57] hover:text-[#171717]"
                          >
                            Cancel
                          </button>
                        </div>
                        <div className="grid grid-cols-6 gap-1">
                          {product.sizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => handleMoveToCart(product, sz)}
                              className="h-8 text-[11px] font-medium border border-[#E4DDD2] bg-[#F8F5F0] text-[#171717] hover:bg-[#171717] hover:text-[#F8F5F0] hover:border-[#171717] transition-colors"
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (isSareeProduct(product)) {
                            handleMoveToCart(product, SAREE_FREE_SIZE);
                            return;
                          }
                          setSizePickers((prev) => ({ ...prev, [product.id]: true }));
                        }}
                        className="w-full h-10 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-[11px] tracking-[0.1em] uppercase font-medium flex items-center justify-center gap-2 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
                        Move to Bag
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
