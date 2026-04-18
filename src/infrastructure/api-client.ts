import axios, { type AxiosError } from "axios";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "Cache-Control": "no-cache",
    Pragma: "no-cache",
  },
  withCredentials: true,
  withXSRFToken: true,
});

type CustomError = {
  status: number | null;
  message: string | null;
  validation: Record<string, string>;
  originalError: AxiosError;
};

type ErrorResponseData = {
  code?: string;
  errors?: Record<string, string[]>;
};

const createCustomError = (error: AxiosError<ErrorResponseData>) => {
  const customError: CustomError = {
    status: null,
    message: null,
    validation: {},
    originalError: error,
  };

  if (error.response) {
    const { status, data } = error.response;

    if (status === 422) {
      customError.message = "Não é possível processar o conteúdo da requisição.";
    }

    if (status === 401) {
      customError.message = "Falha na autenticação ou sessão expirada.";
    }

    if (status === 403) {
      customError.message = "Acesso não permitido.";
    }

    if (status === 404) {
      customError.message = "Recurso não encontrado.";
    }

    if (status === 419) {
      customError.message = "Token CSRF inválido.";
    }

    if (status === 500) {
      customError.message = "Erro interno do servidor.";
    }

    if (status === 422 && data?.errors) {
      for (const key in data.errors) {
        const firstError = data.errors[key]?.[0];
        if (firstError) customError.validation[key] = firstError;
      }
    }

    customError.status = status;
  } else if (error.request) {
    customError.message = "Sem resposta do servidor. Entre em contato com o suporte.";
    customError.status = error.request.status;
  } else {
    customError.message = "Parece que há um problema com a aplicação. Entre em contato com o suporte.";
  }

  return Promise.reject(customError);
};

apiClient.interceptors.response.use(
  (response) => response,
  (error) => createCustomError(error)
);
