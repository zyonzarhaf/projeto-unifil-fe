import { schemaResolver, useForm } from "@mantine/form";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useEffect } from "react";

import { EtapaMapper } from "@/infrastructure";
import { useService } from "@/ui/context";

import EtapaFormAdapter from "../adapters/EtapaFormAdapter";
import etapaFormSchema from "../schemas/etapaFormSchema";

import { useEtapaService } from "./";

const useEtapaForm = (id?: string) => {
  const metodologiaService = useService("metodologiaService");

  const { etapa, createEtapaMutation, updateEtapaMutation } =
    useEtapaService({ id, etapa: { enabled: !!id } });

  const metodologiasQuery = useQuery({
    queryKey: ["metodologias"],
    queryFn: () => metodologiaService.findMetodologias(),
  });

  const { form: initialValues, selectOptions } = EtapaFormAdapter({
    etapa: etapa.data?.items[0],
    metodologias: metodologiasQuery.data?.items ?? [],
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
        await updateEtapaMutation.mutateAsync({ id, payload: dto });
        return;
      }
      await createEtapaMutation.mutateAsync(dto);
    },
    [id, createEtapaMutation, updateEtapaMutation]
  );

  return {
    ...form,
    selectOptions,
    error:
      createEtapaMutation.error || updateEtapaMutation.error,
    isError:
      createEtapaMutation.isError ||
      updateEtapaMutation.isError,
    isPending:
      createEtapaMutation.isPending ||
      updateEtapaMutation.isPending,
    submit,
  };
};

export default useEtapaForm;
