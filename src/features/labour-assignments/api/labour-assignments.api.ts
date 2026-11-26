import { apiClient } from '@/src/lib/api/client';
import type { ApiEnvelope } from '@/src/features/projects/api/projects.api';

// Describes an API worker booking with its contractor and project details.
export type ApiLabourAssignment = { id: string; labourId: string; contractorProjectAssignmentId: string; startDate: string; endDate: string; status: 'ACTIVE' | 'COMPLETED' | 'CANCELLED'; notes: string | null; labour: { id: string; fullName: string; phone: string; professionId: string; organization?: { id: string; name: string } }; assignment: { id: string; project: { id: string; projectCode: string; name: string; organization?: { id: string; name: string } }; contractor: { id: string; contractorCode: string; fullName: string; organization?: { id: string; name: string } } }; createdAt: string };
// Describes the worker, contractor assignment, and dates sent for a booking.
export type LabourAssignmentPayload = { labourId: string; contractorProjectAssignmentId: string; startDate: string; endDate: string; notes?: string };
export const labourAssignmentsApi = {
  // GET the list of labour assignments.
  async list() { return (await apiClient.get<ApiEnvelope<{ assignments: ApiLabourAssignment[] }>>('/labour-assignments')).data.data.assignments; },
  // GET one labour assignment by ID.
  async get(id: string) { return (await apiClient.get<ApiEnvelope<{ assignment: ApiLabourAssignment }>>(`/labour-assignments/${id}`)).data.data.assignment; },
  // POST a new worker booking under a contractor assignment.
  async create(payload: LabourAssignmentPayload) { return (await apiClient.post<ApiEnvelope<{ assignment: ApiLabourAssignment }>>('/labour-assignments', payload)).data.data.assignment; },
  // PATCH the booking details or status of a labour assignment.
  async update(id: string, payload: Partial<LabourAssignmentPayload> & { status?: ApiLabourAssignment['status'] }) { return (await apiClient.patch<ApiEnvelope<{ assignment: ApiLabourAssignment }>>(`/labour-assignments/${id}`, payload)).data.data.assignment; },
};
