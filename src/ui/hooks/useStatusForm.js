import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { useCallback, useEffect } from "react";

import StatusFormAdapter from "@/ui/adapters/StatusFormAdapter";
import statusFormSchema from "@/ui/schemas/statusFormSchema";

import { useStatusService } from "./";

const useStatusForm = (id) => {
  const {
    status,
    createStatusMutation,
    updateStatusMutation,
  } = useStatusService({
    status: { enabled: !!id },
  });

  const { htmlSelectOptions, ...statusData } = StatusFormAdapter({
    status: status.data,
  }); 

  const form = useForm({
    initialValues: statusData.status,
    validate: zod4Resolver(statusFormSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && status.data) {
      form.setValues(statusData.status);
    }

    return () => {
      form.reset();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status.data, id]);

  const submit = useCallback(
    async (formData) => {
      const parsed = statusFormSchema.parse(formData);

      if (id) {
        await updateStatusMutation.mutateAsync({ id, payload: parsed });
        return;
      }

      await createStatusMutation.mutateAsync(parsed);
    }, [id, createStatusMutation, updateStatusMutation]
  );

  return { 
    ...form, 
    htmlSelectOptions, 
    submit,
  };
};

export default useStatusForm;
