'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import { useAppData } from '@/hooks/useAppData';
import { useAuth } from '@/hooks/useAuth';
import { templates } from '@/lib/templates';
import { uid } from '@/lib/utils';
import { TripType } from '@/types';

export default function NewListPage() {
  const { session, ready: authReady } = useAuth();
  const { data, ready, persist } = useAppData(session?.username);
  const router = useRouter();
  const [template, setTemplate] = useState('blank');
  const [name, setName] = useState('');
  const [tripType, setTripType] = useState<TripType>('Weekend');
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError('List name is required.');
      return;
    }
    if (!data || !session) return;

    setLoading(true);
    const now = new Date().toISOString();
    const id = uid();

    const next = {
      ...data,
      lists: [
        ...data.lists,
        {
          id,
          userId: session.username,
          name: name.trim(),
          destination: destination.trim(),
          tripType,
          startDate,
          endDate,
          description: description.trim(),
          createdAt: now,
          updatedAt: now,
        },
      ],
      categories: [...data.categories],
      items: [...data.items],
    };

    const t = templates.find((x) => x.id === template);
    if (t) {
      t.categories.forEach((cat, order) => {
        const cid = uid();
        next.categories.push({ id: cid, listId: id, name: cat.name, order });
        cat.items.forEach((it) =>
          next.items.push({
            id: uid(),
            categoryId: cid,
            name: it.name,
            quantity: it.quantity || 1,
            notes: it.notes || '',
            priority: it.priority || 'Normal',
            packed: false,
            createdAt: now,
            updatedAt: now,
          })
        );
      });
    }

    persist(next);
    router.push(`/dashboard/lists/${id}`);
  }

  if (!authReady || !session || !ready) {
    return (
      <AppShell>
        <div className="container form-page">
          <div className="skeleton" style={{ height: 400, borderRadius: 18 }} />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="container form-page">
        <Link href="/dashboard" className="back">
          <ArrowLeft size={17} /> Back to dashboard
        </Link>
        <span className="eyebrow">New packing list</span>
        <h1>Create a list you&apos;ll want to reuse.</h1>
        <p className="muted">
          Start blank or use a template as a strong first draft.
        </p>

        <form className="card form-card" onSubmit={submit} noValidate>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="start-from">Start from</label>
              <select
                id="start-from"
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
              >
                <option value="blank">Blank list</option>
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field full">
              <label htmlFor="list-name">List name</label>
              <input
                id="list-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder="Goa Weekend — April"
                aria-invalid={!!error}
              />
              <span className="error" role="alert">
                {error}
              </span>
            </div>
            <div className="field">
              <label htmlFor="trip-type">Trip type</label>
              <select
                id="trip-type"
                value={tripType}
                onChange={(e) => setTripType(e.target.value as TripType)}
              >
                {[
                  'Weekend',
                  'Business',
                  'Beach',
                  'Hiking',
                  'Camping',
                  'International',
                  'Gym',
                  'Custom',
                ].map((x) => (
                  <option key={x} value={x}>
                    {x}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="destination">Destination</label>
              <input
                id="destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Goa, India"
              />
            </div>
            <div className="field">
              <label htmlFor="start-date">Start date</label>
              <input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="end-date">End date</label>
              <input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <div className="field full">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional notes about this trip…"
              />
            </div>
          </div>
          <div className="modal-actions">
            <Link href="/dashboard" className="btn">
              Cancel
            </Link>
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? 'Creating…' : 'Create list'}
            </button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
