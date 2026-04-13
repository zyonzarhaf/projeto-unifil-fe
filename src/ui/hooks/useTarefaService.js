import { notifications } from '@mantine/notifications';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useNavigate } from 'react-router';

import ApplicationService from '@/application-services/ApplicationService';
import { 
  AxiosTarefaRepository,
  AxiosStatusRepository,
} from '@/infrastructure';

const useTarefaService = ({
  tarefa = { enabled: false, params: {} },
  tarefas = { enabled: false, params: {} },
  id = null,
} = {}) => {
  const applicationService = useMemo(
    () => ApplicationService({
      statusRepository: AxiosStatusRepository(),
      metodologiaRepository: null,
      papelRepository: null,
      projetoRepository: null,
      etapaRepository: null,
      tarefaRepository: AxiosTarefaRepository(),
      comentarioRepository: null,
    }),
    []
  );

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const tarefaQuery = useQuery({
    queryKey: ['tarefa', id, tarefa.params],
    queryFn: () => applicationService.getTarefaById(id),
    enabled: tarefa.enabled && !!id,
  });

  const tarefasQuery = useQuery({
    queryKey: ['tarefas', tarefas.params],
    queryFn: () => applicationService.findTarefas(tarefas.params),
    enabled: tarefas.enabled,
  });

  const createTarefaMutation = useMutation({
    mutationFn: (payload) => applicationService.createTarefa(payload),
    onSuccess: () => {
      notifications.show({
        title: 'Tarefas',
        message: 'Tarefa criada com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['tarefas'] });
      navigate('/tarefas');
    },
    onError: (error) => {
      notifications.show({
        title: 'Tarefas',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const updateTarefaMutation = useMutation({
    mutationFn: ({ id, payload }) => applicationService.updateTarefaById(id, payload),
    onSuccess: () => {
      notifications.show({
        title: 'Tarefas',
        message: 'Tarefa atualizada com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['tarefas'] });
      navigate('/tarefas');
    },
    onError: (error) => {
      notifications.show({
        title: 'Tarefas',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const deleteTarefaMutation = useMutation({
    mutationFn: (id) => applicationService.deleteTarefaById(id),
    onSuccess: () => {
      notifications.show({
        title: 'Tarefas',
        message: 'Tarefa removida com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['tarefas'] });
    },
    onError: (error) => {
      notifications.show({
        title: 'Tarefas',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  return {
    tarefa: {
      data: tarefaQuery.data || null,
      error: tarefaQuery.error,
      isError: tarefaQuery.isError,
      isPending: tarefaQuery.isPending,
    },
    tarefas: {
      data: tarefasQuery.data?.data || [],
      error: tarefasQuery.error,
      isError: tarefasQuery.isError,
      isPending: tarefasQuery.isPending,
      metadata: tarefasQuery.data?.metadata || null,
    },
    createTarefaMutation,
    updateTarefaMutation,
    deleteTarefaMutation,
  };
};

export default useTarefaService;
