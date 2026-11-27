import { Center, Loader, Stack, Text } from "@mantine/core";

export const PageLoader = ({ message = "Carregando..." }) => {
  return (
    <Center h="100vh">
      <Stack h="87%" justify="start" align="center">
        <Text size="lg" fw={700}>
          {message}
        </Text>
        <Loader size="lg" />
      </Stack>
    </Center>
  );
};
