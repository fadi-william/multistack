'use client';
import { useSyncExternalStore } from 'react';
import { isLanguageId, type LanguageId } from '@/lib/languages';

export type ViewMode = 'tabs' | 'compare';

export interface LangPrefs {
  lang: LanguageId;
  other: LanguageId;
  mode: ViewMode;
}

const KEY = 'multistack:prefs';
const DEFAULTS: LangPrefs = { lang: 'java', other: 'kotlin', mode: 'tabs' };

let cache: LangPrefs | null = null;
const listeners = new Set<() => void>();

function read(): LangPrefs {
  if (cache) return cache;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<LangPrefs>;
    cache = {
      lang: isLanguageId(raw.lang) ? raw.lang : DEFAULTS.lang,
      other: isLanguageId(raw.other) ? raw.other : DEFAULTS.other,
      mode: raw.mode === 'compare' ? 'compare' : 'tabs',
    };
  } catch {
    cache = DEFAULTS;
  }
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function setLangPrefs(update: Partial<LangPrefs>) {
  const next = { ...read(), ...update };
  if (next.other === next.lang) {
    next.other = next.lang === 'java' ? 'kotlin' : 'java';
  }
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage unavailable (private mode): keep the choice for this visit only
  }
  listeners.forEach((l) => l());
}

export function useLangPrefs(): LangPrefs {
  return useSyncExternalStore(subscribe, read, () => DEFAULTS);
}
