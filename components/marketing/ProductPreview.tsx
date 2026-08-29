import { Check } from 'lucide-react';
import ProgressBar from '@/components/ui/ProgressBar';

const PREVIEW_ITEMS = [
  { name: 'T-shirts', packed: true, qty: 3 },
  { name: 'Shorts', packed: true },
  { name: 'Toothbrush', packed: true },
  { name: 'Phone charger', packed: false },
];

const CATEGORIES = ['Clothing', 'Toiletries', 'Electronics', 'Documents'];

export default function ProductPreview() {
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock-top">
        <div>
          <div className="mock-title">Goa Weekend</div>
          <div className="muted mock-sub">11 items · Goa, India</div>
        </div>
        <span className="tag">Weekend</span>
      </div>
      <div className="mock-progress">
        <div className="progress-row">
          <span>72% packed</span>
          <span>8 / 11</span>
        </div>
        <ProgressBar value={72} label="Packing progress preview" />
      </div>
      <div className="mock-categories">
        {CATEGORIES.map((cat) => (
          <span key={cat} className="mock-cat">
            {cat}
          </span>
        ))}
      </div>
      <div className="mock-list">
        {PREVIEW_ITEMS.map((item) => (
          <div className="mock-item" key={item.name}>
            <span className={`check ${item.packed ? 'done' : ''}`}>
              {item.packed && <Check size={13} />}
            </span>
            <span className={item.packed ? 'muted packed-text' : ''}>
              {item.name}
              {item.qty ? ` × ${item.qty}` : ''}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
