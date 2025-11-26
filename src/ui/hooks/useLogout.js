import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { webClient } from "../../infrastructure/api-client";

const useLogout = () => {
  const navigate = useNavigate();

  const { mutate: logout, isPending: logoutLoading } = useMutation({
    mutationFn: async () => {
      await webClient.post(import.meta.env.VITE_WEB_LOGOUT);
    },
    onSuccess: () => {
      navigate("/");
      window.location.reload();
    },
  });

  return { logout, logoutLoading };
};

export default useLogout;
