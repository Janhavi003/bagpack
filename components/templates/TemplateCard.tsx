'use client';

import {
  Briefcase,
  Globe,
  Mountain,
  Palmtree,
  Tent,
  TreePine,
} from 'lucide-react';
import { Template, TripType } from '@/types';
import { Copy } from 'lucide-react';

const TEMPLATE_ICONS: Record<string, typeof Palmtree> = {
  weekend: TreePine,
  business: Briefcase,
  beach: Palmtree,
  hiking: Mountain,
  camping: Tent,
  international: Globe,
};

interface TemplateCardProps {
  template: Template;
  onUse: (id: string) => void;
  loading?: boolean;
}

export default function TemplateCard({
  template,
  onUse,
  loading,
}: TemplateCardProps) {
  const Icon = TEMPLATE_ICONS[template.id] ?? Briefcase;
  const itemCount = template.categories.reduce(
    (n, c) => n + c.items.length,
    0
  );

  return (
    <article className="template-card card">
      <div className="template-card-top">
        <span className="template-icon">
          <Icon size={20} aria-hidden="true" />
        </span>
        <span className="tag">{template.tripType as TripType}</span>
      </div>
      <h3>{template.name}</h3>
      <p className="muted">{template.description}</p>
      <div className="meta">
        <span>{itemCount} items</span>
        <span>{template.categories.length} categories</span>
      </div>
      <button
        type="button"
        className="btn primary"
        onClick={() => onUse(template.id)}
        disabled={loading}
      >
        <Copy size={15} />
        {loading ? 'Creating…' : 'Use template'}
      </button>
    </article>
  );
}
