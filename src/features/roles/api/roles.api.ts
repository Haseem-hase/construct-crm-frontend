import { apiClient } from '@/src/lib/api/client';
import { GetRolesResponse, GetRoleResponse, GetGlobalRolesResponse, GetGlobalRoleResponse, CreateRoleRequest, UpdateRoleRequest } from '../types/roles.types';

export const rolesApi = {
  // GET the list of global role templates.
  getGlobalRoles: async (): Promise<GetGlobalRolesResponse> => {
    const response = await apiClient.get<GetGlobalRolesResponse>('/roles/global');
    return response.data;
  },
  // GET one global role template by ID.
  getGlobalRole: async (id: string): Promise<GetGlobalRoleResponse> => (await apiClient.get<GetGlobalRoleResponse>(`/roles/global/${id}`)).data,
  // POST a global role template.
  createGlobalRole: async (payload: CreateRoleRequest): Promise<GetGlobalRoleResponse> => (await apiClient.post<GetGlobalRoleResponse>('/roles/global', payload)).data,
  // PATCH a global role template.
  updateGlobalRole: async (id: string, payload: UpdateRoleRequest): Promise<GetGlobalRoleResponse> => (await apiClient.patch<GetGlobalRoleResponse>(`/roles/global/${id}`, payload)).data,
  // DELETE a global role template.
  deleteGlobalRole: async (id: string) => (await apiClient.delete<{ success: boolean; message: string; data: { role: unknown } }>(`/roles/global/${id}`)).data,
  // GET the roles available in the organization.
  getRoles: async (): Promise<GetRolesResponse> => {
    const response = await apiClient.get<GetRolesResponse>('/roles');
    return response.data;
  },
  
  // GET one organization role by ID.
  getRole: async (id: string): Promise<GetRoleResponse> => {
    const response = await apiClient.get<GetRoleResponse>(`/roles/${id}`);
    return response.data;
  },

  // POST a new organization role.
  createRole: async (payload: CreateRoleRequest): Promise<GetRoleResponse> => {
    const response = await apiClient.post<GetRoleResponse>('/roles', payload);
    return response.data;
  },

  // PATCH an organization role and its supplied permissions.
  updateRole: async (id: string, payload: UpdateRoleRequest): Promise<GetRoleResponse> => {
    const response = await apiClient.patch<GetRoleResponse>(`/roles/${id}`, payload);
    return response.data;
  },

  // DELETE an organization role by ID.
  deleteRole: async (id: string): Promise<{ success: boolean; message: string; data?: any }> => {
    const response = await apiClient.delete<{ success: boolean; message: string; data?: any }>(`/roles/${id}`);
    return response.data;
  },
};
