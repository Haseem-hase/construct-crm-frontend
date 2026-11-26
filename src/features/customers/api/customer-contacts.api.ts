import { apiClient } from '@/src/lib/api/client';
import {
  GetCustomerContactsResponse,
  GetCustomerContactResponse,
  CreateCustomerContactRequest,
  UpdateCustomerContactRequest,
  DeleteCustomerContactResponse,
} from '../types/customer.types';

export const customerContactsApi = {
  // GET all contacts for a customer.
  getCustomerContacts: async (customerId: string): Promise<GetCustomerContactsResponse> => {
    const response = await apiClient.get<GetCustomerContactsResponse>(
      `/customers/${customerId}/contacts`
    );
    return response.data;
  },

  // GET one contact belonging to a customer.
  getCustomerContact: async (
    customerId: string,
    contactId: string
  ): Promise<GetCustomerContactResponse> => {
    const response = await apiClient.get<GetCustomerContactResponse>(
      `/customers/${customerId}/contacts/${contactId}`
    );
    return response.data;
  },

  // POST a new contact under a customer.
  createCustomerContact: async (
    customerId: string,
    payload: CreateCustomerContactRequest
  ): Promise<GetCustomerContactResponse> => {
    const response = await apiClient.post<GetCustomerContactResponse>(
      `/customers/${customerId}/contacts`,
      payload
    );
    return response.data;
  },

  // PATCH an existing contact under a customer.
  updateCustomerContact: async (
    customerId: string,
    contactId: string,
    payload: UpdateCustomerContactRequest
  ): Promise<GetCustomerContactResponse> => {
    const response = await apiClient.patch<GetCustomerContactResponse>(
      `/customers/${customerId}/contacts/${contactId}`,
      payload
    );
    return response.data;
  },

  // DELETE a contact from a customer.
  deleteCustomerContact: async (
    customerId: string,
    contactId: string
  ): Promise<DeleteCustomerContactResponse> => {
    const response = await apiClient.delete<DeleteCustomerContactResponse>(
      `/customers/${customerId}/contacts/${contactId}`
    );
    return response.data;
  },
};
