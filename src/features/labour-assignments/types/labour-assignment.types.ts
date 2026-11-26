// Lists the active, completed, and cancelled status codes for worker bookings.
export type LabourAssignmentStatus = 'ACTIVE' | 'COMPLETED' | 'CANCELLED';

// Describes a worker booking in the frontend display model.
export interface LabourAssignment {
  id: string;
  labourId: string;
  labourName: string;
  labourPhone: string;
  professionId: string;
  professionName: string;
  contractorProjectAssignmentId: string;
  contractorId: string;
  contractorCode: string;
  contractorName: string;
  projectId: string;
  projectCode: string;
  projectName: string;
  organizationName?: string;
  startDate?: string;
  endDate?: string;
  status: LabourAssignmentStatus;
  notes?: string;
  createdAt: string;
}
