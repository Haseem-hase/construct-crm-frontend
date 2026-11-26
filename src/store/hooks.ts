/**
 * These typed wrappers are the usual way for React components to use Redux
 * in this app. useAppSelector reads from the store with RootState as the
 * state shape. useAppDispatch returns the configured dispatch type, which
 * includes support for async thunks as well as plain actions.
 *
 * Both types come from store.ts, so the hooks follow the actual store
 * configuration and components can use them without repeating annotations.
 * They require a StoreProvider above the component in the React tree.
 */
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
