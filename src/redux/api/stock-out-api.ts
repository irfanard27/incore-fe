import { createApi } from "@reduxjs/toolkit/query/react";

import { baseApi } from "./base-api";
import type {
  StockOutListResponse,
  StockOutResponse,
  CreateStockOutParams,
  CreateStockOutResponse,
  UpdateStockOutStatusParams,
} from "@/interfaces/stock-out";

export const stockOutApi = createApi({
  reducerPath: "stockOutApi",
  baseQuery: baseApi,
  tagTypes: ["StockOut", "StockOutItem"],
  endpoints: (builder) => ({
    stockOutList: builder.query<StockOutListResponse, void>({
      query: () => `/api/v1/stocks-out`,
      providesTags: ["StockOut"],
    }),
    stockOut: builder.query<StockOutResponse, string>({
      query: (stockOutId) => `/api/v1/stocks-out/${stockOutId}`,
      providesTags: ["StockOutItem"],
    }),
    stockOutItemList: builder.query<any, string>({
      query: (stockOutId) => `/api/v1/stocks-out/${stockOutId}/items`,
      providesTags: ["StockOutItem"],
    }),
    createStockOut: builder.mutation<
      CreateStockOutResponse,
      CreateStockOutParams
    >({
      query: (data) => {
        return {
          url: "/api/v1/stocks-out",
          method: "POST",
          body: data,
        };
      },
      invalidatesTags: (_result, error) => (error?.data ? [] : ["StockOut"]),
    }),
    updateStockOutStatus: builder.mutation<
      any,
      { id: string; data: UpdateStockOutStatusParams }
    >({
      query: ({ id, data }) => {
        return {
          url: `/api/v1/stocks-out/${id}/status`,
          method: "PUT",
          body: data,
        };
      },
      invalidatesTags: (_result, error) => (error?.data ? [] : ["StockOut"]),
    }),
  }),
});

export const {
  useStockOutListQuery,
  useStockOutQuery,
  useStockOutItemListQuery,
  useCreateStockOutMutation,
  useUpdateStockOutStatusMutation,
} = stockOutApi;
