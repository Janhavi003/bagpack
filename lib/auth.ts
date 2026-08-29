import { AuthSession, LocalAccount } from '@/types';

const ACCOUNTS_KEY = 'bagpack_accounts';
const SESSION_KEY = 'bagpack_session';
const encoder = new TextEncoder();

function toBase64(bytes: Uint8Array) {
  return btoa(String.fromCharCode(...bytes));
}

function fromBase64(value: string) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

export function normalizeUsername(username: string) {
  return username.trim().toLowerCase();
}

export function displayUsername(username: string) {
  return username.trim();
}

export function loadAccounts(): LocalAccount[] {
  if (typeof window === 'undefined') return [];
  try {
    const data: unknown = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? '[]');
    if (!Array.isArray(data)) return [];
    return data.filter(
      (account): account is LocalAccount =>
        typeof account?.username === 'string' && typeof account?.passwordHash === 'string' && typeof account?.salt === 'string'
    );
  } catch {
    return [];
  }
}

async function hashPassword(password: string, salt: Uint8Array) {
  const bytes = await crypto.subtle.digest('SHA-256', new Uint8Array([...salt, ...encoder.encode(password)]));
  return toBase64(new Uint8Array(bytes));
}

export async function createAccount(usernameInput: string, password: string) {
  const username = normalizeUsername(usernameInput);
  if (loadAccounts().some((account) => account.username === username)) return { ok: false as const, error: 'That username is already registered.' };
  try {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const account: LocalAccount = { username, passwordHash: await hashPassword(password, salt), salt: toBase64(salt), createdAt: new Date().toISOString() };
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...loadAccounts(), account]));
    setSession({ username });
    return { ok: true as const, username };
  } catch {
    return { ok: false as const, error: 'Unable to save your account. Please try again.' };
  }
}

export async function signIn(usernameInput: string, password: string) {
  const account = loadAccounts().find((candidate) => candidate.username === normalizeUsername(usernameInput));
  if (!account) return { ok: false as const, error: 'Incorrect username or password.' };
  try {
    const hash = await hashPassword(password, fromBase64(account.salt));
    if (hash !== account.passwordHash) return { ok: false as const, error: 'Incorrect username or password.' };
    setSession({ username: account.username });
    return { ok: true as const, username: account.username };
  } catch {
    return { ok: false as const, error: 'Unable to sign in. Please try again.' };
  }
}

export function getSession(): AuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const data: unknown = JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null');
    return data && typeof data === 'object' && typeof (data as AuthSession).username === 'string' ? data as AuthSession : null;
  } catch {
    return null;
  }
}

export function setSession(session: AuthSession) { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); }
export function signOut() { localStorage.removeItem(SESSION_KEY); }
