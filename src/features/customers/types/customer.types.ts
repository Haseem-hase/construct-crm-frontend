// Lists the customer categories accepted by the API.
export type CustomerType = 'COMPANY' | 'GOVERNMENT' | 'INDIVIDUAL' | 'OTHER';
// Lists the active and inactive labels used by the customer UI.
export type CustomerStatus = 'Active' | 'Inactive';

// Describes a customer record and its organization and parent relationships.
export interface Customer {
  id: string;
  organizationId?: string;
  organization?: { id: string; name: string };
  customerCode: string;
  name: string;
  type: CustomerType;
  profileImageUrl?: string | null;
  country?: string;
  city: string;
  address?: string | null;
  isActive?: boolean;
  parentCustomerId?: string | null;
  createdAt: string;
  updatedAt?: string;
  
  // Temporary fields for UI compatibility until Phase 4
  status?: CustomerStatus;
  email?: string;
  phone?: string;
  alternativePhone?: string;
}

// Describes the fields sent when creating a customer.
export interface CreateCustomerRequest {
  name: string;
  type: CustomerType;
  profileImageUrl?: string;
  country: string;
  city: string;
  address?: string;
  parentCustomerId?: string;
}

// Describes the fields that can be changed on a customer.
export interface UpdateCustomerRequest extends Partial<CreateCustomerRequest> {
  isActive?: boolean;
}

// Describes the API response for retrieving customers.
export interface GetCustomersResponse {
  success: boolean;
  message: string;
  data: {
    customers: Customer[];
  };
}

// Describes the API response for retrieving a single customer.
export interface GetCustomerResponse {
  success: boolean;
  message: string;
  data: {
    customer: Customer;
  };
}

// Describes a contact linked to a customer, including their primary-contact flag.
export interface CustomerContact {
  id: string;
  customerId: string;
  name: string;
  designation: string;
  phone: string;
  otherPhone?: string | null;
  email: string;
  profileImageUrl?: string | null;
  isPrimary: boolean;
  createdAt: string;
  updatedAt: string;
}

// Describes the fields sent when creating a customer contact.
export interface CreateCustomerContactRequest {
  name: string;
  designation: string;
  phone: string;
  email: string;
  otherPhone?: string;
  profileImageUrl?: string;
  isPrimary?: boolean;
}

// Describes the fields that can be changed on a customer contact.
export interface UpdateCustomerContactRequest {
  name?: string;
  designation?: string;
  phone?: string;
  email?: string;
  otherPhone?: string;
  profileImageUrl?: string;
  isPrimary?: boolean;
}

// Describes the API response for retrieving customer contacts.
export interface GetCustomerContactsResponse {
  success: boolean;
  message: string;
  data: {
    contacts: CustomerContact[];
  };
}

// Describes the API response for retrieving a single customer contact.
export interface GetCustomerContactResponse {
  success: boolean;
  message: string;
  data: {
    contact: CustomerContact;
  };
}

// Describes the API response after removing a customer contact.
export interface DeleteCustomerContactResponse {
  success: boolean;
  message: string;
  data: {
    message: string;
  };
}
