import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const onClient = () => true;
const onServer = () => false;

// Keep the server and the first client render in agreement. Enable React-only
// controls after hydration so they cannot silently swallow early clicks.
export function useHydrated() {
  return useSyncExternalStore(subscribe, onClient, onServer);
}
