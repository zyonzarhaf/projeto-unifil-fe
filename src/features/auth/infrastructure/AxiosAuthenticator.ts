import { API_ROUTES } from "@/config/api-routes";
import { apiClient } from "@/infrastructure";

import type { Authenticator } from "../application-services";

const AxiosAuthenticator = (): Authenticator => ({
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

  resetPassword: async (dto) => {
    await apiClient.get(API_ROUTES.CSRF_COOKIE);
    await apiClient.post(API_ROUTES.RESET_PASSWORD, dto);
  },
});

export default AxiosAuthenticator;
