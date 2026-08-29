'use client';

import { Check, Pencil, Trash2 } from 'lucide-react';
import { PackingItem } from '@/types';
import PriorityBadge from '@/components/ui/PriorityBadge';

interface PackingItemRowProps {
  item: PackingItem;
  onToggle: (id: string) => void;
  onEdit: (item: PackingItem) => void;
  onDelete: (id: string) => void;
}

export default function PackingItemRow({
  item,
  onToggle,
  onEdit,
  onDelete,
}: PackingItemRowProps) {
  return (
    <div className={`item ${item.packed ? 'is-packed' : ''}`}>
      <button
        type="button"
        className={`check ${item.packed ? 'done' : ''}`}
        onClick={() => onToggle(item.id)}
        aria-label={`Mark ${item.name} as ${item.packed ? 'not packed' : 'packed'}`}
        aria-pressed={item.packed}
      >
        {item.packed && <Check size={13} aria-hidden="true" />}
      </button>
      <div className="item-main">
        <div className={`item-name ${item.packed ? 'packed' : ''}`}>
          {item.name}
          {item.quantity > 1 && (
            <span className="item-qty">× {item.quantity}</span>
          )}
          <PriorityBadge priority={item.priority} />
        </div>
        {item.notes && <div className="item-note">{item.notes}</div>}
      </div>
      <div className="item-actions">
        <button
          type="button"
          className="btn icon-btn"
          onClick={() => onEdit(item)}
          aria-label={`Edit ${item.name}`}
        >
          <Pencil size={14} />
        </button>
        <button
          type="button"
          className="btn icon-btn danger"
          onClick={() => onDelete(item.id)}
          aria-label={`Delete ${item.name}`}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
