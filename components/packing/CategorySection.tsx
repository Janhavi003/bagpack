'use client';

import {
  Briefcase,
  FileText,
  Folder,
  Laptop,
  Package,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { Category, PackingItem } from '@/types';
import { pct } from '@/lib/utils';
import ProgressBar from '@/components/ui/ProgressBar';
import PackingItemRow from '@/components/packing/PackingItemRow';
import EmptyState from '@/components/ui/EmptyState';

const CATEGORY_ICONS: Record<string, typeof Shirt> = {
  Clothing: Shirt,
  Toiletries: Sparkles,
  Electronics: Laptop,
  Documents: FileText,
  Essentials: Package,
  Work: Briefcase,
};

function CategoryIcon({ name }: { name: string }) {
  const Icon = CATEGORY_ICONS[name] ?? Folder;
  return <Icon size={16} aria-hidden="true" />;
}

interface CategorySectionProps {
  category: Category;
  items: PackingItem[];
  onToggle: (id: string) => void;
  onEdit: (item: PackingItem) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
  defaultOpen?: boolean;
}

export default function CategorySection({
  category,
  items,
  onToggle,
  onEdit,
  onDelete,
  onAdd,
  defaultOpen = true,
}: CategorySectionProps) {
  const packed = items.filter((i) => i.packed).length;
  const progress = pct(packed, items.length);

  return (
    <section className="category">
      <details open={defaultOpen}>
        <summary className="category-head">
          <div className="category-title">
            <span className="category-icon">
              <CategoryIcon name={category.name} />
            </span>
            <div>
              <h3>{category.name}</h3>
              <span className="muted">
                {packed}/{items.length} packed · {progress}%
              </span>
            </div>
          </div>
          <div className="category-head-actions">
            <ProgressBar
              value={progress}
              label={`${category.name} progress`}
              className="category-progress"
            />
            <button
              type="button"
              className="btn"
              onClick={(e) => {
                e.preventDefault();
                onAdd();
              }}
            >
              Add item
            </button>
          </div>
        </summary>
        <div className="items">
          {items.length ? (
            items.map((item) => (
              <PackingItemRow
                key={item.id}
                item={item}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          ) : (
            <EmptyState
              icon={<Package size={20} />}
              title="No items yet"
              description={`Add your first ${category.name.toLowerCase()} item to this list.`}
            />
          )}
        </div>
      </details>
    </section>
  );
}
