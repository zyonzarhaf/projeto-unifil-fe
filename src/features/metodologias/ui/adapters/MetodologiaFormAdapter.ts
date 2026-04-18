import type { Metodologia } from "@/domain-model";

type Props = {
  metodologia: Metodologia | undefined;
};

const MetodologiaFormAdapter = ({ metodologia }: Props) => ({
  form: {
    descricao: metodologia?.descricao ?? "",
  },
  selectOptions: {},
});

export default MetodologiaFormAdapter;
