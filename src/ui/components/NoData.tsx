import { Button, Center, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { IconFileSearch } from "@tabler/icons-react";

type NoDataProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
};

const NoData = ({
  title = "Nenhum resultado encontrado",
  message,
  onRetry,
}: NoDataProps) => (
  <Center h="60vh">
    <Stack align="center" maw={400}>
      <ThemeIcon variant="light" color="gray" size={100} radius="50%">
        <IconFileSearch size={54} stroke={1.5} />
      </ThemeIcon>
      <Stack align="center" gap="xs">
        <Title order={4}>{title}</Title>
        {message && (
          <Text size="md" ta="center" c="dimmed">
            {message}
          </Text>
        )}
      </Stack>
      {onRetry && (
        <Button variant="light" onClick={onRetry}>
          Tentar Novamente
        </Button>
      )}
    </Stack>
  </Center>
);

export default NoData;
