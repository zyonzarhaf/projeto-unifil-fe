import { useForm } from "@mantine/form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { webClient } from "../../infrastructure/api-client";
import { useAuth } from "../context/AuthProvider";

const useLogin = () => {
  const navigate = useNavigate();
  const { authenticate } = useAuth();

  const form = useForm({
    initialValues: { email: "", password: "" },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Email inválido"),
      password: (value) => (
        value.length >= 8 
          ? null 
          : "Senha deve ter pelo menos 8 caracteres"
      ),
    },
  });

  const {
    mutate: login,
    isPending: loginLoading,
    isError: loginError, 
    error,
  } = useMutation({
    mutationFn: async (credentials) => {
      await webClient.get(import.meta.env.VITE_WEB_SANCTUM_CSRF_COOKIE);
      const response = await webClient.post(import.meta.env.VITE_WEB_LOGIN, credentials);
      return response.data;
    },
    onSuccess: () => {
      authenticate();
      navigate("/dashboard");
    },
  });

  return { form, login, loginLoading, loginError, error };
};

export default useLogin;
