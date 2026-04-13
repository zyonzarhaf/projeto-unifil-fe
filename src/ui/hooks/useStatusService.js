import { notifications } from '@mantine/notifications';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useNavigate } from 'react-router';

import ApplicationService from '@/application-services/ApplicationService';
import { 
  AxiosStatusRepository,
} from '@/infrastructure';

const useStatusService = ({
  status = { enabled: false, params: {} },
  statusList = { enabled: false, params: {} },
  id = null,
} = {}) => {
  const applicationService = useMemo(
    () => ApplicationService({
      statusRepository: AxiosStatusRepository(),
      metodologiaRepository: null,
      papelRepository: null,
      projetoRepository: null,
      etapaRepository: null,
      tarefaRepository: null,
      comentarioRepository: null,
    }),
    []
  );

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const statusQuery = useQuery({
    queryKey: ['status', id, status.params],
    queryFn: () => applicationService.getStatusById(id),
    enabled: status.enabled && !!id,
  });

  const statusListQuery = useQuery({
    queryKey: ['status', statusList.params],
    queryFn: () => applicationService.findStatus(statusList.params),
    enabled: statusList.enabled,
  });

  const createStatusMutation = useMutation({
    mutationFn: (payload) => applicationService.createStatus(payload),
    onSuccess: () => {
      notifications.show({
        title: 'Status',
        message: 'Status criado com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['status'] });
      navigate('/status');
    },
    onError: (error) => {
      notifications.show({
        title: 'Status',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, payload }) => applicationService.updateStatusById(id, payload),
    onSuccess: () => {
      notifications.show({
        title: 'Status',
        message: 'Status atualizado com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['status'] });
      navigate('/status');
    },
    onError: (error) => {
      notifications.show({
        title: 'Status',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const deleteStatusMutation = useMutation({
    mutationFn: (id) => applicationService.deleteStatusById(id),
    onSuccess: () => {
      notifications.show({
        title: 'Status',
        message: 'Status removido com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['status'] });
    },
    onError: (error) => {
      notifications.show({
        title: 'Status',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  return {
    status: {
      data: statusQuery.data || null,
      error: statusQuery.error,
      isError: statusQuery.isError,
      isPending: statusQuery.isPending,
    },
    statusList: {
      data: statusListQuery.data || [],
      error: statusListQuery.error,
      isError: statusListQuery.isError,
      isPending: statusListQuery.isPending,
    },
    createStatusMutation,
    updateStatusMutation,
    deleteStatusMutation,
  };
};

export default useStatusService;
