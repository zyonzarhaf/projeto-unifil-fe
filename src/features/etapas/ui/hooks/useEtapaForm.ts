import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useEffect, useState } from "react";

import { useMetodologiaService } from "@/features/metodologias/ui/hooks";
import { EtapaMapper } from "@/infrastructure";
import toInfiniteScroll from "@/ui/utils/toInfiniteScroll";

import EtapaFormAdapter from "../adapters/EtapaFormAdapter";
import etapaFormSchema from "../schemas/etapaFormSchema";

import { useEtapaService } from "./";

const useEtapaForm = (id?: string) => {
  const [searchMetodologias, setSearchMetodologias] = useState("");

  const { etapa, createEtapaMutation, updateEtapaMutation } =
    useEtapaService({ id, etapa: { enabled: !!id } });

  const { metodologiasInfinite } = useMetodologiaService({
    metodologiasInfinite: {
      enabled: true,
      params: searchMetodologias ? { "filter[descricao]": searchMetodologias } : {},
    },
  });

  const { form: initialValues, selectOptions } = EtapaFormAdapter({
    etapa: etapa.data?.items[0],
    metodologias: metodologiasInfinite.data,
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(etapaFormSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && etapa.data?.items[0]) {
      form.setValues(initialValues);
    }
    return () => { form.reset(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etapa.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = etapaFormSchema.parse(formData);
      const dto = EtapaMapper.toEtapaCreationDto(parsed);

      if (id) {
        await updateEtapaMutation.mutateAsync({ id, dto });
        return;
      }
      await createEtapaMutation.mutateAsync(dto);
    },
    [id, createEtapaMutation, updateEtapaMutation]
  );

  return {
    ...form,
    selectOptions,
    submit,
    setSearchMetodologias,
    metodologiasInfiniteScroll: toInfiniteScroll(metodologiasInfinite),
  };
};

export default useEtapaForm;
