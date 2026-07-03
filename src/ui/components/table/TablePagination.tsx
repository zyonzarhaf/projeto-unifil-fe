import { Flex, Pagination } from "@mantine/core";

type TablePaginationProps = {
  total: number;
  value: number;
  onChange: (value: number) => void;
};

const TablePagination = ({ total, value, onChange }: TablePaginationProps) => (
  <Flex justify="center" p="md">
    <Pagination total={total} value={value} onChange={onChange} />
  </Flex>
);

export default TablePagination;
