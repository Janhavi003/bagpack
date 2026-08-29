'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import TemplateCard from '@/components/templates/TemplateCard';
import EmptyState from '@/components/ui/EmptyState';
import Toast from '@/components/ui/Toast';
import { useAppData } from '@/hooks/useAppData';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import { templates } from '@/lib/templates';
import { uid } from '@/lib/utils';

export default function TemplatesPage() {
  const { session, ready: authReady } = useAuth();
  const { data, ready, persist } = useAppData(session?.username);
  const router = useRouter();
  const { message, show } = useToast();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  function useTemplate(id: string) {
    const t = templates.find((x) => x.id === id);
    if (!t || !data || !session) return;

    setLoadingId(id);
    const now = new Date().toISOString();
    const listId = uid();
    const categories = [...data.categories];
    const items = [...data.items];

    t.categories.forEach((c, order) => {
      const cid = uid();
      categories.push({ id: cid, listId, name: c.name, order });
      c.items.forEach((i) =>
        items.push({
          id: uid(),
          categoryId: cid,
          name: i.name,
          quantity: i.quantity || 1,
          notes: i.notes || '',
          priority: i.priority || 'Normal',
          packed: false,
          createdAt: now,
          updatedAt: now,
        })
      );
    });

    persist({
      ...data,
      lists: [
        ...data.lists,
        {
          id: listId,
          userId: session.username,
          name: t.name,
          destination: '',
          tripType: t.tripType,
          startDate: '',
          endDate: '',
          description: t.description,
          createdAt: now,
          updatedAt: now,
        },
      ],
      categories,
      items,
    });

    show('List created from template');
    router.push(`/dashboard/lists/${listId}`);
  }

  if (!authReady || !session || !ready) {
    return (
      <AppShell>
        <div className="container">
          <div className="template-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 220, borderRadius: 18 }} />
            ))}
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="container">
        <div className="page-header-row">
          <div>
            <span className="eyebrow">Template library</span>
            <h1>Start with a proven packing setup.</h1>
            <p className="muted">
              Useful starting points you can customize after choosing one.
            </p>
          </div>
          <Link href="/dashboard/lists/new" className="btn primary">
            <Plus size={16} /> Blank list
          </Link>
        </div>

        {templates.length === 0 ? (
          <EmptyState
            icon={<Plus size={22} />}
            title="No templates available"
            description="Templates will appear here when they're added to the library."
            action={{ label: 'Create blank list', href: '/dashboard/lists/new' }}
          />
        ) : (
          <div className="template-grid">
            {templates.map((t) => (
              <TemplateCard
                key={t.id}
                template={t}
                onUse={useTemplate}
                loading={loadingId === t.id}
              />
            ))}
          </div>
        )}
      </div>
      <Toast message={message} />
    </AppShell>
  );
}
