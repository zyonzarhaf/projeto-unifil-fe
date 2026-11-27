import { Button, Container, Group, Title } from "@mantine/core";
import { ReactFlowProvider } from "@xyflow/react";
import { NavLink, useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { CanvasEditor } from "@/ui/components/canvas/CanvasEditor";
import { PageLoader } from "@/ui/components/PageLoader";
import { useInicio } from "@/ui/hooks/useInicio";
import { useMetodologia } from "@/ui/hooks/useMetodologia";

export const MetodologiaCanvas = () => {
  const inicio = useInicio();
  const { id } = useParams<{ id: string }>();
  const { metodologia } = useMetodologia({
    id,
    metodologia: { enabled: !!id },
  });

  if (metodologia.isPending) return <PageLoader />;

  const met = metodologia.data?.items[0];

  const links = [
    inicio,
    { url: "/metodologias", label: "Metodologias" },
    { url: `/metodologias/${id}`, label: met?.descricao ?? "Detalhe" },
    { url: `/metodologias/${id}/canvas`, label: "Canvas" },
  ];

  return (
    <Container fluid p={0}>
      <Group justify="space-between" align="end" mb="sm" px="md" pt="md">
        <div>
          <BreadCrumbs links={links} />
          <Title order={4}>{met?.descricao} — Canvas</Title>
        </div>
        <Button variant="light" component={NavLink} to={`/metodologias/${id}`}>
          Voltar
        </Button>
      </Group>
      {id && (
        <ReactFlowProvider>
          <CanvasEditor metodologiaId={id} />
        </ReactFlowProvider>
      )}
    </Container>
  );
};
