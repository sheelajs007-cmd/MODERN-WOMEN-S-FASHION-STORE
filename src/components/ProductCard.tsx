import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { Product, Size } from '../types';
import { SAREE_FREE_SIZE, formatINR, isSareeProduct } from '../utils/format';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import EditorialImage from './EditorialImage';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [sizePromptOpen, setSizePromptOpen] = useState(false);

  const isSaree = isSareeProduct(product);
  const wishlisted = isWishlisted(product.id);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1];

  const handleQuickAdd = (e: React.MouseEvent, size: Size) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, size, product.colors[0].name, 1, true);
    setSizePromptOpen(false);
  };

  const singleTag = product.isNew
    ? 'New Arrival'
    : product.isBestSeller
    ? 'Bestseller'
    : product.discountPercent
    ? `${product.discountPercent}% Off`
    : null;

  return (
    <article className="group flex flex-col h-full">
      <div className="relative aspect-[3/4] bg-[#EFE9E0] overflow-hidden">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <EditorialImage
            src={primaryImage.src}
            alt={primaryImage.alt}
            objectPosition={primaryImage.objectPosition}
            filter={primaryImage.filter}
            scale={primaryImage.scale}
            backdrop={primaryImage.backdrop}
            className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          />
          {secondaryImage && (
            <div className="hidden lg:block absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <EditorialImage
                src={secondaryImage.src}
                alt={secondaryImage.alt}
                objectPosition={secondaryImage.objectPosition}
                filter={secondaryImage.filter}
                scale={secondaryImage.scale}
                backdrop={secondaryImage.backdrop}
                className="w-full h-full"
              />
            </div>
          )}
        </Link>

        {/* Single subtle unboxed tag */}
        {singleTag && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#F8F5F0]/90 text-[#171717] px-2.5 py-1 text-[10px] tracking-[0.08em] uppercase font-medium">
            {singleTag}
          </span>
        )}

        {/* Wishlist & Quick View buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`w-9 h-9 flex items-center justify-center bg-[#F8F5F0]/92 transition-colors ${
              wishlisted ? 'text-[#B08D57]' : 'text-[#171717] hover:text-[#B08D57]'
            }`}
          >
            <Heart
              className="w-4 h-4"
              strokeWidth={1.6}
              fill={wishlisted ? 'currentColor' : 'none'}
            />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 flex items-center justify-center bg-[#F8F5F0]/92 text-[#171717] hover:text-[#B08D57] transition-colors"
          >
            <Eye className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Bottom quick-size selector / Add to Cart bar */}
        <div
          className={`absolute inset-x-0 bottom-0 transition-transform duration-300 ease-out ${
            sizePromptOpen
              ? 'translate-y-0'
              : 'lg:translate-y-full lg:group-hover:translate-y-0'
          }`}
        >
          {sizePromptOpen ? (
            <div className="bg-[#FFFFFF]/96 backdrop-blur-sm border-t border-[#E4DDD2] p-2.5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] tracking-[0.06em] uppercase text-[#665F57]">
                  Select Size
                </span>
                <button
                  type="button"
                  onClick={() => setSizePromptOpen(false)}
                  className="text-[11px] text-[#665F57] hover:text-[#171717]"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-6 gap-1">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={(e) => handleQuickAdd(e, sz)}
                    className="h-8 text-[11px] font-medium border border-[#D8C8B5] bg-[#F8F5F0] text-[#171717] hover:bg-[#171717] hover:text-[#F8F5F0] hover:border-[#171717] transition-colors"
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (isSaree) {
                  addToCart(product, SAREE_FREE_SIZE, product.colors[0].name, 1, true);
                  return;
                }
                setSizePromptOpen(true);
              }}
              className="w-full h-10 bg-[#171717]/92 hover:bg-[#171717] text-[#F8F5F0] text-[11px] tracking-[0.1em] uppercase font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
              Add to Cart
            </button>
          )}
        </div>
      </div>

      {/* Clean unboxed metadata */}
      <div className="pt-3.5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#665F57]">
          <span className="truncate">{product.subcategory}</span>
          <span className="inline-flex items-center gap-1 tabular-nums shrink-0 text-[#171717]">
            <Star className="w-3 h-3 text-[#B08D57] fill-[#B08D57]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-1 text-[15px] font-medium text-[#171717] hover:text-[#B08D57] transition-colors leading-snug line-clamp-2"
        >
          {product.name}
        </Link>

        <div className="mt-auto pt-2 flex items-baseline gap-2 flex-wrap tabular-nums">
          <span className="text-[15px] font-medium text-[#171717]">
            {formatINR(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-[#8E867C] line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
          {product.discountPercent && (
            <span className="text-xs text-[#8F6F3E] font-medium">
              ({product.discountPercent}% off)
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
