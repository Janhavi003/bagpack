import { AppData } from '@/types';

const LEGACY_DATA_KEY = 'bagpack-data-v1';
const userDataKey = (username: string) => `bagpack_data_${username.toLowerCase()}`;

export const emptyAppData = (): AppData => ({ lists: [], categories: [], items: [] });

function isAppData(value: unknown): value is AppData {
  if (!value || typeof value !== 'object') return false;
  const data = value as Partial<AppData>;
  return Array.isArray(data.lists) && Array.isArray(data.categories) && Array.isArray(data.items);
}

export function loadData(username: string): AppData | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(userDataKey(username));
    if (!raw) return null;
    const data: unknown = JSON.parse(raw);
    return isAppData(data) ? data : null;
  } catch {
    return null;
  }
}

export function saveData(username: string, data: AppData): boolean {
  if (typeof window === 'undefined') return false;
  try {
    localStorage.setItem(userDataKey(username), JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function hasLegacyData(): boolean {
  return typeof window !== 'undefined' && localStorage.getItem(LEGACY_DATA_KEY) !== null;
}
