import { Button, Container, Group, Title } from "@mantine/core";
import { ReactFlowProvider } from "@xyflow/react";
import { NavLink, useParams } from "react-router";

import { BreadCrumbs, PageLoader } from "@/ui/components";

import { CanvasEditor } from "../components/canvas";
import { useMetodologiaService } from "../hooks";

const MetodologiaCanvas = () => {
  const { id } = useParams<{ id: string }>();
  const { metodologia } = useMetodologiaService({
    id,
    metodologia: { enabled: !!id },
  });

  if (metodologia.isPending) return <PageLoader />;

  const met = metodologia.data?.items[0];

  const links = [
    { url: "/dashboard", label: "Dashboard" },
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

export default MetodologiaCanvas;
