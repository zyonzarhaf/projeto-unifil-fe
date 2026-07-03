import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useEffect } from "react";

import { PapelMapper } from "@/infrastructure";
import { useAuth } from "@/ui/context";

import PapelFormAdapter from "../adapters/PapelFormAdapter";
import papelFormSchema from "../schemas/papelFormSchema";

import { usePapelService } from "./";

const usePapelForm = (id?: string | undefined) => {
  const auth = useAuth();
  const currentUser = auth.data?.items[0];

  const { papel, createPapelMutation, updatePapelMutation } =
    usePapelService({ id, papel: { enabled: !!id } });

  const { form: initialValues, selectOptions } = PapelFormAdapter({
    papel: papel.data?.items[0],
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(papelFormSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && papel.data?.items[0]) {
      form.setValues(initialValues);
    }
    return () => { form.reset(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [papel.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = papelFormSchema.parse(formData);
      const dto = PapelMapper.toPapelCreationDto({
        ...parsed,
        projetoId: currentUser!.projetoId!,
      });
      if (id) {
        await updatePapelMutation.mutateAsync({ id, dto });
        return;
      }
      await createPapelMutation.mutateAsync(dto);
    },
    [id, currentUser, createPapelMutation, updatePapelMutation]
  );

  return {
    ...form,
    selectOptions,
    error:
      createPapelMutation.error || updatePapelMutation.error,
    isError:
      createPapelMutation.isError ||
      updatePapelMutation.isError,
    isPending:
      createPapelMutation.isPending ||
      updatePapelMutation.isPending,
    submit,
  };
};

export default usePapelForm;
