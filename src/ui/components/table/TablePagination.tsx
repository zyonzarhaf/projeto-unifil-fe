import { Flex, Pagination, useMantineColorScheme } from "@mantine/core";

type TablePaginationProps = {
  total: number;
  value: number;
  onChange: (value: number) => void;
};

const TablePagination = ({ total, value, onChange }: TablePaginationProps) => {
  const { colorScheme } = useMantineColorScheme();

  return (
    <Flex justify="center" p="md">
      <Pagination
        total={total}
        value={value}
        onChange={onChange}
        color={colorScheme === "dark" ? "gray.3" : "dark"}
      />
    </Flex>
  );
};

export default TablePagination;
