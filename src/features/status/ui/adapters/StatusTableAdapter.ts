import type { Status } from "@/domain-model";
import type { Pagination } from "@/types";

type Props = {
  statusList: Status[];
  pagination: Pagination | undefined;
};

const StatusTableAdapter = ({ statusList, pagination }: Props) => ({
  table: statusList.map((s) => ({
    id: s.id,
    descricao: s.descricao ?? "N/a",
  })),
  pagination,
  selectOptions: {},
});

export default StatusTableAdapter;
