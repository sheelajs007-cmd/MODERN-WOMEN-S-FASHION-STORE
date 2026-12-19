import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MEDIA } from '../data/products';
import EditorialImage from '../components/EditorialImage';

const BRAND_VALUES = [
  {
    number: '01',
    title: 'Timeless Silhouettes',
    description:
      'Every piece is pattern-cut to endure beyond fleeting seasons—honouring fluid drape, clean proportion, and effortless movement.',
  },
  {
    number: '02',
    title: 'Natural Heirloom Textiles',
    description:
      'From Grade-6A mulberry silk and European flax linen to handwoven Varanasi Katan zari, we choose tactile fabrics that age gracefully.',
  },
  {
    number: '03',
    title: 'Mindful Craftsmanship',
    description:
      'Small-batch production in partner ateliers across Mumbai, Jaipur, Chanderi, and Varanasi ensures exacting stitchwork and finishing.',
  },
  {
    number: '04',
    title: 'Quiet Confidence',
    description:
      'Never loud or hurried. Our palette of cream, ivory, warm beige, antique gold, and obsidian lets the woman wearing ÉLORA shine first.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F8F5F0]">
      {/* Hero Banner */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#8F6F3E] mb-4">
              Our House &amp; Heritage
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl text-[#171717] leading-[1.06]">
              Elegance Begins With You.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#4E4740] leading-relaxed">
              ÉLORA celebrates the beauty of modern femininity through timeless designs, elegant
              details and effortless style. Our collections are designed for women who express
              confidence and individuality through fashion.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="h-12 px-8 bg-[#171717] hover:bg-[#2A2826] text-[#F8F5F0] text-xs tracking-[0.14em] uppercase font-medium inline-flex items-center gap-2 transition-colors"
              >
                Explore Collections
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/contact"
                className="h-12 px-8 border border-[#D8C8B5] hover:border-[#171717] text-[#171717] text-xs tracking-[0.14em] uppercase inline-flex items-center transition-colors"
              >
                Visit Atelier
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:aspect-[3/4] max-h-[600px] w-full overflow-hidden bg-[#EFE9E0]">
              <EditorialImage
                src={MEDIA.ethnic}
                alt="ÉLORA handwoven ivory and gold Banarasi silk saree heritage craftsmanship"
                objectPosition="center 16%"
                loading="eager"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="bg-white border-y border-[#EAE3D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="max-w-xl mb-14">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E] mb-2">
              Philosophy
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] text-[#171717]">
              Four Pillars of ÉLORA
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {BRAND_VALUES.map((val) => (
              <div key={val.number} className="pt-6 border-t border-[#D8C8B5]">
                <span className="font-serif-display text-2xl text-[#B08D57]">{val.number}.</span>
                <h3 className="mt-3 font-serif-display text-2xl text-[#171717]">{val.title}</h3>
                <p className="mt-3 text-sm text-[#554E46] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Editorial Split */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 aspect-[16/10] bg-[#EFE9E0]">
            <EditorialImage
              src={MEDIA.hero}
              alt="Sunlit architectural courtyard campaign showcasing fluid silk tailoring"
              objectPosition="56% 20%"
              className="w-full h-full"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col justify-center space-y-5 p-2 lg:p-6">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#8F6F3E]">
              Exclusively For Women
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#171717] leading-tight">
              From Indian Handlooms to Contemporary Eveningwear
            </h2>
            <p className="text-sm sm:text-[15px] text-[#554E46] leading-relaxed">
              Whether dressing for a quiet morning presentation in a crisp linen co-ord, a
              sun-drenched festive gathering in Chanderi silk, or a black-tie evening in sculpted
              velvet, ÉLORA unites heritage artistry with clean international restraint.
            </p>
            <div className="pt-2 grid grid-cols-3 gap-4 border-t border-[#E4DDD2] tabular-nums">
              <div className="pt-4">
                <p className="font-serif-display text-3xl text-[#171717]">32</p>
                <p className="text-xs text-[#665F57] mt-0.5">Curated Designs</p>
              </div>
              <div className="pt-4">
                <p className="font-serif-display text-3xl text-[#171717]">4</p>
                <p className="text-xs text-[#665F57] mt-0.5">Artisan Clusters</p>
              </div>
              <div className="pt-4">
                <p className="font-serif-display text-3xl text-[#171717]">100%</p>
                <p className="text-xs text-[#665F57] mt-0.5">Women’s Edit</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
