import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useEtapaService } from "@/features/etapas/ui/hooks";
import { useProjetoService } from "@/features/projetos/ui/hooks";
import { useStatusService } from "@/features/status/ui/hooks";
import { useUsuarioService } from "@/features/usuarios/ui/hooks";
import { TarefaMapper } from "@/infrastructure";
import type { TarefaCreationForm } from "@/infrastructure";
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
  const [searchEtapas, setSearchEtapas] = useState("");
  const [selectedProjetoId, setSelectedProjetoId] = useState(defaultProjetoId ?? "");
  const isFormInitializedRef = useRef(false);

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

  const selectedMetodologiaId = useMemo(() => {
    if (!selectedProjetoId) return null;
    const projeto = projetosInfinite.data.find((p) => p.id === Number(selectedProjetoId));
    return projeto?.metodologiaId ?? null;
  }, [selectedProjetoId, projetosInfinite.data]);

  const { etapasInfinite } = useEtapaService({
    etapasInfinite: {
      enabled: true,
      params: {
        ...(searchEtapas && { "filter[descricao]": searchEtapas }),
        ...(selectedMetodologiaId && { "filter[metodologia_id]": selectedMetodologiaId }),
      },
    },
  });

  const { form: adapterValues, selectOptions } = TarefaFormAdapter({
    tarefa: tarefa.data?.items[0],
    projetos: projetosInfinite.data,
    status: statusListInfinite.data,
    usuarios: usuariosInfinite.data,
    etapas: etapasInfinite.data,
  });

  const initialValues = {
    ...adapterValues,
    ...(defaultProjetoId && { projetoId: defaultProjetoId }),
  };

  const form = useForm({
    initialValues,
    validate: schemaResolver(tarefaFormSchema),
    validateInputOnBlur: true,
    onValuesChange: (values) => {
      if (isFormInitializedRef.current && values.projetoId !== selectedProjetoId) {
        setSelectedProjetoId(values.projetoId);
      }
    },
  });

  useEffect(() => {
    if (id && tarefa.data?.items[0]) {
      form.setValues(initialValues);
    }
    isFormInitializedRef.current = true;
    return () => { form.reset(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tarefa.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = tarefaFormSchema.parse(formData);
      const dto = TarefaMapper.toTarefaCreationDto(parsed as TarefaCreationForm);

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
    selectOptions,
    submit,
    setSearchProjetos,
    setSearchStatus,
    setSearchUsuarios,
    setSearchEtapas,
    projetosInfiniteScroll: toInfiniteScroll(projetosInfinite),
    statusInfiniteScroll: toInfiniteScroll(statusListInfinite),
    usuariosInfiniteScroll: toInfiniteScroll(usuariosInfinite),
    etapasInfiniteScroll: toInfiniteScroll(etapasInfinite),
  };
};

export default useTarefaForm;
