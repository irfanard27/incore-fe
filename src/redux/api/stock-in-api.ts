import { createApi } from "@reduxjs/toolkit/query/react";

import { baseApi } from "./base-api";
import type {
  StockInListResponse,
  CreateStockInParams,
  CreateStockInResponse,
  UpdateStockInStatusParams,
  StockInResponse,
} from "@/interfaces/stock-in";

export const stockInApi = createApi({
  reducerPath: "stockInApi",
  baseQuery: baseApi,
  tagTypes: ["StockIn", "StockInItem"],
  endpoints: (builder) => ({
    stockInList: builder.query<StockInListResponse, void>({
      query: () => `/api/v1/stocks-in`,
      providesTags: ["StockIn"],
    }),
    stockIn: builder.query<StockInResponse, string>({
      query: (stockInId) => `/api/v1/stocks-in/${stockInId}`,
      providesTags: ["StockInItem"],
    }),
    createStockIn: builder.mutation<CreateStockInResponse, CreateStockInParams>(
      {
        query: (data) => {
          return {
            url: "/api/v1/stocks-in",
            method: "POST",
            body: data,
          };
        },
        invalidatesTags: (_result, error) => (error?.data ? [] : ["StockIn"]),
      },
    ),
    updateStockInStatus: builder.mutation<
      any,
      { id: string; data: UpdateStockInStatusParams }
    >({
      query: ({ id, data }) => {
        return {
          url: `/api/v1/stocks-in/${id}/status`,
          method: "PUT",
          body: data,
        };
      },
      invalidatesTags: (_result, error) => (error?.data ? [] : ["StockIn"]),
    }),
  }),
});

export const {
  useStockInListQuery,
  useStockInQuery,
  useCreateStockInMutation,
  useUpdateStockInStatusMutation,
} = stockInApi;
