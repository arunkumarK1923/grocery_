import { useSyncExternalStore } from "react";

export interface User { email: string; name: string; }
type State = { user: User | null };

let state: State = { user: null };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const auth = {
  signIn(email: string) {
    const name = email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    state = { user: { email, name } };
    emit();
  },
  signOut() { state = { user: null }; emit(); },
  subscribe(fn: () => void) { listeners.add(fn); return () => listeners.delete(fn); },
  get() { return state; },
};

export function useAuth() {
  return useSyncExternalStore(auth.subscribe, auth.get, auth.get);
}
