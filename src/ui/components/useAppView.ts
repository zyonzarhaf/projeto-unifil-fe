import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import { useAuth } from "@/ui/context/useAuth";
import { usePermissions } from "@/ui/hooks/usePermissions";
import { useSessao } from "@/ui/hooks/useSessao";
import type { InfiniteScroll } from "@/ui/utils/toInfiniteScroll";

import { filterLinks } from "./nav/helpers";
import { groups, links } from "./nav/links";
import type { FlatLinkDef } from "./nav/types";

type Option = { value: string; label: string };

const toOptions = (options: Option[], search: string) => {
  const termo = search.trim().toLocaleLowerCase();

  return options
    .filter((option) => option.label.toLocaleLowerCase().includes(termo))
    .sort((a, b) => a.label.localeCompare(b.label));
};

const semMaisPaginas = (isLoading: boolean): InfiniteScroll => ({
  hasMore: false,
  isLoading,
  loadMore: () => {},
});

export const useAppView = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { can } = usePermissions();
  // Backoffice não seleciona organização nem projeto
  const acessaBackoffice = can("backoffice.acessar");

  const hasOrganizacao = !!user?.organizacaoId;

  const [searchOrganizacao, setSearchOrganizacao] = useState("");
  const [searchProjeto, setSearchProjeto] = useState("");

  const {
    organizacoes,
    projetos,
    updateOrganizacaoMutation,
    updateProjetoMutation,
  } = useSessao({
    organizacoes: { enabled: !acessaBackoffice },
    projetos: { enabled: hasOrganizacao },
  });

  // A sessão devolve as listas inteiras, sem paginação nem filtro: busca e
  // ordenação ficam no cliente
  const organizacaoOptions = useMemo(
    () =>
      toOptions(
        (organizacoes.data?.items ?? []).map((org) => ({
          value: String(org.id),
          label: org.nome,
        })),
        searchOrganizacao
      ),
    [organizacoes.data, searchOrganizacao]
  );

  const projetoOptions = useMemo(
    () =>
      toOptions(
        (projetos.data?.items ?? []).map((proj) => ({
          value: String(proj.id),
          label: proj.titulo,
        })),
        searchProjeto
      ),
    [projetos.data, searchProjeto]
  );

  const handleOrganizacaoChange = useCallback(
    (val: string | null) => {
      if (!val) return;

      updateOrganizacaoMutation.mutate(Number(val), {
        onSuccess: () => {
          navigate("/sessao/projeto");
        },
      });
    },
    [navigate, updateOrganizacaoMutation]
  );

  const handleProjetoChange = useCallback(
    (val: string | null) => {
      if (!val) return;

      updateProjetoMutation.mutate(Number(val), {
        onSuccess: () => {
          navigate("/dashboard");
        },
      });
    },
    [navigate, updateProjetoMutation]
  );

  const lacksOrganizacao = (link: FlatLinkDef) =>
    link.requiresOrganizacao && !user?.organizacaoId;

  const lacksProjeto = (link: FlatLinkDef) =>
    link.requiresProjeto && !user?.projetoId;

  const lacksPermissions = (link: FlatLinkDef) =>
    link.requiredPermissions.length > 0 && !can(link.requiredPermissions);

  const isVisible = (link: FlatLinkDef) =>
    !lacksOrganizacao(link) && !lacksProjeto(link) && !lacksPermissions(link);

  const visibleLinks = filterLinks(links, isVisible);

  return {
    visibleLinks,
    groups,
    hasOrganizacao,
    acessaBackoffice,
    organizacao: {
      options: organizacaoOptions,
      value: user?.organizacaoId ? String(user.organizacaoId) : null,
      onChange: handleOrganizacaoChange,
      onSearchChange: setSearchOrganizacao,
      infiniteScroll: semMaisPaginas(organizacoes.isPending),
    },
    projeto: {
      options: projetoOptions,
      value: user?.projetoId ? String(user.projetoId) : null,
      onChange: handleProjetoChange,
      onSearchChange: setSearchProjeto,
      infiniteScroll: semMaisPaginas(projetos.isPending),
    },
  };
};
