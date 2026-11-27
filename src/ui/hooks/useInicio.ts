import { usePermissions } from "@/ui/hooks/usePermissions";

/*
 * Página inicial, usada como primeiro item do breadcrumb. O super-administrador
 * (backoffice) começa pelos usuários; os demais, pela seleção de organização.
 */
export const useInicio = () => {
  const { can } = usePermissions();

  if (can("backoffice.acessar")) return { url: "/usuarios", label: "Usuários" };

  return { url: "/sessao/organizacao", label: "Organizações" };
};
