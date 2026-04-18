import { API_ROUTES } from "@/config/api-routes";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

import type { Authenticator } from "../application-services";
import type { Me } from "../domain-model";

const AxiosAuthenticator = (
  apiResponseTransformer: ApiResponseTransformer<Me>
): Authenticator => ({
  login: async (dto) => {
    await apiClient.get(API_ROUTES.CSRF_COOKIE);
    await apiClient.post(API_ROUTES.LOGIN, dto);
  },

  logout: async () => {
    await apiClient.post(API_ROUTES.LOGOUT);
  },

  register: async (dto) => {
    await apiClient.get(API_ROUTES.CSRF_COOKIE);
    await apiClient.post(API_ROUTES.REGISTER, dto);
  },

  me: async () => {
    const { data } = await apiClient.get(API_ROUTES.ME);
    return apiResponseTransformer.transformApiResponse(data);
  },
});

export default AxiosAuthenticator;
