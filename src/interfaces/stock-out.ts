import type Inventory from "./inventory";

export interface StockOut {
  id: string;
  transaction_id: string;
  status: string;
  total_item: number;
  created_at: string;
  updated_at: string;
}

export interface StockOutWithItem {
  id: string;
  transaction_id: string;
  status: string;
  total_item: number;
  created_at: string;
  updated_at: string;
  items: {
    inventory: Inventory;
    quantity: number;
  }[];
}

export interface StockOutListResponse {
  data: StockOut[];
}

export interface StockOutItem {
  id: string;
  stock_out_id: string;
  inventory_id: string;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface StockOutItemListResponse {
  data: StockOutItem[];
}

export interface StockOutResponse {
  data: StockOutWithItem;
}

export interface CreateStockOutParams {
  items: {
    inventory_id: string;
    quantity: number;
  }[];
}

export interface CreateStockOutResponse {
  id: string;
  transaction_id: string;
  status: string;
  total_item: number;
  created_at: string;
  updated_at: string;
}

export interface UpdateStockOutStatusParams {
  status: "allocated" | "in_progress" | "done";
}
