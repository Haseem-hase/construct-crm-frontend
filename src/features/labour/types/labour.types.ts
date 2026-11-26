// Lists the active and inactive status codes for workers.
export type LabourStatus = 'ACTIVE' | 'INACTIVE';

// Describes a worker in the frontend display model.
export interface Labour {
  id: string;
  organizationName?: string;
  professionId: string;
  professionName: string;
  fullName: string;
  phone: string;
  email?: string;
  dateOfBirth?: string;
  country: string;
  city: string;
  address?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  joiningDate?: string;
  status: LabourStatus;
  profileImageUrl?: string;
  notes?: string;
}
