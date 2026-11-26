import { apiClient } from '@/src/lib/api/client';
import {
  GetContractorsResponse,
  GetContractorResponse,
  CreateContractorRequest,
  UpdateContractorRequest,
} from '../types/contractor.types';

export const contractorsApi = {
  // GET the list of contractors.
  getContractors: async (): Promise<GetContractorsResponse> => {
    const response = await apiClient.get<GetContractorsResponse>('/contractors');
    return response.data;
  },

  // GET one contractor by ID.
  getContractorById: async (id: string): Promise<GetContractorResponse> => {
    const response = await apiClient.get<GetContractorResponse>(`/contractors/${id}`);
    return response.data;
  },

  // POST a new contractor, optionally with a profile image.
  createContractor: async (payload: CreateContractorRequest, image?: File): Promise<GetContractorResponse> => {
    const response = await apiClient.post<GetContractorResponse>('/contractors', image ? toMultipart(payload, image) : payload);
    return response.data;
  },

  // PATCH an existing contractor, optionally with a profile image.
  updateContractor: async (id: string, payload: UpdateContractorRequest, image?: File): Promise<GetContractorResponse> => {
    const response = await apiClient.patch<GetContractorResponse>(`/contractors/${id}`, image ? toMultipart(payload, image) : payload);
    return response.data;
  },
};

// Packs form fields and the selected image into a multipart upload.
function toMultipart(payload: CreateContractorRequest | UpdateContractorRequest, image: File) {
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value === null) formData.append(key, '');
    else if (value !== undefined) formData.append(key, String(value));
  });
  formData.append('image', image);
  return formData;
}
