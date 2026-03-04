export default interface Inventory {
  id: string;
  name: string;
  sku: string;
  price: number;
  customer: string;
  quantity: number;
  reserved_quantity: number;
}

export interface CreateInventoryParams {
  name: string;
  sku: string;
  price: number;
  customer: string;
  quantity: number;
}

export interface UpdateInventoryParams {
  id: string;
  name?: string;
  sku?: string;
  price?: number;
  customer?: string;
  quantity?: number;
  reserved_quantity?: number;
}

export interface InventoryListResponse {
  data: Inventory[];
}

export interface InventoryResponse {
  data: Inventory;
}
