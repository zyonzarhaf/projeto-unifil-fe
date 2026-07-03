import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useEffect, useState } from "react";

import { useMetodologiaService } from "@/features/metodologias/ui/hooks";
import { useStatusService } from "@/features/status/ui/hooks";
import { ProjetoMapper } from "@/infrastructure";
import toInfiniteScroll from "@/ui/utils/toInfiniteScroll";

import ProjetoFormAdapter from "../adapters/ProjetoFormAdapter";
import projetoFormSchema from "../schemas/projetoFormSchema";

import { useProjetoService } from "./";

const useProjetoForm = (id?: string | undefined) => {
  const [searchMetodologias, setSearchMetodologias] = useState("");
  const [searchStatus, setSearchStatus] = useState("");

  const { projeto, createProjetoMutation, updateProjetoMutation } =
    useProjetoService({ id, projeto: { enabled: !!id } });

  const { metodologiasInfinite } = useMetodologiaService({
    metodologiasInfinite: {
      enabled: true,
      params: searchMetodologias ? { "filter[descricao]": searchMetodologias } : {},
    },
  });

  const { statusListInfinite } = useStatusService({
    statusListInfinite: {
      enabled: true,
      params: searchStatus ? { "filter[descricao]": searchStatus } : {},
    },
  });

  const { form: initialValues, selectOptions } = ProjetoFormAdapter({
    projeto: projeto.data?.items[0],
    metodologias: metodologiasInfinite.data,
    status: statusListInfinite.data,
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(projetoFormSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && projeto.data?.items[0]) {
      form.setValues(initialValues);
    }
    return () => { form.reset(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projeto.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = projetoFormSchema.parse(formData);
      const dto = ProjetoMapper.toProjetoCreationDto(parsed);

      if (id) {
        await updateProjetoMutation.mutateAsync({ id, dto });
        return;
      }
      await createProjetoMutation.mutateAsync(dto);
    },
    [id, createProjetoMutation, updateProjetoMutation]
  );

  return {
    ...form,
    selectOptions,
    submit,
    setSearchMetodologias,
    setSearchStatus,
    metodologiasInfiniteScroll: toInfiniteScroll(metodologiasInfinite),
    statusInfiniteScroll: toInfiniteScroll(statusListInfinite),
  };
};

export default useProjetoForm;
