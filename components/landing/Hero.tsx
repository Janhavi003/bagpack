import { Sparkles } from 'lucide-react';
import ProductPreview from '@/components/marketing/ProductPreview';
import StartPackingLink from '@/components/landing/StartPackingLink';

export default function Hero() {
  return (
    <section className="hero" id="product">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow">
            <Sparkles size={12} aria-hidden="true" />
            Reusable packing lists
          </span>
          <h1>Pack once. Reuse forever.</h1>
          <p>
            Create reusable packing lists for every kind of trip, keep your
            essentials organized, and never start packing from scratch again.
          </p>
          <div className="hero-actions">
            <StartPackingLink />
            <a href="#how-it-works" className="btn">
              See how it works
            </a>
          </div>
        </div>
        <ProductPreview />
      </div>
    </section>
  );
}
