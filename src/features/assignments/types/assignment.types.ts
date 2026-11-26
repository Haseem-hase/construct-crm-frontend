// Lists the status labels used for contractor assignments in the UI.
export type AssignmentStatus =
  | 'PENDING'
  | 'ACTIVE'
  | 'ON_HOLD'
  | 'COMPLETED'
  | 'TERMINATED'
  | 'CANCELLED';

// Describes a contractor assignment in the frontend display model.
export interface Assignment {
  id: string;
  projectId: string;
  projectCode: string;
  projectName: string;
  organizationName?: string;
  contractorId: string;
  contractorCode: string;
  contractorName: string;
  responsibilityIds: string[];
  responsibilityNames: string[];
  scope: string;
  startDate?: string;
  endDate?: string;
  status: AssignmentStatus;
  notes?: string;
  createdAt: string;
}
