import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Star, Heart, ArrowRight, Check } from 'lucide-react';
import { Product, Size } from '../types';
import { SAREE_FREE_SIZE, formatINR, isSareeProduct } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import EditorialImage from './EditorialImage';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [sizeError, setSizeError] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(isSareeProduct(product) ? SAREE_FREE_SIZE : null);
      setSelectedColor(product.colors[0].name);
      setActiveImgIdx(0);
      setSizeError(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const isSaree = isSareeProduct(product);
  const wishlisted = isWishlisted(product.id);
  const activeImg = product.images[activeImgIdx] || product.images[0];

  const handleAddToCart = () => {
    const sizeToAdd = isSaree ? SAREE_FREE_SIZE : selectedSize;
    if (!sizeToAdd) {
      setSizeError(true);
      return;
    }
    addToCart(product, sizeToAdd, selectedColor || product.colors[0].name, 1, true);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171717]/50 backdrop-blur-[2px] flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
        className="relative bg-[#F8F5F0] w-full max-w-4xl max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 border border-[#E4DDD2] shadow-2xl animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#F8F5F0]/90 flex items-center justify-center text-[#171717] hover:text-[#B08D57] transition-colors"
        >
          <X className="w-4 h-4" strokeWidth={1.6} />
        </button>

        {/* Left: Image gallery */}
        <div className="bg-[#EFE9E0] flex flex-col">
          <div className="aspect-[3/4] md:aspect-auto md:flex-1 relative min-h-[320px]">
            <EditorialImage
              src={activeImg.src}
              alt={activeImg.alt}
              objectPosition={activeImg.objectPosition}
              filter={activeImg.filter}
              scale={activeImg.scale}
              backdrop={activeImg.backdrop}
              className="w-full h-full"
            />
          </div>
          <div
            className={`grid ${
              product.images.length <= 2 ? 'grid-cols-2' : 'grid-cols-3'
            } gap-2 p-3 bg-[#F2EDE6]`}
          >
            {product.images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImgIdx(i)}
                className={`aspect-[3/4] max-h-24 overflow-hidden border transition-colors ${
                  activeImgIdx === i ? 'border-[#171717]' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <EditorialImage
                  src={img.src}
                  alt={img.alt}
                  objectPosition={img.objectPosition}
                  filter={img.filter}
                  scale={img.scale}
                  backdrop={img.backdrop}
                  className="w-full h-full"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div className="p-6 sm:p-8 flex flex-col">
          <p className="text-xs tracking-[0.08em] uppercase text-[#665F57]">
            {product.categoryLabel}
            <span className="mx-1.5" aria-hidden="true">·</span>
            {product.subcategory}
          </p>

          <h2 className="mt-2 font-serif-display text-3xl text-[#171717] leading-tight">
            {product.name}
          </h2>

          <div className="mt-3 flex items-center gap-3 tabular-nums">
            <span className="text-xl font-medium text-[#171717]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-[#8E867C] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
            {product.discountPercent && (
              <span className="text-xs text-[#8F6F3E] font-medium">
                {product.discountPercent}% off
              </span>
            )}
          </div>

          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#665F57] tabular-nums">
            <Star className="w-3.5 h-3.5 text-[#B08D57] fill-[#B08D57]" />
            <span className="text-[#171717] font-medium">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount} reviews)</span>
          </div>

          <p className="mt-4 text-sm text-[#554E46] leading-relaxed">
            {product.description}
          </p>

          {/* Color selection */}
          <div className="mt-6">
            <p className="text-xs text-[#665F57] mb-2">
              Colour: <span className="text-[#171717] font-medium">{selectedColor}</span>
            </p>
            <div className="flex items-center gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  aria-label={`Select colour ${c.name}`}
                  className={`w-7 h-7 rounded-full border p-0.5 transition-all ${
                    selectedColor === c.name
                      ? 'border-[#171717] scale-110'
                      : 'border-[#D8C8B5] hover:border-[#665F57]'
                  }`}
                >
                  <span
                    className="block w-full h-full rounded-full"
                    style={{ backgroundColor: c.hex }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Size selection */}
          <div className="mt-6">
            {isSaree ? (
              <>
                <p className="text-xs text-[#665F57] mb-2">
                  Size <span className="text-[#171717] font-medium">— {SAREE_FREE_SIZE}</span>
                </p>
                <button
                  type="button"
                  aria-pressed="true"
                  className="w-full h-10 px-3 text-xs font-medium border bg-[#171717] text-[#F8F5F0] border-[#171717] inline-flex items-center justify-center gap-2"
                >
                  <Check className="w-3.5 h-3.5 text-[#B08D57] shrink-0" strokeWidth={2} />
                  <span>{SAREE_FREE_SIZE}</span>
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-[#665F57]">
                    Select Size {selectedSize ? <span className="text-[#171717] font-medium">— {selectedSize}</span> : ''}
                  </p>
                  {sizeError && (
                    <span className="text-xs text-[#9C2F2F] font-medium">
                      Please choose a size
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                      className={`h-10 text-xs font-medium border transition-colors ${
                        selectedSize === size
                          ? 'bg-[#171717] text-[#F8F5F0] border-[#171717]'
                          : sizeError
                          ? 'bg-white border-[#C48282] text-[#171717]'
                          : 'bg-white border-[#E4DDD2] text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="mt-7 flex gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 h-12 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.12em] uppercase font-medium transition-colors"
            >
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`w-12 h-12 border flex items-center justify-center transition-colors ${
                wishlisted
                  ? 'border-[#B08D57] text-[#B08D57] bg-[#F2EDE6]'
                  : 'border-[#E4DDD2] text-[#171717] hover:border-[#171717]'
              }`}
            >
              <Heart className="w-4 h-4" strokeWidth={1.6} fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          <Link
            to={`/product/${product.id}`}
            onClick={onClose}
            className="mt-5 inline-flex items-center justify-center gap-1.5 text-xs tracking-[0.06em] uppercase text-[#554E46] hover:text-[#171717] transition-colors"
          >
            View Full Product Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
