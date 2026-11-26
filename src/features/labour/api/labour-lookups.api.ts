import { apiClient } from '@/src/lib/api/client';
import type { ApiEnvelope } from '@/src/features/projects/api/projects.api';

// Represents an ID and label for a form option.
export type LookupItem = { id: string; name: string };
export const labourLookupsApi = {
  // GET the professions available for labour profiles.
  async professions() { return (await apiClient.get<ApiEnvelope<{ professions: LookupItem[] }>>('/professions')).data.data.professions; },
};
