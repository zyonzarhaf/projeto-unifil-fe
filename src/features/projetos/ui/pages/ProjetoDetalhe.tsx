import { Button, Container, Group, Title } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { useMemo } from "react";
import { NavLink, useParams } from "react-router";

import type { Tarefa } from "@/domain-model";
import { BreadCrumbs, PageLoader } from "@/ui/components";

import ProjetoDetailAdapter from "../adapters/ProjetoDetailAdapter";
import MembrosSection from "../components/MembrosSection";
import ProjetoHeader from "../components/ProjetoHeader";
import TarefasPorEtapa from "../components/TarefasPorEtapa";
import { useProjetoDetalhe, useProjetoMembros } from "../hooks";

const ProjetoDetalhe = () => {
  const { id } = useParams<{ id: string }>();
  const { projetoQuery, projeto: rawProjeto } = useProjetoDetalhe(id!);
  const projeto = ProjetoDetailAdapter({ projeto: rawProjeto });
  const { membros, availableUsuarios } = useProjetoMembros(id!);

  const tarefasPorEtapa = useMemo(() => {
    const map = new Map<number | null, Tarefa[]>();
    for (const tarefa of (projeto?.tarefas ?? []) as Tarefa[]) {
      const key = tarefa.etapaId;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(tarefa);
    }
    return map;
  }, [projeto?.tarefas]);

  if (projetoQuery.isPending) return <PageLoader />;

  const links = [
    { url: "/dashboard", label: "Dashboard" },
    { url: "/projetos", label: "Projetos" },
    { url: `/projetos/${id}`, label: projeto?.titulo ?? "Detalhe" },
  ];

  return (
    <Container fluid>
      <BreadCrumbs links={links} />
      <Group justify="space-between" mb="lg">
        <Button variant="light" component={NavLink} to="/projetos">Voltar</Button>
        <Button component={NavLink} to={`/projetos/${id}/editar`}>Editar</Button>
      </Group>

      {projeto && (
        <ProjetoHeader
          titulo={projeto.titulo}
          descricao={projeto.descricao}
          status={projeto.status ?? undefined}
          metodologia={projeto.metodologia?.descricao}
          dataInicio={projeto.dataInicio}
          dataFim={projeto.dataFim}
          dataVencimento={projeto.dataVencimento}
        />
      )}

      {/* TODO: Re-enable once useProjetoMembros implements addMembro/removeMembro */}
      {/* <MembrosSection
        membros={membros}
        availableUsuarios={availableUsuarios}
        onAdd={(usuarioId) => addMembro.mutate(usuarioId)}
        onRemove={(usuarioId) => removeMembro.mutate(usuarioId)}
        adding={addMembro.isPending}
        removing={removeMembro.isPending}
      /> */}

      {projeto && (
        <>
          <Group justify="space-between" mb="sm">
            <Title order={4}>Tarefas</Title>
            <Button
              leftSection={<IconPlus size={16} />}
              size="compact-sm"
              component={NavLink}
              to={`/tarefas/nova?projetoId=${id}`}
            >
              Nova Tarefa
            </Button>
          </Group>
          <TarefasPorEtapa
            etapas={projeto.metodologia?.etapas ?? []}
            tarefasPorEtapa={tarefasPorEtapa}
          />
        </>
      )}
    </Container>
  );
};

export default ProjetoDetalhe;
