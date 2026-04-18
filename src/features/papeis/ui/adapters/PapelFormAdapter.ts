import type { Papel } from "@/domain-model";

type Props = {
  papel: Papel | undefined;
};

const PapelFormAdapter = ({ papel }: Props) => ({
  form: {
    descricao: papel?.descricao ?? "",
  },
  selectOptions: {},
});

export default PapelFormAdapter;
