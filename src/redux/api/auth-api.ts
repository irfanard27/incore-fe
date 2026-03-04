import { createApi } from "@reduxjs/toolkit/query/react";
import type {
  LoginParams,
  LoginResponse,
  RegisterParams,
} from "@/interfaces/auth";
import { baseApi } from "./base-api";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseApi,
  tagTypes: ["User"],
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginParams>({
      query: (credentials) => ({
        url: "/api/v1/auth/login",
        method: "POST",
        body: credentials,
      }),
      onQueryStarted: async (_queryArgument, { queryFulfilled }) => {
        try {
          const data = await queryFulfilled;
          if (data.data) {
            console.log(data.data);
            localStorage.setItem("token", data.data.data.access_token);
            localStorage.setItem("user", JSON.stringify(data.data.data.user));
          }
        } catch (error) {
          console.error("Login error:", error);
        }
      },
    }),

    register: builder.mutation<any, RegisterParams>({
      query: (credentials) => ({
        url: "/api/v1/auth/register",
        method: "POST",
        body: credentials,
      }),
    }),
  }),
});

export const { useLoginMutation } = authApi;
