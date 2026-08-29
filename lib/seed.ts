import { AppData } from '@/types';
import { uid } from './utils';

export function seedData(): AppData {
  const now = new Date().toISOString();
  const l1 = uid();
  const l2 = uid();

  const c = (listId: string, name: string, order: number) => ({
    id: uid(),
    listId,
    name,
    order,
  });

  const cats = [
    c(l1, 'Clothing', 0),
    c(l1, 'Toiletries', 1),
    c(l1, 'Electronics', 2),
    c(l1, 'Documents', 3),
    c(l2, 'Clothing', 0),
    c(l2, 'Work', 1),
    c(l2, 'Documents', 2),
    c(l2, 'Toiletries', 3),
  ];

  const goaItems: [string, number, number, boolean][] = [
    ['T-shirts', 0, 3, true],
    ['Shorts', 0, 1, true],
    ['Swimwear', 0, 1, false],
    ['Toothbrush', 1, 1, true],
    ['Sunscreen', 1, 1, true],
    ['Deodorant', 1, 1, true],
    ['Phone charger', 2, 1, true],
    ['Power bank', 2, 1, false],
    ['Headphones', 2, 1, true],
    ['Passport / ID', 3, 1, true],
    ['Boarding passes', 3, 1, false],
  ];

  const bizItems: [string, number, number, boolean][] = [
    ['Business shirts', 4, 3, true],
    ['Trousers', 4, 2, true],
    ['Formal shoes', 4, 1, true],
    ['Belt', 4, 1, false],
    ['Laptop', 5, 1, true],
    ['Laptop charger', 5, 1, true],
    ['Notebook', 5, 1, true],
    ['Pen', 5, 1, false],
    ['ID / Passport', 6, 1, true],
    ['Tickets', 6, 1, false],
    ['Toothbrush', 7, 1, true],
    ['Deodorant', 7, 1, false],
  ];

  const mapItems = (rows: [string, number, number, boolean][]) =>
    rows.map(([name, catIdx, quantity, packed]) => ({
      id: uid(),
      categoryId: cats[catIdx].id,
      name,
      quantity,
      notes: '',
      priority: 'Normal' as const,
      packed,
      createdAt: now,
      updatedAt: now,
    }));

  return {
    lists: [
      {
        id: l1,
        userId: 'test-user',
        name: 'Goa Weekend',
        destination: 'Goa, India',
        tripType: 'Weekend',
        startDate: '2026-09-04',
        endDate: '2026-09-06',
        description: 'A sunny weekend by the coast.',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: l2,
        userId: 'test-user',
        name: 'Bangalore Business Trip',
        destination: 'Bengaluru, India',
        tripType: 'Business',
        startDate: '2026-09-10',
        endDate: '2026-09-12',
        description: 'Client meetings and focused work.',
        createdAt: now,
        updatedAt: now,
      },
    ],
    categories: cats,
    items: [...mapItems(goaItems), ...mapItems(bizItems)],
  };
}
