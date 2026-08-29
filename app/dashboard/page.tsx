'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LayoutTemplate, Plus, Search } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import SearchInput from '@/components/layout/SearchInput';
import StatsCards from '@/components/dashboard/StatsCards';
import ListCard from '@/components/dashboard/ListCard';
import EmptyState from '@/components/ui/EmptyState';
import { DashboardSkeleton } from '@/components/ui/Skeleton';
import Toast from '@/components/ui/Toast';
import ReuseModal from '@/components/packing/ReuseModal';
import { useAppData } from '@/hooks/useAppData';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import { useDebounce } from '@/hooks/useDebounce';
import {
  TRIP_FILTERS,
  deleteList,
  duplicateList,
  filterLists,
  getDashboardStats,
  getGreeting,
} from '@/lib/list-utils';

export default function DashboardPage() {
  const { session, ready: authReady } = useAuth();
  const { data, ready, persist } = useAppData(session?.username);
  const router = useRouter();
  const { message, show } = useToast();
  const [search, setSearch] = useState('');
  const [tripFilter, setTripFilter] = useState<(typeof TRIP_FILTERS)[number]>('All');
  const [reuseListId, setReuseListId] = useState<string | null>(null);
  const debouncedSearch = useDebounce(search);

  if (!authReady || !session || !ready || !data) {
    return (
      <AppShell>
        <div className="container">
          <DashboardSkeleton />
        </div>
      </AppShell>
    );
  }

  const stats = getDashboardStats(data);
  const lists = filterLists(data, debouncedSearch, tripFilter);
  const reuseList = reuseListId
    ? data.lists.find((l) => l.id === reuseListId)
    : null;

  function handleDelete(id: string) {
    if (!data) return;
    persist(deleteList(data, id));
    show('List deleted');
  }

  function handleReuseConfirm(values: {
    name: string;
    destination: string;
    startDate: string;
    endDate: string;
  }) {
    if (!reuseListId || !data) return;
    const next = duplicateList(data, reuseListId, values);
    if (!next) {
      show('Unable to reuse list. Try again.');
      return;
    }
    persist(next);
    const newList = next.lists[next.lists.length - 1];
    setReuseListId(null);
    show('Reusable copy created');
    router.push(`/dashboard/lists/${newList.id}`);
  }

  return (
    <AppShell
      search={
        <SearchInput value={search} onChange={setSearch} />
      }
    >
      <div className="container">
        <section className="welcome">
          <div>
            <span className="eyebrow">Overview</span>
            <h1>
              {getGreeting()}, {session.username} 👋
            </h1>
            <p className="muted">Ready for your next trip?</p>
          </div>
          <div className="welcome-actions">
            <Link href="/dashboard/lists/new" className="btn primary">
              <Plus size={16} />
              Create new list
            </Link>
            <Link href="/dashboard/templates" className="btn">
              <LayoutTemplate size={16} />
              Browse templates
            </Link>
          </div>
        </section>

        <StatsCards {...stats} />

        <div className="toolbar">
          <h2 className="section-heading">Recent packing lists</h2>
          <div className="filters" role="group" aria-label="Filter by trip type">
            {TRIP_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`pill ${tripFilter === f ? 'active' : ''}`}
                onClick={() => setTripFilter(f)}
                aria-pressed={tripFilter === f}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {lists.length === 0 ? (
          debouncedSearch || tripFilter !== 'All' ? (
            <EmptyState
              icon={<Search size={22} />}
              title="No lists found"
              description="Try adjusting your search or filter to find what you're looking for."
              action={{ label: 'Create new list', href: '/dashboard/lists/new' }}
            />
          ) : (
            <EmptyState
              icon={<Plus size={22} />}
              title="No packing lists yet"
              description="Create your first reusable packing list or start from a template."
              action={{ label: 'Create your first list', href: '/dashboard/lists/new' }}
            />
          )
        ) : (
          <div className="list-grid">
            {lists.map((list) => (
              <ListCard
                key={list.id}
                list={list}
                data={data}
                onDelete={handleDelete}
                onReuse={setReuseListId}
              />
            ))}
          </div>
        )}
      </div>

      {reuseList && (
        <ReuseModal
          list={reuseList}
          onClose={() => setReuseListId(null)}
          onConfirm={handleReuseConfirm}
        />
      )}
      <Toast message={message} />
    </AppShell>
  );
}
