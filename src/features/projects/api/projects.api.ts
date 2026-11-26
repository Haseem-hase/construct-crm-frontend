import type { ProjectImageDetails } from '../types/project.types';
import { apiClient } from '@/src/lib/api/client';

// Wraps the API response with a success flag, message, and typed data.
export type ApiEnvelope<T> = { success: boolean; message: string; data: T };
// Lists the project status codes used by the backend.
export type ApiProjectStatus = 'PLANNING' | 'ACTIVE' | 'ON_HOLD' | 'COMPLETED' | 'CANCELLED';
// Describes a customer linked to a project, including their relationship and primary flag.
export type ApiProjectCustomer = { id: string; customerId: string; relationshipType: 'OWNER' | 'CLIENT' | 'DEVELOPER' | 'INVESTOR' | 'PARTNER' | 'OTHER'; isPrimary: boolean; customer?: { id: string; name: string; customerCode: string; type: string; country?: string | null; city?: string | null } };
// Describes a saved project image returned by the API.
export type ApiProjectImage = ProjectImageDetails & { id: string; imageUrl: string; alt: string | null; isCover: boolean; position: number };
// Describes a project record returned by the backend.
export type ApiProject = {
  id: string; projectCode: string; name: string; description: string | null; status: ApiProjectStatus;
  organization?: { id: string; name: string };
  country: string; city: string | null; address: string | null; plannedStartDate: string | null; plannedEndDate: string | null;
  actualStartDate: string | null; actualEndDate: string | null; progress: number; areaSqFt?: number | null; budget: number | null; imageUrl: string | null;
  createdAt: string; projectCustomers?: ApiProjectCustomer[]; images?: ApiProjectImage[];
};
// Represents an existing gallery image or a new image file in the project editor.
export type ProjectGalleryItem = ProjectImageDetails & (
  | { source: 'existing'; id: string; isCover: boolean }
  | { source: 'upload'; uploadIndex: number; isCover: boolean; alt?: string }
  | { source: 'url'; url: string; isCover: boolean; alt?: string });
// Describes the project fields and gallery items submitted to the API.
export type ProjectPayload = {
  name: string; description?: string | null; imageUrl?: string | null; images?: File[]; imageGallery?: ProjectGalleryItem[]; status?: ApiProject['status']; country: string; city?: string | null; address?: string | null;
  plannedStartDate?: string | null; plannedEndDate?: string | null; progress?: number; areaSqFt?: number | null; budget?: number | null; customerId?: string;
};

// Builds the project request body and packages any new gallery files for upload.
const projectPayload = (payload: Partial<ProjectPayload>) => {
  const { images, imageGallery, ...fields } = payload;
  if (imageGallery === undefined && !images?.length) return fields;

  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined) formData.append(key, value === null ? 'null' : String(value));
  });
  if (imageGallery !== undefined) formData.append('imageGallery', JSON.stringify(imageGallery));
  images?.forEach(file => formData.append('images', file));
  return formData;
};

export const projectsApi = {
  // GET the list of projects.
  async list() { return (await apiClient.get<ApiEnvelope<ApiProject[]>>('/projects')).data.data; },
  // GET one project by ID.
  async get(id: string) { return (await apiClient.get<ApiEnvelope<ApiProject>>(`/projects/${id}`)).data.data; },
  // POST a new project with its details and optional gallery uploads.
  async create(payload: ProjectPayload) { return (await apiClient.post<ApiEnvelope<ApiProject>>('/projects', projectPayload(payload))).data.data; },
  // PATCH a project with changed details or gallery items.
  async update(id: string, payload: Partial<ProjectPayload>) { return (await apiClient.patch<ApiEnvelope<ApiProject>>(`/projects/${id}`, projectPayload(payload))).data.data; },
  // DELETE a project by ID and return the API response.
  async remove(id: string) { return (await apiClient.delete<ApiEnvelope<boolean>>(`/projects/${id}`)).data; },
  // GET the customers linked to a project.
  async getCustomers(id: string) { return (await apiClient.get<ApiEnvelope<ApiProjectCustomer[]>>(`/projects/${id}/customers`)).data.data; },
  // POST a customer link as the primary owner of a project.
  async addCustomer(id: string, customerId: string) { return (await apiClient.post<ApiEnvelope<ApiProjectCustomer>>(`/projects/${id}/customers`, { customerId, relationshipType: 'OWNER', isPrimary: true })).data.data; },
  // PATCH the relationship type or primary flag on a project customer link.
  async updateCustomerRelationship(id: string, relationshipId: string, payload: { relationshipType?: ApiProjectCustomer['relationshipType']; isPrimary?: boolean }) { return (await apiClient.patch<ApiEnvelope<ApiProjectCustomer>>(`/projects/${id}/customers/${relationshipId}`, payload)).data.data; },
};
