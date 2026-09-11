import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import { useOrganizacaoCtxService, useProjetoCtxService } from "@/features/ctx/ui/hooks";
import { useAuth } from "@/ui/context";
import usePermissions from "@/ui/hooks/usePermissions";
import toInfiniteScroll from "@/ui/utils/toInfiniteScroll";

import { filterLinks } from "./nav/helpers";
import { groups, links } from "./nav/links";
import type { FlatLinkDef } from "./nav/types";

const useAppView = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { can } = usePermissions();
  const hasOrganizacao = !!user?.organizacaoId;

  const [searchOrganizacao, setSearchOrganizacao] = useState("");
  const [searchProjeto, setSearchProjeto] = useState("");

  const { organizacoesCtxInfinite, organizacaoCtxMutation } = useOrganizacaoCtxService({
    organizacoesCtxInfinite: {
      enabled: true,
      params: {
        sort: "nome",
        ...(searchOrganizacao && { "filter[nome]": searchOrganizacao }),
      },
    },
  });

  const { projetosCtxInfinite, projetoCtxMutation } = useProjetoCtxService({
    projetosCtxInfinite: {
      enabled: hasOrganizacao,
      params: {
        sort: "titulo",
        ...(searchProjeto && { "filter[titulo]": searchProjeto }),
      },
    },
  });

  const organizacaoOptions = useMemo(
    () =>
      organizacoesCtxInfinite.data.map((org) => ({
        value: String(org.id),
        label: org.nome,
      })),
    [organizacoesCtxInfinite.data]
  );

  const projetoOptions = useMemo(
    () =>
      projetosCtxInfinite.data.map((proj) => ({
        value: String(proj.id),
        label: proj.titulo,
      })),
    [projetosCtxInfinite.data]
  );

  const handleOrganizacaoChange = useCallback(
    (val: string | null) => {
      if (!val) return;
      organizacaoCtxMutation.mutate(Number(val), {
        onSuccess: () => {
          navigate("/projetos");
        },
      });
    },
    [navigate, organizacaoCtxMutation]
  );

  const handleProjetoChange = useCallback(
    (val: string | null) => {
      if (!val) return;
      projetoCtxMutation.mutate(Number(val), {
        onSuccess: () => {
          navigate("/dashboard");
        },
      });
    },
    [navigate, projetoCtxMutation]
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
    organizacao: {
      options: organizacaoOptions,
      value: user?.organizacaoId ? String(user.organizacaoId) : null,
      onChange: handleOrganizacaoChange,
      onSearchChange: setSearchOrganizacao,
      infiniteScroll: toInfiniteScroll(organizacoesCtxInfinite),
    },
    projeto: {
      options: projetoOptions,
      value: user?.projetoId ? String(user.projetoId) : null,
      onChange: handleProjetoChange,
      onSearchChange: setSearchProjeto,
      infiniteScroll: toInfiniteScroll(projetosCtxInfinite),
    },
  };
};

export default useAppView;
