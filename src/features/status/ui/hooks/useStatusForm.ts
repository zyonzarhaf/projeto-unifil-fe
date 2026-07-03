import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useEffect } from "react";

import { StatusMapper } from "@/infrastructure";

import StatusFormAdapter from "../adapters/StatusFormAdapter";
import statusFormSchema from "../schemas/statusFormSchema";

import { useStatusService } from "./";

const useStatusForm = (id?: string | undefined) => {
  const { status, createStatusMutation, updateStatusMutation } =
    useStatusService({ id, status: { enabled: !!id } });

  const { form: initialValues, selectOptions } = StatusFormAdapter({
    status: status.data?.items[0],
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(statusFormSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && status.data?.items[0]) {
      form.setValues(initialValues);
    }
    return () => { form.reset(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = statusFormSchema.parse(formData);
      const dto = StatusMapper.toStatusCreationDto(parsed);
      if (id) {
        await updateStatusMutation.mutateAsync({ id, payload: dto });
        return;
      }
      await createStatusMutation.mutateAsync(dto);
    },
    [id, createStatusMutation, updateStatusMutation]
  );



  return {
    ...form,
    selectOptions,
    error:
      createStatusMutation.error || updateStatusMutation.error,
    isError:
      createStatusMutation.isError ||
      updateStatusMutation.isError,
    isPending:
      createStatusMutation.isPending ||
      updateStatusMutation.isPending,
    submit,
  };
};

export default useStatusForm;
