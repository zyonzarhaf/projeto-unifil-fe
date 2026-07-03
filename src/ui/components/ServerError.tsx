import { Button, Center, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { IconAlertTriangle } from "@tabler/icons-react";

type ServerErrorProps = {
  onRetry?: () => void;
};

const ServerError = ({ onRetry }: ServerErrorProps) => (
  <Center h="60vh">
    <Stack align="center" maw={400}>
      <ThemeIcon variant="light" color="red" size={100} radius="50%">
        <IconAlertTriangle size={54} stroke={1.5} />
      </ThemeIcon>
      <Stack align="center" gap="xs">
        <Title order={4} c="var(--mantine-color-error)">
          Erro ao carregar
        </Title>
        <Text size="md" ta="center" c="dimmed">
          Ocorreu um erro e não foi possível carregar
        </Text>
      </Stack>
      {onRetry && (
        <Button variant="light" color="red" onClick={onRetry}>
          Tentar novamente
        </Button>
      )}
    </Stack>
  </Center>
);

export default ServerError;
