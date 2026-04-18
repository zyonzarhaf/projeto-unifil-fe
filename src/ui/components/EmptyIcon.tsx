import { Center, Stack, Text, ThemeIcon } from "@mantine/core";
import { IconFileSearch } from "@tabler/icons-react";

const EmptyIcon = () => (
  <Center h={200} pb="xs" px={{ base: "0.5rem", sm: "2rem" }}>
    <Stack align="center" maw={400}>
      <ThemeIcon variant="light" color="gray" size={82} radius="50%">
        <IconFileSearch size={54} />
      </ThemeIcon>
      <Text ta="center" c="dimmed">
        Nenhum resultado encontrado
      </Text>
    </Stack>
  </Center>
);

export default EmptyIcon;
