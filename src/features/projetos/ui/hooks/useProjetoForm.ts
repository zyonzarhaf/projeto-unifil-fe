import { schemaResolver, useForm } from "@mantine/form";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useEffect } from "react";

import { ProjetoMapper } from "@/infrastructure";
import { useService } from "@/ui/context";

import ProjetoFormAdapter from "../adapters/ProjetoFormAdapter";
import projetoFormSchema from "../schemas/projetoFormSchema";

import { useProjetoService } from "./";

const useProjetoForm = (id?: string | undefined) => {
  const statusService = useService("statusService");
  const metodologiaService = useService("metodologiaService");

  const { projeto, createProjetoMutation, updateProjetoMutation } =
    useProjetoService({ id, projeto: { enabled: !!id } });

  const metodologiasQuery = useQuery({
    queryKey: ["metodologias"],
    queryFn: () => metodologiaService.findMetodologias(),
  });

  const statusQuery = useQuery({
    queryKey: ["status"],
    queryFn: () => statusService.findStatus(),
  });

  const { form: initialValues, selectOptions } = ProjetoFormAdapter({
    projeto: projeto.data?.items[0],
    metodologias: metodologiasQuery.data?.items ?? [],
    status: statusQuery.data?.items ?? [],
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
        await updateProjetoMutation.mutateAsync({ id, payload: dto });
        return;
      }
      await createProjetoMutation.mutateAsync(dto);
    },
    [id, createProjetoMutation, updateProjetoMutation]
  );



  return {
    ...form,
    selectOptions,
    error:
      createProjetoMutation.error || updateProjetoMutation.error,
    isError:
      createProjetoMutation.isError ||
      updateProjetoMutation.isError,
    isPending:
      createProjetoMutation.isPending ||
      updateProjetoMutation.isPending,
    submit,
  };
};

export default useProjetoForm;
