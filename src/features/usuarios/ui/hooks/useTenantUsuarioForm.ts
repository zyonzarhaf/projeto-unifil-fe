import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { useCallback, useEffect } from "react";

import { UsuarioMapper } from "@/infrastructure";

import UsuarioFormAdapter from "../adapters/UsuarioFormAdapter";
import usuarioFormSchema from "../schemas/usuarioFormSchema";

import useTenantUsuarioService from "./useTenantUsuarioService";

const useTenantUsuarioForm = (id?: string) => {
  const { usuario, createUsuarioMutation, updateUsuarioMutation } =
    useTenantUsuarioService({ id, usuario: { enabled: !!id } });

  const { form: initialValues, selectOptions } = UsuarioFormAdapter({
    usuario: usuario.data?.items[0],
  });

  const form = useForm({
    initialValues,
    validate: zod4Resolver(usuarioFormSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && usuario.data?.items[0]) {
      form.setValues(initialValues);
    }
    return () => { form.reset(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usuario.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = usuarioFormSchema.parse(formData);
      const dto = UsuarioMapper.toTenantUsuarioCreationDto(parsed);
      if (id) {
        await updateUsuarioMutation.mutateAsync({ id, payload: dto });
        return;
      }
      await createUsuarioMutation.mutateAsync(dto);
    },
    [id, createUsuarioMutation, updateUsuarioMutation]
  );

  return { ...form, selectOptions, submit };
};

export default useTenantUsuarioForm;
