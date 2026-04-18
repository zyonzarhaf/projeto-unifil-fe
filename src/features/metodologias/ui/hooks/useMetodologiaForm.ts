import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { useCallback, useEffect } from "react";

import { MetodologiaMapper } from "@/infrastructure";

import MetodologiaFormAdapter from "../adapters/MetodologiaFormAdapter";
import metodologiaFormSchema from "../schemas/metodologiaFormSchema";

import { useMetodologiaService } from "./";

const useMetodologiaForm = (id?: string | undefined) => {
  const { metodologia, createMetodologiaMutation, updateMetodologiaMutation } =
    useMetodologiaService({ id, metodologia: { enabled: !!id } });

  const { form: initialValues, selectOptions } = MetodologiaFormAdapter({
    metodologia: metodologia.data?.items[0],
  });

  const form = useForm({
    initialValues,
    validate: zod4Resolver(metodologiaFormSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && metodologia.data?.items[0]) {
      form.setValues(initialValues);
    }
    return () => { form.reset(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [metodologia.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = metodologiaFormSchema.parse(formData);
      const dto = MetodologiaMapper.toMetodologiaCreationDto(parsed);
      if (id) {
        await updateMetodologiaMutation.mutateAsync({ id, payload: dto });
        return;
      }
      await createMetodologiaMutation.mutateAsync(dto);
    },
    [id, createMetodologiaMutation, updateMetodologiaMutation]
  );



  return { ...form, selectOptions, submit };
};

export default useMetodologiaForm;
