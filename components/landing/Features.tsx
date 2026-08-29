import {
  Copy,
  FolderTree,
  Gauge,
  RotateCcw,
  LayoutTemplate,
  Search,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Copy,
    title: 'Reusable Lists',
    description:
      'Create a packing list once and reuse it for future trips without rebuilding from scratch.',
  },
  {
    icon: FolderTree,
    title: 'Smart Organization',
    description:
      'Keep clothing, toiletries, electronics, documents, and essentials neatly grouped.',
  },
  {
    icon: Gauge,
    title: 'Packing Progress',
    description:
      'See exactly how much of your list is packed with clear progress at a glance.',
  },
  {
    icon: RotateCcw,
    title: 'Quick Reset',
    description:
      'Reuse a completed list without manually unchecking every item one by one.',
  },
  {
    icon: LayoutTemplate,
    title: 'Templates',
    description:
      'Start quickly with useful trip templates for weekend, business, beach, and more.',
  },
  {
    icon: Search,
    title: 'Search & Organization',
    description:
      'Find lists quickly by name, destination, or trip type when your library grows.',
  },
];

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <span className="eyebrow">Features</span>
        <h2>Everything you need to pack with confidence.</h2>
        <p className="section-lead">
          Bagpack is built around one idea: your best packing list should get
          better every time you travel.
        </p>
        <div className="cards">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <article className="card" key={title}>
              <div className="feature-icon">
                <Icon size={18} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
