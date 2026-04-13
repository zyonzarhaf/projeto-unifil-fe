import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { useCallback, useEffect } from "react";

import ProjetoFormAdapter from "@/ui/adapters/ProjetoFormAdapter";
import projetoFormSchema from "@/ui/schemas/projetoFormSchema";

import { useProjetoService } from "./";

const useProjetoForm = (id) => {
  const {
    projeto,
    createProjetoMutation,
    updateProjetoMutation,
  } = useProjetoService({
    projeto: { enabled: !!id },
    status: { enabled: true },
    metodologias: { enabled: true },
  });

  const { htmlSelectOptions, ...projetoData } = ProjetoFormAdapter({
    metodologias: projeto.metodologias,
    status: projeto.status,
    projeto: projeto.data,
  }); 

  const form = useForm({
    initialValues: projetoData.projeto,
    validate: zod4Resolver(projetoFormSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && projeto.data) {
      form.setValues(projetoData.projeto);
    }

    return () => {
      form.reset();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projeto.data, id]);

  const submit = useCallback(
    async (formData) => {
      const parsed = projetoFormSchema.parse(formData);

      if (id) {
        await updateProjetoMutation.mutateAsync({ id, payload: parsed });
        return;
      }

      await createProjetoMutation.mutateAsync(parsed);
    }, [id, createProjetoMutation, updateProjetoMutation]
  );

  return { 
    ...form, 
    htmlSelectOptions, 
    submit,
  };
};

export default useProjetoForm;
