import { apiClient } from '@/src/lib/api/client';
import type { ApiEnvelope } from '@/src/features/projects/api/projects.api';

// Describes a worker record returned by the API, including their profession.
export type ApiLabour = { id: string; fullName: string; phone: string; email: string | null; professionId: string; profession: { id: string; name: string }; organization?: { id: string; name: string }; country: string; city: string; address: string | null; dateOfBirth: string | null; emergencyContactName: string | null; emergencyContactPhone: string | null; joiningDate: string | null; status: 'ACTIVE' | 'INACTIVE'; profileImageUrl: string | null; notes: string | null };
// Describes the worker fields submitted to the API.
export type LabourPayload = Partial<Omit<ApiLabour, 'id' | 'profession'>> & { fullName: string; phone: string; professionId: string; country: string; city: string };
export const labourApi = {
  // GET the list of labour records.
  async list() { return (await apiClient.get<ApiEnvelope<{ labours: ApiLabour[] }>>('/labours')).data.data.labours; },
  // GET one labour record by ID.
  async get(id: string) { return (await apiClient.get<ApiEnvelope<{ labour: ApiLabour }>>(`/labours/${id}`)).data.data.labour; },
  // POST a new labour record, optionally with a profile image.
  async create(payload: LabourPayload, image?: File) { return (await apiClient.post<ApiEnvelope<{ labour: ApiLabour }>>('/labours', image ? toMultipart(payload, image) : payload)).data.data.labour; },
  // PATCH an existing labour record, optionally with a profile image.
  async update(id: string, payload: Partial<LabourPayload>, image?: File) { return (await apiClient.patch<ApiEnvelope<{ labour: ApiLabour }>>(`/labours/${id}`, image ? toMultipart(payload, image) : payload)).data.data.labour; },
};

// Packs form fields and the selected image into a multipart upload.
function toMultipart(payload: LabourPayload | Partial<LabourPayload>, image: File) {
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) formData.append(key, String(value));
  });
  formData.append('image', image);
  return formData;
}
