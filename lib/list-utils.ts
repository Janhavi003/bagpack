import { AppData, PackingList, TripType } from '@/types';
import { pct, uid } from './utils';

export function getListCategories(data: AppData, listId: string) {
  return data.categories
    .filter((c) => c.listId === listId)
    .sort((a, b) => a.order - b.order);
}

export function getListItems(data: AppData, listId: string) {
  const cats = getListCategories(data, listId);
  return data.items.filter((i) => cats.some((c) => c.id === i.categoryId));
}

export function getListStats(data: AppData, listId: string) {
  const items = getListItems(data, listId);
  const packed = items.filter((i) => i.packed).length;
  return { total: items.length, packed, progress: pct(packed, items.length) };
}

export function getDashboardStats(data: AppData) {
  const totalLists = data.lists.length;
  const allItems = data.items;
  const itemsPacked = allItems.filter((i) => i.packed).length;
  const activeTrips = data.lists.filter((l) => {
    const stats = getListStats(data, l.id);
    return stats.total > 0 && stats.packed < stats.total;
  }).length;
  const packingProgress = pct(itemsPacked, allItems.length);
  return { totalLists, itemsPacked, activeTrips, packingProgress };
}

export function filterLists(
  data: AppData,
  query: string,
  tripFilter: TripType | 'All'
) {
  const q = query.trim().toLowerCase();
  return [...data.lists]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .filter((l) => {
      const matchQuery =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.destination.toLowerCase().includes(q) ||
        l.tripType.toLowerCase().includes(q);
      const matchTrip = tripFilter === 'All' || l.tripType === tripFilter;
      return matchQuery && matchTrip;
    });
}

export function duplicateList(
  data: AppData,
  listId: string,
  overrides: Partial<PackingList>
): AppData | null {
  const list = data.lists.find((l) => l.id === listId);
  if (!list) return null;

  const cats = getListCategories(data, listId);
  const items = getListItems(data, listId);
  const now = new Date().toISOString();
  const newListId = uid();
  const catMap = new Map<string, string>();

  const newCats = cats.map((c) => {
    const id = uid();
    catMap.set(c.id, id);
    return { ...c, id, listId: newListId };
  });

  const newItems = items.map((i) => ({
    ...i,
    id: uid(),
    categoryId: catMap.get(i.categoryId)!,
    packed: false,
    createdAt: now,
    updatedAt: now,
  }));

  const newList: PackingList = {
    ...list,
    ...overrides,
    id: newListId,
    createdAt: now,
    updatedAt: now,
  };

  return {
    ...data,
    lists: [...data.lists, newList],
    categories: [...data.categories, ...newCats],
    items: [...data.items, ...newItems],
  };
}

export function deleteList(data: AppData, listId: string): AppData {
  const cats = getListCategories(data, listId);
  const catIds = new Set(cats.map((c) => c.id));
  return {
    ...data,
    lists: data.lists.filter((l) => l.id !== listId),
    categories: data.categories.filter((c) => c.listId !== listId),
    items: data.items.filter((i) => !catIds.has(i.categoryId)),
  };
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export const TRIP_FILTERS: (TripType | 'All')[] = [
  'All',
  'Weekend',
  'Business',
  'Beach',
  'Hiking',
  'Camping',
  'International',
  'Gym',
  'Custom',
];
