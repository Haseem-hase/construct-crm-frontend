'use client';

/**
 * The root Next.js layout uses StoreProvider to make the shared Redux store
 * available throughout the app. It renders its children inside the
 * React Redux Provider, so descendant client components can read state and
 * dispatch actions through the typed hooks. The store configuration comes
 * from store.ts, and the provider supplies it through React context.
 */
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
