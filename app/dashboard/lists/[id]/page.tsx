'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Copy,
  MoreHorizontal,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import ProgressBar from '@/components/ui/ProgressBar';
import CategorySection from '@/components/packing/CategorySection';
import ItemModal from '@/components/packing/ItemModal';
import ReuseModal from '@/components/packing/ReuseModal';
import Toast from '@/components/ui/Toast';
import Modal from '@/components/ui/Modal';
import EmptyState from '@/components/ui/EmptyState';
import { ListSkeleton } from '@/components/ui/Skeleton';
import { useAppData } from '@/hooks/useAppData';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import {
  deleteList,
  duplicateList,
  getListCategories,
  getListItems,
  getListStats,
} from '@/lib/list-utils';
import { uid } from '@/lib/utils';
import { PackingItem, Priority, TripType } from '@/types';

export default function ListPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: listId } = use(params);
  const router = useRouter();
  const { session, ready: authReady } = useAuth();
  const { data, ready, persist } = useAppData(session?.username);
  const { message, show } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PackingItem | null>(null);
  const [defaultCategoryId, setDefaultCategoryId] = useState<string>();
  const [reuseOpen, setReuseOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [deleteItemId, setDeleteItemId] = useState<string | null>(null);
  const [editListOpen, setEditListOpen] = useState(false);
  const [listName, setListName] = useState('');
  const [destination, setDestination] = useState('');
  const [tripType, setTripType] = useState<TripType>('Weekend');

  if (!authReady || !session || !ready || !data) {
    return (
      <AppShell>
        <div className="container list-page">
          <ListSkeleton />
        </div>
      </AppShell>
    );
  }

  const list = data.lists.find((l) => l.id === listId);
  if (!list) {
    return (
      <AppShell>
        <div className="container list-page">
          <EmptyState
            icon={<Trash2 size={22} />}
            title="List not found"
            description="This packing list may have been deleted or doesn't exist."
            action={{ label: 'Back to dashboard', href: '/dashboard' }}
          />
        </div>
      </AppShell>
    );
  }

  const categories = getListCategories(data, list.id);
  const items = getListItems(data, list.id);
  const stats = getListStats(data, list.id);

  function updateItems(nextItems: PackingItem[], msg?: string) {
    if (!data || !list) return;
    const now = new Date().toISOString();
    persist({
      ...data,
      items: nextItems,
      lists: data.lists.map((l) =>
        l.id === list.id ? { ...l, updatedAt: now } : l
      ),
    });
    if (msg) show(msg);
  }

  function handleToggle(itemId: string) {
    if (!data) return;
    updateItems(
      data.items.map((i) =>
        i.id === itemId ? { ...i, packed: !i.packed } : i
      )
    );
  }

  function handleSaveItem(values: {
    name: string;
    categoryId: string;
    quantity: number;
    notes: string;
    priority: Priority;
  }) {
    if (!data) return;
    const now = new Date().toISOString();
    const nextItems = editing
      ? data.items.map((i) =>
          i.id === editing.id ? { ...i, ...values, updatedAt: now } : i
        )
      : [
          ...data.items,
          {
            id: uid(),
            ...values,
            packed: false,
            createdAt: now,
            updatedAt: now,
          },
        ];
    updateItems(nextItems, editing ? 'Item updated' : 'Item added');
    setModalOpen(false);
    setEditing(null);
  }

  function handleReuse(values: {
    name: string;
    destination: string;
    startDate: string;
    endDate: string;
  }) {
    if (!data || !list) return;
    const next = duplicateList(data, list.id, values);
    if (!next) {
      show('Unable to create copy. Try again.');
      return;
    }
    persist(next);
    const newList = next.lists[next.lists.length - 1];
    show('Reusable copy created');
    router.push(`/dashboard/lists/${newList.id}`);
  }

  function handleResetProgress() {
    if (!data) return;
    const catIds = new Set(categories.map((c) => c.id));
    updateItems(
      data.items.map((i) =>
        catIds.has(i.categoryId) ? { ...i, packed: false } : i
      ),
      'Packing progress reset'
    );
    setConfirmReset(false);
  }

  function openAdd(categoryId?: string) {
    setEditing(null);
    setDefaultCategoryId(categoryId);
    setModalOpen(true);
  }

  function openListEdit() {
    if (!list) return;
    setListName(list.name);
    setDestination(list.destination);
    setTripType(list.tripType);
    setEditListOpen(true);
  }

  function saveListEdit() {
    if (!data || !list || !listName.trim()) return;
    persist({ ...data, lists: data.lists.map((candidate) => candidate.id === list.id ? { ...candidate, name: listName.trim(), destination: destination.trim(), tripType, updatedAt: new Date().toISOString() } : candidate) });
    setEditListOpen(false);
    show('List updated');
  }

  return (
    <AppShell>
      <div className="container list-page">
        <Link href="/dashboard" className="back">
          <ArrowLeft size={17} /> Back to dashboard
        </Link>

        <div className="list-head">
          <div>
            <span className="eyebrow">{list.tripType}</span>
            <h1>{list.name}</h1>
            <div className="muted">
              {list.destination || 'No destination set'}
            </div>
          </div>
          <div className="head-actions">
            <button type="button" className="btn" onClick={() => setReuseOpen(true)}>
              <RotateCcw size={15} /> Reuse
            </button>
            <button type="button" className="btn" onClick={openListEdit}>
              <Pencil size={15} /> Edit
            </button>
            <button
              type="button"
              className="btn primary"
              onClick={() => openAdd()}
            >
              <Plus size={15} /> Add item
            </button>
            <div className="card-menu-wrap">
              <button
                type="button"
                className="btn icon-btn"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="More actions"
              >
                <MoreHorizontal size={16} />
              </button>
              {menuOpen && (
                <>
                  <div
                    className="card-menu-backdrop"
                    onClick={() => setMenuOpen(false)}
                    role="presentation"
                  />
                  <div className="card-menu" role="menu">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        setReuseOpen(true);
                      }}
                    >
                      <Copy size={14} /> Duplicate list
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        setConfirmReset(true);
                      }}
                    >
                      <RotateCcw size={14} /> Reset progress
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      className="danger"
                      onClick={() => {
                        setMenuOpen(false);
                        setConfirmDelete(true);
                      }}
                    >
                      <Trash2 size={14} /> Delete list
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="overall">
          <div className="overall-line">
            <strong>
              {stats.packed} / {stats.total} items packed
            </strong>
            <strong>{stats.progress}% packed</strong>
          </div>
          <ProgressBar
            value={stats.progress}
            label={`${list.name} packing progress`}
          />
        </div>

        {categories.length === 0 ? (
          <div className="empty">
            <div className="empty-icon" aria-hidden="true">
              <Plus size={22} />
            </div>
            <h3>No items yet</h3>
            <p>Add your first item to start building this packing list.</p>
            <button type="button" className="btn primary" onClick={() => openAdd()}>
              Add first item
            </button>
          </div>
        ) : (
          categories.map((cat) => (
            <CategorySection
              key={cat.id}
              category={cat}
              items={items.filter((i) => i.categoryId === cat.id)}
              onToggle={handleToggle}
              onEdit={(item) => {
                setEditing(item);
                setModalOpen(true);
              }}
              onDelete={setDeleteItemId}
              onAdd={() => openAdd(cat.id)}
            />
          ))
        )}

        {stats.total > 0 && stats.packed === stats.total && (
          <div className="completed-banner">
            <strong>All packed!</strong>
            <span className="muted">
              Everything is ready. Reuse this list for your next trip.
            </span>
            <button
              type="button"
              className="btn primary"
              onClick={() => setReuseOpen(true)}
            >
              <RotateCcw size={14} /> Reuse this list
            </button>
          </div>
        )}
      </div>

      {modalOpen && (
        <ItemModal
          item={editing}
          categories={categories}
          defaultCategoryId={defaultCategoryId}
          onClose={() => {
            setModalOpen(false);
            setEditing(null);
          }}
          onSave={handleSaveItem}
        />
      )}

      {reuseOpen && (
        <ReuseModal
          list={list}
          onClose={() => setReuseOpen(false)}
          onConfirm={handleReuse}
        />
      )}

      {confirmDelete && (
        <Modal title="Delete this list?" onClose={() => setConfirmDelete(false)}>
          <p className="muted">
            This will permanently delete &ldquo;{list.name}&rdquo; and all its
            items.
          </p>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={() => setConfirmDelete(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn danger"
              onClick={() => {
                persist(deleteList(data, list.id));
                show('List deleted');
                router.push('/dashboard');
              }}
            >
              Delete list
            </button>
          </div>
        </Modal>
      )}

      {confirmReset && (
        <Modal title="Reset packing progress?" onClose={() => setConfirmReset(false)}>
          <p className="muted">
            All items will be marked as not packed. Your list and items will
            remain unchanged.
          </p>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
            <button type="button" className="btn primary" onClick={handleResetProgress}>
              Reset progress
            </button>
          </div>
        </Modal>
      )}

      {deleteItemId && (
        <Modal title="Delete this item?" onClose={() => setDeleteItemId(null)}>
          <p className="muted">This item will be removed from the list.</p>
          <div className="modal-actions"><button type="button" className="btn" onClick={() => setDeleteItemId(null)}>Cancel</button><button type="button" className="btn danger" onClick={() => { updateItems(data.items.filter((item) => item.id !== deleteItemId), 'Item deleted'); setDeleteItemId(null); }}>Delete item</button></div>
        </Modal>
      )}

      {editListOpen && (
        <Modal title="Edit packing list" onClose={() => setEditListOpen(false)}>
          <div className="form-grid">
            <div className="field full"><label htmlFor="edit-list-name">List name</label><input id="edit-list-name" value={listName} onChange={(event) => setListName(event.target.value)} /></div>
            <div className="field"><label htmlFor="edit-destination">Destination</label><input id="edit-destination" value={destination} onChange={(event) => setDestination(event.target.value)} /></div>
            <div className="field"><label htmlFor="edit-trip-type">Trip type</label><select id="edit-trip-type" value={tripType} onChange={(event) => setTripType(event.target.value as TripType)}>{['Weekend','Business','Beach','Hiking','Camping','International','Gym','Custom'].map((type) => <option key={type} value={type}>{type}</option>)}</select></div>
          </div>
          <div className="modal-actions"><button type="button" className="btn" onClick={() => setEditListOpen(false)}>Cancel</button><button type="button" className="btn primary" onClick={saveListEdit}>Save changes</button></div>
        </Modal>
      )}

      <Toast message={message} />
    </AppShell>
  );
}
