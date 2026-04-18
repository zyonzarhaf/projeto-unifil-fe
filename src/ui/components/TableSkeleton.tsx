import { Skeleton } from "@mantine/core";

const TableSkeleton = () => {
  return Array.from({ length: 5 }).map((_, idx) => (
    <Skeleton key={idx} height={30} mt={6} width="100%" radius="sm" />
  ));
};

export default TableSkeleton;
