import { useQuery } from "@tanstack/react-query";
import { useContext, createContext } from "react";
import { apiClient } from "../../infrastructure/api-client";

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};

export const AuthProvider = ({ children }) => {
  const {
    data: user = null,
    isPending: userLoading,
    isError: userError,
    refetch: authenticate,
  } = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const response = await apiClient.get(import.meta.env.VITE_API_ME);
      return response.data;
    },
    retry: false,
  });

  return (
    <AuthContext.Provider value={{
      user,
      userLoading,
      userError,
      authenticate,
    }}>
      {children}
    </AuthContext.Provider>
  );
};
