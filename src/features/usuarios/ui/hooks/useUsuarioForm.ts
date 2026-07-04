import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useEffect } from "react";

import { useOrganizacaoCtxService } from "@/features/ctx/ui/hooks";
import usePermissions from "@/ui/hooks/usePermissions";

import { UsuarioMapper } from "../../infrastructure";
import { UsuarioFormAdapter } from "../adapters";
import { usuarioFormSchema } from "../schemas";

import useUsuarioService from "./useUsuarioService";

const useUsuarioForm = (id?: string) => {
  const { can } = usePermissions();

  const { usuario, createUsuarioMutation, updateUsuarioMutation } =
    useUsuarioService({
      id,
      usuario: { enabled: !!id },
    });

  const { organizacoesCtx } = useOrganizacaoCtxService({
    organizacoesCtx: { enabled: can("usuarios.assign-organizacoes") },
  });

  const organizacaoOptions = (organizacoesCtx.data?.items ?? []).map((o) => ({
    value: String(o.id),
    label: o.nome,
  }));

  const { form: initialValues } = UsuarioFormAdapter({
    usuario: usuario.data?.items[0],
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(usuarioFormSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && usuario.data?.items[0]) {
      form.setValues(initialValues);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usuario.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = usuarioFormSchema.parse(formData);
      const dto = UsuarioMapper.toUsuarioCreationDto({
        ...parsed,
        ...(can("usuarios.assign-role-admin") && { role: parsed.role }),
        ...(!can("usuarios.assign-organizacoes") && { organizacaoIds: undefined }),
      });

      if (id) {
        await updateUsuarioMutation.mutateAsync({ id, dto });
        return;
      }

      await createUsuarioMutation.mutateAsync(dto);
    },
    [id, can, createUsuarioMutation, updateUsuarioMutation]
  );

  return {
    ...form,
    organizacaoOptions,
    error:
      createUsuarioMutation.error || updateUsuarioMutation.error,
    isError:
      createUsuarioMutation.isError ||
      updateUsuarioMutation.isError,
    isPending:
      createUsuarioMutation.isPending ||
      updateUsuarioMutation.isPending,
    submit,
  };
};

export default useUsuarioForm;
