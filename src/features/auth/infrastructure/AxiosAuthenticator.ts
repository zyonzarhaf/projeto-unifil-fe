import { API_ROUTES } from "@/config/api-routes";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

import type { Authenticator } from "../application-services";
import type { Me } from "../domain-model";

const AxiosAuthenticator = (
  apiResponseTransformer: ApiResponseTransformer<Me>
): Authenticator => ({
  forgotPassword: async (dto) => {
    await apiClient.get(API_ROUTES.CSRF_COOKIE);
    await apiClient.post(API_ROUTES.FORGOT_PASSWORD, dto);
  },

  login: async (dto) => {
    await apiClient.get(API_ROUTES.CSRF_COOKIE);
    await apiClient.post(API_ROUTES.LOGIN, dto);
  },

  logout: async () => {
    await apiClient.post(API_ROUTES.LOGOUT);
  },

  me: async () => {
    const { data } = await apiClient.get(API_ROUTES.ME);
    return apiResponseTransformer.transformApiResponse(data);
  },

  resetPassword: async (dto) => {
    await apiClient.get(API_ROUTES.CSRF_COOKIE);
    await apiClient.post(API_ROUTES.RESET_PASSWORD, dto);
  },
});

export default AxiosAuthenticator;
