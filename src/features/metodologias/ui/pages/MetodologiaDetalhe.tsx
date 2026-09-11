import { Box, Button, Container, Group, Text, Title } from "@mantine/core";
import { IconDeviceFloppy, IconPlus, IconRestore } from "@tabler/icons-react";
import { useCallback, useEffect, useState } from "react";
import { NavLink, useParams } from "react-router";

import type { Etapa } from "@/domain-model";
import { BreadCrumbs, PageLoader } from "@/ui/components";

import EtapaList from "../components/EtapaList";
import { useMetodologiaDetalhe } from "../hooks";

const MetodologiaDetalhe = () => {
  const { id } = useParams<{ id: string }>();
  const { metodologia, etapas, deleteEtapaMutation, saveOrderMutation } =
    useMetodologiaDetalhe(id!);

  const serverEtapas = etapas.data?.items ?? [];
  const sorted = [...serverEtapas].sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));

  const [localEtapas, setLocalEtapas] = useState<Etapa[]>([]);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocalEtapas(sorted);
    setDirty(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etapas.data]);

  const handleMove = useCallback((fromIndex: number, toIndex: number) => {
    setLocalEtapas((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved!);
      return next;
    });
    setDirty(true);
  }, []);

  const handleSave = () => {
    const payload = localEtapas.map((e, i) => ({ id: e.id, ordem: i + 1 }));
    saveOrderMutation.mutate(payload);
  };

  const handleReset = () => {
    setLocalEtapas(sorted);
    setDirty(false);
  };

  if (metodologia.isPending || etapas.isPending) {
    return <PageLoader />;
  }

  const met = metodologia.data?.items[0];

  const links = [
    { url: "/dashboard", label: "Dashboard" },
    { url: "/metodologias", label: "Metodologias" },
    { url: `/metodologias/${id}`, label: met?.descricao ?? "Detalhe" },
  ];

  return (
    <Container fluid>
      <BreadCrumbs links={links} />
      <Group justify="space-between" align="end" mb="lg">
        <Box>
          <Title order={3}>{met?.descricao}</Title>
          <Text c="dimmed">Gerencie as etapas desta metodologia</Text>
        </Box>
        <Group>
          <Button variant="light" component={NavLink} to="/metodologias">Voltar</Button>
          <Button variant="outline" component={NavLink} to={`/metodologias/${id}/canvas`}>Canvas</Button>
          <Button component={NavLink} to={`/metodologias/${id}/editar`}>Editar</Button>
        </Group>
      </Group>

      <Group justify="space-between" mb="sm">
        <Title order={4}>Etapas</Title>
        <Group gap="xs">
          {dirty && (
            <>
              <Button
                size="compact-sm"
                variant="light"
                leftSection={<IconRestore size={16} />}
                onClick={handleReset}
              >
                Resetar
              </Button>
              <Button
                size="compact-sm"
                leftSection={<IconDeviceFloppy size={16} />}
                loading={saveOrderMutation.isPending}
                onClick={handleSave}
              >
                Salvar Ordem
              </Button>
            </>
          )}
          <Button
            size="compact-sm"
            variant="outline"
            leftSection={<IconPlus size={16} />}
            component={NavLink}
            to="/etapas/nova"
          >
            Nova Etapa
          </Button>
        </Group>
      </Group>

      <EtapaList
        etapas={localEtapas}
        onMove={handleMove}
        onDelete={(etapaId) => deleteEtapaMutation.mutate(etapaId)}
        deleting={deleteEtapaMutation.isPending}
      />
    </Container>
  );
};

export default MetodologiaDetalhe;
