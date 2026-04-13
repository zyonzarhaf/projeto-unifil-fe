import { notifications } from '@mantine/notifications';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useNavigate } from 'react-router';

import ApplicationService from '@/application-services/ApplicationService';
import { 
  AxiosEtapaRepository,
  AxiosStatusRepository,
} from '@/infrastructure';

const useEtapaService = ({
  etapa = { enabled: false, params: {} },
  etapas = { enabled: false, params: {} },
  id = null,
} = {}) => {
  const applicationService = useMemo(
    () => ApplicationService({
      statusRepository: AxiosStatusRepository(),
      metodologiaRepository: null,
      papelRepository: null,
      projetoRepository: null,
      etapaRepository: AxiosEtapaRepository(),
      tarefaRepository: null,
      comentarioRepository: null,
    }),
    []
  );

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const etapaQuery = useQuery({
    queryKey: ['etapa', id, etapa.params],
    queryFn: () => applicationService.getEtapaById(id),
    enabled: etapa.enabled && !!id,
  });

  const etapasQuery = useQuery({
    queryKey: ['etapas', etapas.params],
    queryFn: () => applicationService.findEtapas(etapas.params),
    enabled: etapas.enabled,
  });

  const createEtapaMutation = useMutation({
    mutationFn: (payload) => applicationService.createEtapa(payload),
    onSuccess: () => {
      notifications.show({
        title: 'Etapas',
        message: 'Etapa criada com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['etapas'] });
      navigate('/etapas');
    },
    onError: (error) => {
      notifications.show({
        title: 'Etapas',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const updateEtapaMutation = useMutation({
    mutationFn: ({ id, payload }) => applicationService.updateEtapaById(id, payload),
    onSuccess: () => {
      notifications.show({
        title: 'Etapas',
        message: 'Etapa atualizada com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['etapas'] });
      navigate('/etapas');
    },
    onError: (error) => {
      notifications.show({
        title: 'Etapas',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const deleteEtapaMutation = useMutation({
    mutationFn: (id) => applicationService.deleteEtapaById(id),
    onSuccess: () => {
      notifications.show({
        title: 'Etapas',
        message: 'Etapa removida com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['etapas'] });
    },
    onError: (error) => {
      notifications.show({
        title: 'Etapas',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  return {
    etapa: {
      data: etapaQuery.data || null,
      error: etapaQuery.error,
      isError: etapaQuery.isError,
      isPending: etapaQuery.isPending,
    },
    etapas: {
      data: etapasQuery.data?.data || [],
      error: etapasQuery.error,
      isError: etapasQuery.isError,
      isPending: etapasQuery.isPending,
      metadata: etapasQuery.data?.metadata || null,
    },
    createEtapaMutation,
    updateEtapaMutation,
    deleteEtapaMutation,
  };
};

export default useEtapaService;
