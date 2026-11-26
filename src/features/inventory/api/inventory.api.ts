import { apiClient } from '@/src/lib/api/client';
import { ApiEnvelope, InventoryAsset, InventoryAssetPage, InventoryAssetType, InventoryConditionReport, InventoryRequest, InventoryReturnRequest, InventoryWarehouse, WarehouseStock } from '../types/inventory.types';

// Describes fields submitted when saving an asset, including an optional image.
export interface InventoryAssetInput {
  type: InventoryAssetType;
  code: string;
  name: string;
  quantity: string;
  price: string;
  description?: string | null;
  image?: File | null;
}

// Describes fields submitted when creating a warehouse.
export interface InventoryWarehouseInput {
  code: string;
  name: string;
  type: 'CENTRAL' | 'PROJECT_SITE';
  projectId?: string;
  address?: string | null;
}

// Describes the recorded adjustment and the resulting warehouse balances.
interface InventoryStockAdjustmentResult {
  id: string;
  organizationId: string;
  assetId: string;
  warehouseId: string;
  onHandQty: string | number;
  reservedQty: string | number;
  maintenanceQty: string | number;
  availableQty: string | number;
  reason: string;
}

// Sends JSON for asset details alone or multipart form data when an image is attached.
const assetPayload = (payload: InventoryAssetInput) => {
  if (!payload.image) {
    const jsonPayload = { ...payload };
    delete jsonPayload.image;
    return jsonPayload;
  }
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (key === 'image' && value instanceof File) formData.append('image', value);
    else if (value !== undefined && value !== null) formData.append(key, String(value));
  });
  return formData;
};

// Describes the projects and worker bookings available in the request form.
export type InventoryRequestOptions = {
  projects: Array<{ id: string; name: string; projectCode: string }>;
  labourAssignments: Array<{ id: string; status: 'ACTIVE'; labour: { fullName: string }; assignment: { project: { id: string }; contractor: { fullName: string } } }>;
};

export const inventoryApi = {
  // GET the projects and active labour assignments available for stock requests.
  async requestOptions() {
    return (await apiClient.get<ApiEnvelope<{ options: InventoryRequestOptions }>>('/inventory/request-options')).data.data.options;
  },
  // GET one inventory asset by ID.
  async asset(id: string) {
    return (await apiClient.get<ApiEnvelope<{ asset: InventoryAsset }>>(`/inventory/assets/${id}`)).data.data.asset;
  },
  // GET a page of assets with optional search and type filters.
  async assets(params: { page: number; pageSize: number; search?: string; type?: InventoryAssetType }) {
    return (await apiClient.get<ApiEnvelope<{ result: InventoryAssetPage }>>('/inventory/assets', { params })).data.data.result;
  },
  // POST a new inventory asset with an optional image.
  async createAsset(payload: InventoryAssetInput) {
    return (await apiClient.post<ApiEnvelope<{ asset: InventoryAsset }>>('/inventory/assets', assetPayload(payload))).data.data.asset;
  },
  // PATCH an inventory asset with an optional image.
  async updateAsset(id: string, payload: InventoryAssetInput) {
    return (await apiClient.patch<ApiEnvelope<{ asset: InventoryAsset }>>(`/inventory/assets/${id}`, assetPayload(payload))).data.data.asset;
  },
  // DELETE an asset by ID and return its resulting active status.
  async deleteAsset(id: string) {
    return (await apiClient.delete<ApiEnvelope<{ asset: { id: string; isActive: boolean } }>>(`/inventory/assets/${id}`)).data.data.asset;
  },
  // GET the warehouse list.
  async warehouses() {
    return (await apiClient.get<ApiEnvelope<{ warehouses: InventoryWarehouse[] }>>('/inventory/warehouses')).data.data.warehouses;
  },
  // POST a central or project-site warehouse.
  async createWarehouse(payload: InventoryWarehouseInput) {
    return (await apiClient.post<ApiEnvelope<{ warehouse: InventoryWarehouse }>>('/inventory/warehouses', payload)).data.data.warehouse;
  },
  // GET stock balances with optional warehouse and search filters.
  async warehouseStock(params: { warehouseId?: string; search?: string } = {}) {
    return (await apiClient.get<ApiEnvelope<{ stock: WarehouseStock[] }>>('/inventory/stock', { params })).data.data.stock;
  },
  // POST a manual stock adjustment with a quantity change and reason.
  async adjustStock(payload: { assetId: string; warehouseId: string; quantityDelta: string; reason: string }) {
    return (await apiClient.post<ApiEnvelope<{ movement: InventoryStockAdjustmentResult }>>('/inventory/stock/adjustments', payload)).data.data.movement;
  },
  // GET inventory requests with an optional status filter.
  async requests(params: { status?: InventoryRequest['status'] } = {}) {
    return (await apiClient.get<ApiEnvelope<{ requests: InventoryRequest[] }>>('/inventory/requests', { params })).data.data.requests;
  },
  // POST a request for project stock from a selected warehouse.
  async createRequest(payload: { warehouseId: string; projectId: string; labourAssignmentId?: string; purpose?: string; lines: Array<{ assetId: string; quantity: string }> }) {
    return (await apiClient.post<ApiEnvelope<{ request: InventoryRequest }>>('/inventory/requests', payload)).data.data.request;
  },
  // POST an approval or rejection for a stock request.
  async reviewRequest(id: string, payload: { decision: 'APPROVE' | 'REJECT'; note?: string }) {
    return (await apiClient.post<ApiEnvelope<{ request: InventoryRequest }>>(`/inventory/requests/${id}/review`, payload)).data.data.request;
  },
  // POST the issuance of stock against an approved request.
  async issueRequest(id: string) {
    return (await apiClient.post<ApiEnvelope<{ request: InventoryRequest }>>(`/inventory/requests/${id}/issue`)).data.data.request;
  },
  // GET the inventory return requests.
  async returns() {
    return (await apiClient.get<ApiEnvelope<{ returns: InventoryReturnRequest[] }>>('/inventory/returns')).data.data.returns;
  },
  // POST a return with the quantity and condition of each item.
  async createReturn(payload: { requestId: string; lines: Array<{ requestLineId: string; quantity: string; condition: 'GOOD' | 'DAMAGED' | 'REPAIR_REQUIRED' }> }) {
    return (await apiClient.post<ApiEnvelope<{ return: InventoryReturnRequest }>>('/inventory/returns', payload)).data.data.return;
  },
  // POST an approval or rejection for a return.
  async reviewReturn(id: string, payload: { decision: 'APPROVE' | 'REJECT'; note?: string }) {
    return (await apiClient.post<ApiEnvelope<{ return: InventoryReturnRequest }>>(`/inventory/returns/${id}/review`, payload)).data.data.return;
  },
  // GET condition reports for issued equipment.
  async conditionReports() {
    return (await apiClient.get<ApiEnvelope<{ reports: InventoryConditionReport[] }>>('/inventory/condition-reports')).data.data.reports;
  },
  // POST a condition report for an issued item.
  async createConditionReport(payload: { requestLineId: string; quantity: string; description: string }) {
    return (await apiClient.post<ApiEnvelope<{ report: InventoryConditionReport }>>('/inventory/condition-reports', payload)).data.data.report;
  },
  // PATCH the status or resolution note of a condition report.
  async updateConditionReport(id: string, payload: { status: InventoryConditionReport['status']; resolutionNote?: string }) {
    return (await apiClient.patch<ApiEnvelope<{ report: InventoryConditionReport }>>(`/inventory/condition-reports/${id}`, payload)).data.data.report;
  },
};
