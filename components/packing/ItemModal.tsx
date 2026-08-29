'use client';

import { useState } from 'react';
import { Category, PackingItem, Priority } from '@/types';
import Modal from '@/components/ui/Modal';

interface ItemModalProps {
  item: PackingItem | null;
  categories: Category[];
  defaultCategoryId?: string;
  onClose: () => void;
  onSave: (values: {
    name: string;
    categoryId: string;
    quantity: number;
    notes: string;
    priority: Priority;
  }) => void;
}

export default function ItemModal({
  item,
  categories,
  defaultCategoryId,
  onClose,
  onSave,
}: ItemModalProps) {
  const [name, setName] = useState(item?.name ?? '');
  const [categoryId, setCategoryId] = useState(
    item?.categoryId ?? defaultCategoryId ?? categories[0]?.id ?? ''
  );
  const [quantity, setQuantity] = useState(item?.quantity ?? 1);
  const [notes, setNotes] = useState(item?.notes ?? '');
  const [priority, setPriority] = useState<Priority>(
    item?.priority ?? 'Normal'
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleSubmit() {
    if (!name.trim()) {
      setError('Item name is required.');
      return;
    }
    setLoading(true);
    onSave({
      name: name.trim(),
      categoryId,
      quantity: Math.max(1, quantity),
      notes: notes.trim(),
      priority,
    });
  }

  return (
    <Modal title={item ? 'Edit item' : 'Add item'} onClose={onClose}>
      <div className="form-grid">
        <div className="field full">
          <label htmlFor="item-name">Item name</label>
          <input
            id="item-name"
            autoFocus
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError('');
            }}
            placeholder="e.g. Phone charger"
          />
          <span className="error" role="alert">
            {error}
          </span>
        </div>
        <div className="field">
          <label htmlFor="item-category">Category</label>
          <select
            id="item-category"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="item-quantity">Quantity</label>
          <input
            id="item-quantity"
            type="number"
            min={1}
            value={quantity}
            onChange={(e) =>
              setQuantity(Math.max(1, Number(e.target.value) || 1))
            }
          />
        </div>
        <div className="field">
          <label htmlFor="item-priority">Priority</label>
          <select
            id="item-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="Low">Low</option>
            <option value="Normal">Normal</option>
            <option value="High">High</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="item-notes">Notes</label>
          <textarea
            id="item-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional packing notes…"
          />
        </div>
      </div>
      <div className="modal-actions">
        <button type="button" className="btn" onClick={onClose}>
          Cancel
        </button>
        <button
          type="button"
          className="btn primary"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Saving…' : item ? 'Save changes' : 'Add item'}
        </button>
      </div>
    </Modal>
  );
}
