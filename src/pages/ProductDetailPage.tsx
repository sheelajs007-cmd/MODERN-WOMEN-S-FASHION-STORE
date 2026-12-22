import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Ruler,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronDown,
  X,
  Check,
} from 'lucide-react';
import { PRODUCTS, getProductById } from '../data/products';
import {
  curatedSareeToProduct,
  getCuratedSareeById,
} from '../data/sarees';
import {
  curatedTopToProduct,
  getCuratedTopById,
} from '../data/tops';
import { Product, Size } from '../types';
import {
  SAREE_FREE_SIZE,
  SIZE_GUIDE_ROWS,
  formatINR,
  isSareeProduct,
} from '../utils/format';
import {
  buildSareeModelWhatsAppUrl,
  buildTopModelWhatsAppUrl,
} from '../utils/whatsapp';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import EditorialImage from '../components/EditorialImage';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const curatedSaree = id ? getCuratedSareeById(id) : undefined;
  const curatedTop = id ? getCuratedTopById(id) : undefined;
  const product = id
    ? getProductById(id) ??
      (curatedSaree ? curatedSareeToProduct(curatedSaree) : undefined) ??
      (curatedTop ? curatedTopToProduct(curatedTop) : undefined)
    : undefined;

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'details' | 'care' | 'shipping' | null>('details');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const isSaree = product ? isSareeProduct(product) : false;

  useEffect(() => {
    if (product) {
      setActiveImageIdx(0);
      setSelectedSize(isSareeProduct(product) ? SAREE_FREE_SIZE : null);
      setSelectedColor(product.colors[0].name);
      setQuantity(1);
      setSizeError(false);
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    const others = PRODUCTS.filter((p) => p.category !== product.category && p.id !== product.id);
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-6 text-center bg-[#F8F5F0]">
        <h1 className="font-serif-display text-4xl text-[#171717]">Piece Not Found</h1>
        <p className="mt-3 text-sm text-[#665F57] max-w-md">
          This garment may no longer be available in the current edit. Explore our latest arrivals instead.
        </p>
        <Link
          to="/shop"
          className="mt-6 h-11 px-8 bg-[#171717] text-[#F8F5F0] text-xs tracking-[0.12em] uppercase inline-flex items-center"
        >
          Return to Collections
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const activeImg = product.images[activeImageIdx] || product.images[0];

  const handleAddToCart = () => {
    const sizeToAdd = isSaree ? SAREE_FREE_SIZE : selectedSize;
    if (!sizeToAdd) {
      setSizeError(true);
      document.getElementById('size-selector')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    addToCart(product, sizeToAdd, selectedColor || product.colors[0].name, quantity, true);
  };

  const handleBuyNow = () => {
    const sizeToAdd = isSaree ? SAREE_FREE_SIZE : selectedSize;
    if (!sizeToAdd) {
      setSizeError(true);
      document.getElementById('size-selector')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    addToCart(product, sizeToAdd, selectedColor || product.colors[0].name, quantity, false);
    navigate('/checkout');
  };

  return (
    <div className="bg-[#F8F5F0] pb-20 lg:pb-0">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 pb-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#665F57] overflow-x-auto no-scrollbar">
          <Link to="/" className="hover:text-[#171717] whitespace-nowrap">Home</Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <Link
            to={`/shop?category=${product.category}`}
            className="hover:text-[#171717] whitespace-nowrap"
          >
            {product.categoryLabel}
          </Link>
          {curatedSaree && (
            <>
              <ChevronRight className="w-3 h-3 shrink-0" />
              <Link
                to="/collections/sarees"
                className="hover:text-[#171717] whitespace-nowrap"
              >
                Sarees
              </Link>
            </>
          )}
          {curatedTop && (
            <>
              <ChevronRight className="w-3 h-3 shrink-0" />
              <Link
                to="/collections/tops"
                className="hover:text-[#171717] whitespace-nowrap"
              >
                Tops Collection
              </Link>
            </>
          )}
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="text-[#171717] truncate">{product.name}</span>
        </nav>
      </div>

      {/* Main Split PDP */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 lg:sticky lg:top-24">
            {/* Thumbnails */}
            <div
              className={`grid ${
                product.images.length <= 2 ? 'grid-cols-2' : 'grid-cols-3'
              } sm:flex sm:flex-col gap-3 sm:w-24 shrink-0`}
            >
              {product.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImageIdx(i)}
                  aria-label={`View image ${i + 1} of ${product.name}`}
                  className={`aspect-[3/4] overflow-hidden border transition-all ${
                    activeImageIdx === i
                      ? 'border-[#171717] opacity-100'
                      : 'border-transparent opacity-65 hover:opacity-100'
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

            {/* Primary View */}
            <div className="flex-1 aspect-[3/4] bg-[#EFE9E0] overflow-hidden">
              <EditorialImage
                src={activeImg.src}
                alt={activeImg.alt}
                objectPosition={activeImg.objectPosition}
                filter={activeImg.filter}
                scale={activeImg.scale}
                backdrop={activeImg.backdrop}
                loading="eager"
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.12em] uppercase text-[#8F6F3E]">
              {product.categoryLabel}
              <span className="mx-2 text-[#B08D57]" aria-hidden="true">·</span>
              {product.subcategory}
            </p>

            <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl lg:text-[42px] text-[#171717] leading-[1.1]">
              {product.name}
            </h1>

            {/* Rating & SKU */}
            <div className="mt-3 flex items-center gap-3 text-xs text-[#665F57] tabular-nums">
              <span className="inline-flex items-center gap-1 text-[#171717] font-medium">
                <Star className="w-3.5 h-3.5 text-[#B08D57] fill-[#B08D57]" />
                {product.rating.toFixed(1)}
              </span>
              <span>{product.reviewCount} verified reviews</span>
              <span aria-hidden="true">·</span>
              <span>SKU {product.sku}</span>
            </div>

            {/* Price */}
            <div className="mt-5 pb-6 border-b border-[#E4DDD2] flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-medium text-[#171717]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-[#8E867C] line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              {product.discountPercent && (
                <span className="text-xs font-medium text-[#8F6F3E] tracking-[0.04em]">
                  Save {product.discountPercent}%
                </span>
              )}
              <span className="text-[11px] text-[#665F57] ml-auto">Inclusive of all taxes</span>
            </div>

            {/* Description */}
            <p className="mt-6 text-[15px] text-[#4E4740] leading-relaxed">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mt-7">
              <p className="text-xs text-[#665F57] mb-3">
                Colour: <span className="text-[#171717] font-medium">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      title={color.name}
                      aria-label={`Select colour ${color.name}`}
                      className={`w-8 h-8 rounded-full border p-0.5 transition-all ${
                        active
                          ? 'border-[#171717] scale-110'
                          : 'border-[#D8C8B5] hover:border-[#665F57]'
                      }`}
                    >
                      <span
                        className="block w-full h-full rounded-full"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection (Free Size pre-selected for Sarees, Required XS–XXL for apparel) */}
            <div id="size-selector" className="mt-7">
              {isSaree ? (
                <>
                  <p className="text-xs text-[#665F57] mb-3">
                    Size <span className="text-[#171717] font-medium">— {SAREE_FREE_SIZE}</span>
                  </p>
                  <button
                    type="button"
                    aria-pressed="true"
                    className="w-full h-11 px-4 text-xs font-medium border bg-[#171717] text-[#F8F5F0] border-[#171717] inline-flex items-center justify-center gap-2"
                  >
                    <Check className="w-3.5 h-3.5 text-[#B08D57] shrink-0" strokeWidth={2} />
                    <span>{SAREE_FREE_SIZE}</span>
                  </button>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs text-[#665F57]">
                      Select Size{' '}
                      {selectedSize ? (
                        <span className="text-[#171717] font-medium">— {selectedSize}</span>
                      ) : (
                        <span className="text-[#8E867C]">(Required)</span>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSizeGuideOpen(true)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#171717] underline underline-offset-4 decoration-[#B08D57] hover:text-[#8F6F3E]"
                    >
                      <Ruler className="w-3.5 h-3.5" strokeWidth={1.5} />
                      Size Guide
                    </button>
                  </div>
                  <div className="grid grid-cols-6 gap-2">
                    {product.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            setSelectedSize(size);
                            setSizeError(false);
                          }}
                          className={`h-11 text-xs font-medium border transition-colors ${
                            active
                              ? 'bg-[#171717] text-[#F8F5F0] border-[#171717]'
                              : sizeError
                              ? 'bg-white border-[#C48282] text-[#171717]'
                              : 'bg-white border-[#D8C8B5] text-[#171717] hover:border-[#171717]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                  {sizeError && (
                    <p className="mt-2 text-xs text-[#9C2F2F] font-medium">
                      Please select a garment size before adding this piece to your bag.
                    </p>
                  )}
                </>
              )}
            </div>

            {/* Quantity */}
            <div className="mt-7 flex items-center gap-4">
              <span className="text-xs text-[#665F57]">Quantity</span>
              <div className="flex items-center border border-[#D8C8B5] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#171717] hover:bg-[#F2EDE6]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#171717] hover:bg-[#F2EDE6]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 space-y-3">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 h-12 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.14em] uppercase font-medium transition-colors"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`w-12 h-12 border flex items-center justify-center transition-colors ${
                    wishlisted
                      ? 'border-[#B08D57] text-[#B08D57] bg-[#F2EDE6]'
                      : 'border-[#D8C8B5] bg-white text-[#171717] hover:border-[#171717]'
                  }`}
                >
                  <Heart
                    className="w-4 h-4"
                    strokeWidth={1.6}
                    fill={wishlisted ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-12 border border-[#171717] bg-transparent hover:bg-[#F2EDE6] text-[#171717] text-xs tracking-[0.14em] uppercase font-medium transition-colors"
              >
                Buy Now (Demo Checkout)
              </button>

              {curatedSaree && (
                <a
                  href={buildSareeModelWhatsAppUrl({
                    subcategoryName: curatedSaree.subcategoryHeading,
                    itemName: curatedSaree.title,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs tracking-[0.12em] uppercase font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  Order {curatedSaree.designModel} on WhatsApp
                </a>
              )}

              {curatedTop && (
                <a
                  href={buildTopModelWhatsAppUrl({
                    subcategoryName: curatedTop.categoryHeading,
                    itemName: curatedTop.title,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs tracking-[0.12em] uppercase font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  Order on WhatsApp
                </a>
              )}
            </div>

            {/* Subtle service notes */}
            <div className="mt-8 py-5 border-y border-[#E4DDD2] grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#B08D57]" strokeWidth={1.5} />
                <span className="text-[11px] text-[#554E46]">Free Shipping ₹3,999+</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <RotateCcw className="w-4 h-4 text-[#B08D57]" strokeWidth={1.5} />
                <span className="text-[11px] text-[#554E46]">14-Day Easy Exchange</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#B08D57]" strokeWidth={1.5} />
                <span className="text-[11px] text-[#554E46]">Demo Storefront</span>
              </div>
            </div>

            {/* Accordion Details */}
            <div className="mt-2 divide-y divide-[#E4DDD2]">
              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'details' ? null : 'details')}
                  className="w-full py-4 flex items-center justify-between text-left text-xs tracking-[0.1em] uppercase font-medium text-[#171717]"
                >
                  Product Information
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'details' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'details' && (
                  <div className="pb-4 space-y-2 text-sm text-[#554E46]">
                    <p><strong className="text-[#171717] font-medium">Fabric:</strong> {product.fabric}</p>
                    <p><strong className="text-[#171717] font-medium">Fit:</strong> {product.fit}</p>
                    <p><strong className="text-[#171717] font-medium">Origin:</strong> {product.origin}</p>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'care' ? null : 'care')}
                  className="w-full py-4 flex items-center justify-between text-left text-xs tracking-[0.1em] uppercase font-medium text-[#171717]"
                >
                  Garment Care
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'care' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'care' && (
                  <p className="pb-4 text-sm text-[#554E46]">{product.care}</p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
                  className="w-full py-4 flex items-center justify-between text-left text-xs tracking-[0.1em] uppercase font-medium text-[#171717]"
                >
                  Shipping &amp; Returns
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'shipping' && (
                  <p className="pb-4 text-sm text-[#554E46] leading-relaxed">
                    Dispatched in 2–3 business days in signature unbleached muslin wraps. Note:
                    this is a frontend demonstration storefront, so no physical shipments occur.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-[#E4DDD2] mt-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
              Complete The Look
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#171717]">
              You May Also Adore
            </h2>
          </div>
          <Link
            to={`/shop?category=${product.category}`}
            className="text-xs tracking-[0.1em] uppercase text-[#171717] hover:text-[#B08D57] whitespace-nowrap"
          >
            View Category
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      {/* Mobile sticky buy bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-[#F8F5F0]/96 backdrop-blur-md border-t border-[#E4DDD2] px-4 py-3 flex items-center gap-3">
        <div className="min-w-0">
          <p className="text-xs text-[#665F57] truncate">{product.name}</p>
          <p className="text-sm font-medium text-[#171717] tabular-nums">
            {formatINR(product.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="ml-auto h-10 px-6 bg-[#171717] text-[#F8F5F0] text-xs tracking-[0.1em] uppercase font-medium shrink-0"
        >
          Add to Cart
        </button>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="bg-[#F8F5F0] border border-[#E4DDD2] w-full max-w-lg p-6 sm:p-8 animate-fade-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-serif-display text-2xl text-[#171717]">Women’s Size Guide</h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="p-1 text-[#171717]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-[#665F57] mb-5">
              All body measurements are listed in inches. If you fall between sizes, we recommend
              sizing up for relaxed silhouettes.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse tabular-nums">
                <thead>
                  <tr className="border-b border-[#171717] text-xs tracking-[0.08em] uppercase text-[#665F57]">
                    <th className="py-2.5 text-left font-medium">Size</th>
                    <th className="py-2.5 text-left font-medium">Bust</th>
                    <th className="py-2.5 text-left font-medium">Waist</th>
                    <th className="py-2.5 text-left font-medium">Hips</th>
                    <th className="py-2.5 text-left font-medium">UK</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4DDD2]">
                  {SIZE_GUIDE_ROWS.map((row) => (
                    <tr key={row.size}>
                      <td className="py-2.5 font-medium text-[#171717]">{row.size}</td>
                      <td className="py-2.5 text-[#554E46]">{row.bust}</td>
                      <td className="py-2.5 text-[#554E46]">{row.waist}</td>
                      <td className="py-2.5 text-[#554E46]">{row.hips}</td>
                      <td className="py-2.5 text-[#554E46]">{row.uk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
