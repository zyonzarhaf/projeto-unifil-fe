import { Button, Container, Group, Paper, Stack, Text, Title } from "@mantine/core";
import { NavLink, useParams } from "react-router";

import { BreadCrumbs, PageLoader } from "@/ui/components";

import { useTenantUsuarioService } from "../hooks";

const UsuarioDetalhe = () => {
  const { id } = useParams<{ id: string }>();
  const { usuario } = useTenantUsuarioService({ id, usuario: { enabled: true } });

  if (usuario.isPending) return <PageLoader />;

  const u = usuario.data?.items[0];

  const links = [
    { url: "/dashboard", label: "Dashboard" },
    { url: "/usuarios", label: "Usuários" },
    { url: `/usuarios/${id}`, label: u ? [u.nome, u.sobrenome].filter(Boolean).join(" ") : "Detalhe" },
  ];

  return (
    <Container fluid>
      <BreadCrumbs links={links} />
      <Group justify="space-between" mb="lg">
        <Button variant="light" component={NavLink} to="/usuarios">Voltar</Button>
        <Button component={NavLink} to={`/usuarios/${id}/editar`}>Editar</Button>
      </Group>
      {u && (
        <Paper shadow="sm" p="xl" radius="md">
          <Stack gap="xs">
            <Title order={3}>{[u.nome, u.sobrenome].filter(Boolean).join(" ")}</Title>
            <Text size="sm" c="dimmed">@{u.usuario}</Text>
            <Text size="sm">{u.email}</Text>
          </Stack>
        </Paper>
      )}
    </Container>
  );
};

export default UsuarioDetalhe;
