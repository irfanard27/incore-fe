import { createApi } from "@reduxjs/toolkit/query/react";

import { baseApi } from "./base-api";
import type {
  CreateInventoryParams,
  UpdateInventoryParams,
  InventoryListResponse,
  InventoryResponse,
} from "@/interfaces/inventory";

export const inventoryApi = createApi({
  reducerPath: "inventoryApi",
  baseQuery: baseApi,
  tagTypes: ["Inventory"],
  endpoints: (builder) => ({
    inventoryList: builder.query<InventoryListResponse, void>({
      query: () => `/api/v1/inventories`,
      providesTags: (_result) => [
        "Inventory",
        { type: "Inventory", id: "LIST" },
      ],
    }),
    createInventory: builder.mutation<any, CreateInventoryParams>({
      query: (data) => {
        return {
          url: "/api/v1/inventories",
          method: "POST",
          body: data,
        };
      },
      invalidatesTags: (_result, error) =>
        error?.data ? [] : [{ type: "Inventory", id: "LIST" }],
    }),
    updateInventory: builder.mutation<
      any,
      { id: string; data: UpdateInventoryParams }
    >({
      query: ({ id, data }) => {
        return {
          url: `/api/v1/inventories/${id}`,
          method: "PUT",
          body: data,
        };
      },
      invalidatesTags: (_result, error) =>
        error?.data ? [] : [{ type: "Inventory", id: "LIST" }],
    }),
    getInventory: builder.query<InventoryResponse, string>({
      query: (id) => `/api/v1/inventories/${id}`,
      providesTags: ["Inventory"],
    }),
  }),
});

export const {
  useInventoryListQuery,
  useCreateInventoryMutation,
  useUpdateInventoryMutation,
  useGetInventoryQuery,
} = inventoryApi;
