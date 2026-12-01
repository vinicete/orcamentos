import { useSyncExternalStore } from 'react';

export type ListView = 'lista' | 'colunas';

const STORAGE_KEY = 'lancamentos-visao';
const CHANGE_EVENT = 'lancamentos-visao';

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getSnapshot(): ListView {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'colunas' ? 'colunas' : 'lista';
  } catch {
    return 'lista';
  }
}

export function useListView() {
  const view = useSyncExternalStore(subscribe, getSnapshot, (): ListView => 'lista');

  function setView(next: ListView) {
    localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return [view, setView] as const;
}
