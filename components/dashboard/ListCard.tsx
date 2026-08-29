'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Copy, MoreHorizontal, RotateCcw, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { AppData, PackingList } from '@/types';
import { getListStats } from '@/lib/list-utils';
import { formatDate } from '@/lib/utils';
import ProgressBar from '@/components/ui/ProgressBar';
import Modal from '@/components/ui/Modal';

interface ListCardProps {
  list: PackingList;
  data: AppData;
  onDelete: (id: string) => void;
  onReuse: (id: string) => void;
}

export default function ListCard({ list, data, onDelete, onReuse }: ListCardProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const stats = getListStats(data, list.id);

  return (
    <article className="list-card">
      <div className="list-card-top">
        <div>
          <span className="tag">{list.tripType}</span>
          <h3>
            <Link href={`/dashboard/lists/${list.id}`}>{list.name}</Link>
          </h3>
          <p className="muted list-destination">
            {list.destination || 'No destination set'}
          </p>
        </div>
        <div className="card-menu-wrap">
          <button
            type="button"
            className="btn icon-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={`Actions for ${list.name}`}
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
                    onReuse(list.id);
                  }}
                >
                  <RotateCcw size={14} /> Reuse list
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    router.push(`/dashboard/lists/${list.id}`);
                  }}
                >
                  <Copy size={14} /> Open list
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
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="meta">
        <span>{stats.total} items</span>
        <span>{stats.packed} packed</span>
      </div>
      <div className="progress-row">
        <span>Progress</span>
        <span>{stats.progress}%</span>
      </div>
      <ProgressBar value={stats.progress} label={`${list.name} progress`} />
      <div className="card-actions">
        <span className="muted">
          Updated {formatDate(list.updatedAt)}
        </span>
        <Link href={`/dashboard/lists/${list.id}`} className="btn">
          Open
        </Link>
      </div>

      {confirmDelete && (
        <Modal title="Delete list?" onClose={() => setConfirmDelete(false)}>
          <p className="muted">
            This will permanently delete &ldquo;{list.name}&rdquo; and all its
            items. This action cannot be undone.
          </p>
          <div className="modal-actions">
            <button
              type="button"
              className="btn"
              onClick={() => setConfirmDelete(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn danger"
              onClick={() => {
                onDelete(list.id);
                setConfirmDelete(false);
              }}
            >
              Delete list
            </button>
          </div>
        </Modal>
      )}
    </article>
  );
}
