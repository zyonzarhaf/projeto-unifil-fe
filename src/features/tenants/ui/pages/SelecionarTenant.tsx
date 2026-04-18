import {
  Badge,
  Button,
  Center,
  Container,
  Paper,
  SimpleGrid,
  Text,
  Title,
  UnstyledButton,
} from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { Link } from "react-router-dom";

import { PageLoader } from "@/ui/components";
import { useAuth } from "@/ui/context";

import type { Tenant } from "../../domain-model";
import { useTenantService } from "../hooks";

const SelecionarTenant = () => {
  const auth = useAuth();
  const { tenants, switchTenantMutation } = useTenantService({
    tenants: { enabled: true },
  });

  const currentTenantId = auth.data?.items[0]?.tenant?.id;
  const tenantsList = tenants.data?.items ?? [];

  if (tenants.isPending) return <PageLoader message="Carregando..." />;

  return (
    <Container fluid py="xl">
      <Paper shadow="sm" mb="lg" p="lg" radius="md">
        <Title order={3}>Selecionar Organização</Title>
        <Text c="dimmed">Escolha a organização na qual você deseja trabalhar</Text>
      </Paper>

      <SimpleGrid cols={{ base: 1 }}>
        {tenantsList.map((tenant: Tenant) => (
          <UnstyledButton
            key={tenant.id}
            onClick={() => switchTenantMutation.mutate(tenant.id)}
            w="100%"
          >
            <Paper
              shadow="xs"
              p="md"
              radius="md"
              withBorder
              style={{
                borderColor: currentTenantId === tenant.id ? "var(--mantine-color-blue-6)" : undefined,
              }}
            >
              <Title order={5}>{tenant.nome}</Title>
              {tenant.email && <Text size="xs" c="dimmed">{tenant.email}</Text>}
              {currentTenantId === tenant.id && <Badge size="sm" mt="xs">Selecionado</Badge>}
            </Paper>
          </UnstyledButton>
        ))}
      </SimpleGrid>

      <Center mt="md">
        <Button component={Link} disabled={!currentTenantId} leftSection={<IconArrowRight />} to="/projetos">
          Continuar
        </Button>
      </Center>
    </Container>
  );
};

export default SelecionarTenant;
