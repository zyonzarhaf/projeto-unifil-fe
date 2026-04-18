import type { Status } from "@/domain-model";

type Props = {
  status: Status | undefined;
};

const StatusFormAdapter = ({ status }: Props) => ({
  form: {
    descricao: status?.descricao ?? "",
  },
  selectOptions: {},
});

export default StatusFormAdapter;
