import type Inventory from "./inventory";

export interface StockIn {
  id: string;
  transaction_id: string;
  status: string;
  total_item: number;
  created_at: string;
  updated_at: string;
}

export interface StockInWithItem {
  id: string;
  transaction_id: string;
  status: string;
  total_item: number;
  created_at: string;
  updated_at: string;
  items: {
    inventory: Inventory;
    quantiry: number;
  }[];
}

export interface StockInListResponse {
  data: StockIn[];
}

export interface StockInItem {
  id: string;
  stock_in_id: string;
  inventory_id: string;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface StockInItemListResponse {
  data: StockInItem[];
}

export interface StockInResponse {
  data: StockInWithItem;
}

export interface CreateStockInParams {
  items: {
    inventory_id: string;
    quantity: number;
  }[];
}

export interface CreateStockInResponse {
  id: string;
  transaction_id: string;
  status: string;
  total_item: number;
  created_at: string;
  updated_at: string;
}

export interface UpdateStockInStatusParams {
  status: "in_progress" | "done";
}
