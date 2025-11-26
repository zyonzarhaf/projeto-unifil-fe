import { useForm } from "@mantine/form";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { webClient } from "../../infrastructure/api-client";

const useRegister = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      password: "",
      password_confirmation: "" 
    },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) 
        ? null 
        : "Email inválido"),

      password: (value) => (
        value.length >= 8 
          ? null 
          : "Senha deve ter pelo menos 8 caracteres"
      ),

      password_confirmation: (value, values) => (
        value === values.password 
          ? null
          : "As senhas não coincidem"
      ),
    },
  });

  const submit = async (credentials) => {
    setLoading(true);

    try {
      await webClient.post(import.meta.env.VITE_WEB_REGISTER, credentials);
      navigate("/");

    } catch (error) {
      setError(error);

    } finally {
      setLoading(false);
    }
  };

  return { form, submit, loading, error };
};

export default useRegister;
