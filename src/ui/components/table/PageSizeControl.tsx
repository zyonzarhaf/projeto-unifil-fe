import { NumberInput, Stack, Text } from "@mantine/core";

type PageSizeControlProps = {
  pageSize: number;
  total: number;
  showing: number;
  onChange: (value: number) => void;
};

const PageSizeControl = ({
  pageSize,
  total,
  showing,
  onChange,
}: PageSizeControlProps) => (
  <Stack mr="auto">
    <NumberInput
      label="Qtd. de resultados por página"
      placeholder="Ex: 15"
      step={1}
      stepHoldDelay={500}
      stepHoldInterval={50}
      allowNegative={false}
      value={pageSize}
      onChange={(value) => onChange(Number(value) || 15)}
    />
    <Text size="sm">
      Mostrando {showing} de {total} resultado(s)
    </Text>
  </Stack>
);

export default PageSizeControl;
