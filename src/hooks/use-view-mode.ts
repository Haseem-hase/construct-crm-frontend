'use client';

/**
 * useViewMode gives the contractor, customer, labour, and project lists a
 * shared grid/list preference. It returns the current view and a setter.
 *
 * The first render defaults to list. After mounting, the hook reads the URL.
 * The value ?view=grid selects the grid and other values fall back to list.
 * Changing the view replaces the current history entry and preserves other
 * query parameters and the hash. The popstate listener resyncs the view when
 * the user navigates through history, and is removed when the hook unmounts.
 */
import { useCallback, useEffect, useState } from 'react';
import type { ViewMode } from '@/src/components/ui/view-mode-toggle';

function readViewMode(): ViewMode {
  return new URLSearchParams(window.location.search).get('view') === 'grid' ? 'grid' : 'list';
}

export function useViewMode() {
  const [viewMode, setViewModeState] = useState<ViewMode>('list');

  useEffect(() => {
    const syncFromUrl = () => setViewModeState(readViewMode());
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const setViewMode = useCallback((mode: ViewMode) => {
    const url = new URL(window.location.href);
    if (mode === 'list') url.searchParams.delete('view');
    else url.searchParams.set('view', mode);
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    setViewModeState(mode);
  }, []);

  return [viewMode, setViewMode] as const;
}
