import { usePermissions } from "@/ui/hooks/usePermissions";

type Nivel = "organizacao" | "projeto";

/*
 * Começo do breadcrumb: os passos de seleção que levaram à página. Páginas da
 * organização passam pela seleção da organização; as do projeto, também pela
 * do projeto. O super-administrador (backoffice) não seleciona nenhum dos dois.
 */
export const useTrilhaDaSessao = (nivel: Nivel) => {
  const { can } = usePermissions();

  if (can("backoffice.acessar")) return [];

  return [
    { url: "/sessao/organizacao", label: "Selecionar Organização" },
    ...(nivel === "projeto"
      ? [{ url: "/sessao/projeto", label: "Selecionar Projeto" }]
      : []),
  ];
};
