import { schemaResolver, useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo } from "react";
import { useNavigate } from "react-router";

import { TarefaMapper } from "@/infrastructure";
import { useService } from "@/ui/context";

import TarefaFormAdapter from "../adapters/TarefaFormAdapter";
import tarefaFormSchema from "../schemas/tarefaFormSchema";

import { useTarefaService } from "./";

type UseTarefaFormOptions = {
  defaultProjetoId?: string;
};

const useTarefaForm = (id?: string, options: UseTarefaFormOptions = {}) => {
  const { defaultProjetoId } = options;
  const projetoService = useService("projetoService");
  const statusService = useService("statusService");
  const tenantUsuarioService = useService("tenantUsuarioService");
  const tarefaService = useService("tarefaService");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { tarefa } = useTarefaService({ id, tarefa: { enabled: !!id } });

  const projetosQuery = useQuery({
    queryKey: ["projetos"],
    queryFn: () => projetoService.findProjetos(),
  });

  const statusQuery = useQuery({
    queryKey: ["status"],
    queryFn: () => statusService.findStatus(),
  });

  const usuariosQuery = useQuery({
    queryKey: ["tenantUsuarios"],
    queryFn: () => tenantUsuarioService.findTenantUsuarios(),
  });

  const { form: adapterValues, selectOptions } = TarefaFormAdapter({
    tarefa: tarefa.data?.items[0],
    projetos: projetosQuery.data?.items ?? [],
    status: statusQuery.data?.items ?? [],
    usuarios: usuariosQuery.data?.items ?? [],
  });

  const initialValues = {
    ...adapterValues,
    ...(defaultProjetoId && { projetoId: defaultProjetoId }),
  };

  const form = useForm({
    initialValues,
    validate: schemaResolver(tarefaFormSchema),
    validateInputOnBlur: true,
  });

  const selectedProjeto = useMemo(() => {
    const pid = form.values.projetoId;
    if (!pid) return null;
    return projetosQuery.data?.items?.find((p) => p.id === Number(pid)) ?? null;
  }, [form.values.projetoId, projetosQuery.data]);

  const etapasOptions = useMemo(
    () =>
      (selectedProjeto?.metodologia?.etapas ?? []).map((e) => ({
        value: String(e.id),
        label: e.descricao,
      })),
    [selectedProjeto]
  );

  useEffect(() => {
    if (id && tarefa.data?.items[0]) {
      form.setValues(initialValues);
    }
    return () => { form.reset(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tarefa.data, id]);

  const createTarefaMutation = useMutation({
    mutationFn: (dto: unknown) => tarefaService.createTarefa(dto),
    onSuccess: () => {
      notifications.show({ title: "Tarefas", message: "Tarefa criada com sucesso!", color: "green" });
      queryClient.invalidateQueries({ queryKey: ["tarefas"] });
      queryClient.invalidateQueries({ queryKey: ["projeto"] });
      navigate(-1);
    },
    onError: (error: Error) => {
      notifications.show({ title: "Tarefas", message: error.message, color: "red" });
    },
  });

  const updateTarefaMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: unknown }) =>
      tarefaService.updateTarefaById(Number(id), payload),
    onSuccess: () => {
      notifications.show({ title: "Tarefas", message: "Tarefa atualizada com sucesso!", color: "green" });
      queryClient.invalidateQueries({ queryKey: ["tarefas"] });
      navigate(-1);
    },
    onError: (error: Error) => {
      notifications.show({ title: "Tarefas", message: error.message, color: "red" });
    },
  });

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = tarefaFormSchema.parse(formData);
      const dto = TarefaMapper.toTarefaCreationDto(parsed);

      if (id) {
        await updateTarefaMutation.mutateAsync({ id, payload: dto });
        return;
      }
      await createTarefaMutation.mutateAsync(dto);
    },
    [id, createTarefaMutation, updateTarefaMutation]
  );

  return {
    ...form,
    selectOptions: { ...selectOptions, etapas: etapasOptions },
    error:
      createTarefaMutation.error || updateTarefaMutation.error,
    isError:
      createTarefaMutation.isError ||
      updateTarefaMutation.isError,
    isPending:
      createTarefaMutation.isPending ||
      updateTarefaMutation.isPending,
    submit,
    tarefa,
  };
};

export default useTarefaForm;
