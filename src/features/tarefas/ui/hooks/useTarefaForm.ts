import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useEffect, useMemo, useState } from "react";

import { useProjetoService } from "@/features/projetos/ui/hooks";
import { useStatusService } from "@/features/status/ui/hooks";
import { useUsuarioService } from "@/features/usuarios/ui/hooks";
import { TarefaMapper } from "@/infrastructure";
import toInfiniteScroll from "@/ui/utils/toInfiniteScroll";

import TarefaFormAdapter from "../adapters/TarefaFormAdapter";
import tarefaFormSchema from "../schemas/tarefaFormSchema";

import { useTarefaService } from "./";

type UseTarefaFormOptions = {
  defaultProjetoId?: string | undefined;
};

const useTarefaForm = (id?: string, options: UseTarefaFormOptions = {}) => {
  const { defaultProjetoId } = options;

  const [searchProjetos, setSearchProjetos] = useState("");
  const [searchStatus, setSearchStatus] = useState("");
  const [searchUsuarios, setSearchUsuarios] = useState("");

  const { tarefa, createTarefaMutation, updateTarefaMutation } =
    useTarefaService({ id, tarefa: { enabled: !!id } });

  const { projetosInfinite } = useProjetoService({
    projetosInfinite: {
      enabled: true,
      params: searchProjetos ? { "filter[titulo]": searchProjetos } : {},
    },
  });

  const { statusListInfinite } = useStatusService({
    statusListInfinite: {
      enabled: true,
      params: searchStatus ? { "filter[descricao]": searchStatus } : {},
    },
  });

  const { usuariosInfinite } = useUsuarioService({
    usuariosInfinite: {
      enabled: true,
      params: searchUsuarios ? { "filter[nome]": searchUsuarios } : {},
    },
  });

  const { form: adapterValues, selectOptions } = TarefaFormAdapter({
    tarefa: tarefa.data?.items[0],
    projetos: projetosInfinite.data,
    status: statusListInfinite.data,
    usuarios: usuariosInfinite.data,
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
    return projetosInfinite.data.find((p) => p.id === Number(pid)) ?? null;
  }, [form.values.projetoId, projetosInfinite.data]);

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

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = tarefaFormSchema.parse(formData);
      const dto = TarefaMapper.toTarefaCreationDto(parsed);

      if (id) {
        await updateTarefaMutation.mutateAsync({ id, dto });
        return;
      }
      await createTarefaMutation.mutateAsync(dto);
    },
    [id, createTarefaMutation, updateTarefaMutation]
  );

  return {
    ...form,
    selectOptions: { ...selectOptions, etapas: etapasOptions },
    submit,
    setSearchProjetos,
    setSearchStatus,
    setSearchUsuarios,
    projetosInfiniteScroll: toInfiniteScroll(projetosInfinite),
    statusInfiniteScroll: toInfiniteScroll(statusListInfinite),
    usuariosInfiniteScroll: toInfiniteScroll(usuariosInfinite),
  };
};

export default useTarefaForm;
