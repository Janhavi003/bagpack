import { describe, it, expect } from 'vitest';
import { pct } from '../lib/utils';
import {
  duplicateList,
  filterLists,
  getDashboardStats,
  getListStats,
} from '../lib/list-utils';
import { seedData } from '../lib/seed';

describe('progress', () => {
  it('calculates percentage', () => {
    expect(pct(18, 25)).toBe(72);
  });

  it('handles empty total', () => {
    expect(pct(0, 0)).toBe(0);
  });
});

describe('list stats', () => {
  const data = seedData();

  it('returns list item counts', () => {
    const listId = data.lists[0].id;
    const stats = getListStats(data, listId);
    expect(stats.total).toBe(11);
    expect(stats.packed).toBe(8);
    expect(stats.progress).toBe(73);
  });

  it('returns dashboard aggregates', () => {
    const stats = getDashboardStats(data);
    expect(stats.totalLists).toBe(2);
    expect(stats.itemsPacked).toBe(16);
  });
});

describe('filterLists', () => {
  const data = seedData();

  it('filters by name', () => {
    const results = filterLists(data, 'goa', 'All');
    expect(results).toHaveLength(1);
    expect(results[0].name).toBe('Goa Weekend');
  });

  it('filters by trip type', () => {
    const results = filterLists(data, '', 'Business');
    expect(results).toHaveLength(1);
    expect(results[0].tripType).toBe('Business');
  });
});

describe('duplicateList', () => {
  const data = seedData();

  it('copies items and resets packed state', () => {
    const listId = data.lists[0].id;
    const next = duplicateList(data, listId, {
      name: 'Goa Copy',
      destination: 'Goa, India',
      startDate: '',
      endDate: '',
    });

    expect(next).not.toBeNull();
    expect(next!.lists).toHaveLength(3);

    const newList = next!.lists[2];
    const stats = getListStats(next!, newList.id);
    expect(stats.total).toBe(11);
    expect(stats.packed).toBe(0);
    expect(stats.progress).toBe(0);
  });
});
