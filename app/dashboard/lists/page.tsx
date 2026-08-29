'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import SearchInput from '@/components/layout/SearchInput';
import ListCard from '@/components/dashboard/ListCard';
import EmptyState from '@/components/ui/EmptyState';
import ReuseModal from '@/components/packing/ReuseModal';
import Toast from '@/components/ui/Toast';
import { DashboardSkeleton } from '@/components/ui/Skeleton';
import { useAppData } from '@/hooks/useAppData';
import { useAuth } from '@/hooks/useAuth';
import { useDebounce } from '@/hooks/useDebounce';
import { useToast } from '@/hooks/useToast';
import {
  TRIP_FILTERS,
  deleteList,
  duplicateList,
  filterLists,
} from '@/lib/list-utils';

export default function ListsPage() {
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

  const lists = filterLists(data, debouncedSearch, tripFilter);
  const reuseList = reuseListId
    ? data.lists.find((list) => list.id === reuseListId)
    : null;

  function handleReuse(values: {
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
    const newList = next.lists.at(-1);
    setReuseListId(null);
    if (newList) router.push(`/dashboard/lists/${newList.id}`);
  }

  return (
    <AppShell search={<SearchInput value={search} onChange={setSearch} />}>
      <div className="container">
        <div className="page-header-row">
          <div>
            <span className="eyebrow">My Lists</span>
            <h1>Every trip, ready when you are.</h1>
            <p className="muted">
              Keep your packing routines organized, then reuse them whenever you travel.
            </p>
          </div>
          <Link href="/dashboard/lists/new" className="btn primary">
            <Plus size={16} /> Create new list
          </Link>
        </div>

        <div className="toolbar">
          <h2 className="section-heading">Packing lists</h2>
          <div className="filters" role="group" aria-label="Filter by trip type">
            {TRIP_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`pill ${tripFilter === filter ? 'active' : ''}`}
                onClick={() => setTripFilter(filter)}
                aria-pressed={tripFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {lists.length === 0 ? (
          debouncedSearch || tripFilter !== 'All' ? (
            <EmptyState
              icon={<Search size={22} />}
              title="No lists found"
              description="Try another search term or adjust the trip-type filter."
              action={{ label: 'Create new list', href: '/dashboard/lists/new' }}
            />
          ) : (
            <EmptyState
              icon={<Plus size={22} />}
              title="No packing lists yet"
              description="Create a reusable list or start from one of the templates."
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
                onDelete={(id) => {
                  persist(deleteList(data, id));
                  show('List deleted');
                }}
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
          onConfirm={handleReuse}
        />
      )}
      <Toast message={message} />
    </AppShell>
  );
}
