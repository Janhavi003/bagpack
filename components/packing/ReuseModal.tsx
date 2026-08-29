'use client';

import { useState } from 'react';
import { Copy } from 'lucide-react';
import { PackingList } from '@/types';
import Modal from '@/components/ui/Modal';

interface ReuseModalProps {
  list: PackingList;
  onClose: () => void;
  onConfirm: (values: {
    name: string;
    destination: string;
    startDate: string;
    endDate: string;
  }) => void;
}

export default function ReuseModal({ list, onClose, onConfirm }: ReuseModalProps) {
  const [name, setName] = useState(`${list.name} — Copy`);
  const [destination, setDestination] = useState(list.destination);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);

  function handleSubmit() {
    if (!name.trim()) return;
    setLoading(true);
    onConfirm({
      name: name.trim(),
      destination: destination.trim(),
      startDate,
      endDate,
    });
  }

  return (
    <Modal title={`Reuse ${list.name}?`} onClose={onClose}>
      <div className="notice">
        Create a fresh copy of this packing list. Your items and categories will
        be preserved, while packed states are reset.
      </div>
      <div className="form-grid">
        <div className="field full">
          <label htmlFor="reuse-name">New list name</label>
          <input
            id="reuse-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={`${list.name} — Copy`}
          />
        </div>
        <div className="field full">
          <label htmlFor="reuse-destination">Destination</label>
          <input
            id="reuse-destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Goa, India"
          />
        </div>
        <div className="field">
          <label htmlFor="reuse-start">Start date</label>
          <input
            id="reuse-start"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="reuse-end">End date</label>
          <input
            id="reuse-end"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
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
          disabled={loading || !name.trim()}
        >
          <Copy size={15} />
          {loading ? 'Creating…' : 'Create reusable copy'}
        </button>
      </div>
    </Modal>
  );
}
