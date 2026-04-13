import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { useCallback, useEffect } from "react";

import MetodologiaFormAdapter from "@/ui/adapters/MetodologiaFormAdapter";
import metodologiaFormSchema from "@/ui/schemas/metodologiaFormSchema";

import { useMetodologiaService } from "./";

const useMetodologiaForm = (id) => {
  const {
    metodologia,
    createMetodologiaMutation,
    updateMetodologiaMutation,
  } = useMetodologiaService({
    metodologia: { enabled: !!id },
  });

  const { htmlSelectOptions, ...metodologiaData } = MetodologiaFormAdapter({
    metodologia: metodologia.data,
  }); 

  const form = useForm({
    initialValues: metodologiaData.metodologia,
    validate: zod4Resolver(metodologiaFormSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && metodologia.data) {
      form.setValues(metodologiaData.metodologia);
    }

    return () => {
      form.reset();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [metodologia.data, id]);

  const submit = useCallback(
    async (formData) => {
      const parsed = metodologiaFormSchema.parse(formData);

      if (id) {
        await updateMetodologiaMutation.mutateAsync({ id, payload: parsed });
        return;
      }

      await createMetodologiaMutation.mutateAsync(parsed);
    }, [id, createMetodologiaMutation, updateMetodologiaMutation]
  );

  const submitting = createMetodologiaMutation.isPending || updateMetodologiaMutation.isPending;

  return { 
    ...form, 
    htmlSelectOptions, 
    submit,
    submitting,
  };
};

export default useMetodologiaForm;
