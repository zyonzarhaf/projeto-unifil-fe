import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useState } from "react";

import { useService } from "@/ui/context";

import { AuthenticationMapper } from "../../infrastructure";
import { esqueciASenhaFormSchema, type EsqueciASenhaFormSchema } from "../schemas";

const useEsqueciASenhaForm = () => {
  const authenticationService = useService("authenticationService");
  const [submitted, setSubmitted] = useState(false);

  const form = useForm({
    initialValues: { email: "" },
    validate: schemaResolver(esqueciASenhaFormSchema),
    validateInputOnBlur: true,
  });

  const submit = useCallback(
    async (formData: EsqueciASenhaFormSchema) => {
      const parsed = esqueciASenhaFormSchema.parse(formData);
      const dto = AuthenticationMapper.toEsqueciASenhaDto(parsed);
      try {
        await authenticationService.forgotPassword(dto);
        setSubmitted(true);
      } catch (error: unknown) {
        const err = error as { validation?: Record<string, string>; message?: string };
        if (err.validation?.email) {
          form.setFieldError("email", err.validation.email);
        }
      }
    },
    [authenticationService, form]
  );

  return { ...form, submitted, submit };
};

export default useEsqueciASenhaForm;
