import { notifications } from '@mantine/notifications';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useNavigate } from 'react-router';

import ApplicationService from '@/application-services/ApplicationService';
import { 
  AxiosMetodologiaRepository,
  AxiosStatusRepository,
} from '@/infrastructure';

const useMetodologiaService = ({
  metodologia = { enabled: false, params: {} },
  metodologias = { enabled: false, params: {} },
  id = null,
} = {}) => {
  const applicationService = useMemo(
    () => ApplicationService({
      statusRepository: AxiosStatusRepository(),
      metodologiaRepository: AxiosMetodologiaRepository(),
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

  const metodologiaQuery = useQuery({
    queryKey: ['metodologia', id, metodologia.params],
    queryFn: () => applicationService.getMetodologiaById(id),
    enabled: metodologia.enabled && !!id,
  });

  const metodologiasQuery = useQuery({
    queryKey: ['metodologias', metodologias.params],
    queryFn: () => applicationService.findMetodologias(metodologias.params),
    enabled: metodologias.enabled,
  });

  const createMetodologiaMutation = useMutation({
    mutationFn: (payload) => applicationService.createMetodologia(payload),
    onSuccess: () => {
      notifications.show({
        title: 'Metodologias',
        message: 'Metodologia criada com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['metodologias'] });
      navigate('/metodologias');
    },
    onError: (error) => {
      notifications.show({
        title: 'Metodologias',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const updateMetodologiaMutation = useMutation({
    mutationFn: ({ id, payload }) => applicationService.updateMetodologiaById(id, payload),
    onSuccess: () => {
      notifications.show({
        title: 'Metodologias',
        message: 'Metodologia atualizada com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['metodologias'] });
      navigate('/metodologias');
    },
    onError: (error) => {
      notifications.show({
        title: 'Metodologias',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const deleteMetodologiaMutation = useMutation({
    mutationFn: (id) => applicationService.deleteMetodologiaById(id),
    onSuccess: () => {
      notifications.show({
        title: 'Metodologias',
        message: 'Metodologia removida com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['metodologias'] });
    },
    onError: (error) => {
      notifications.show({
        title: 'Metodologias',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  return {
    metodologia: {
      data: metodologiaQuery.data || null,
      error: metodologiaQuery.error,
      isError: metodologiaQuery.isError,
      isPending: metodologiaQuery.isPending,
    },
    metodologias: {
      data: metodologiasQuery.data?.data || [],
      error: metodologiasQuery.error,
      isError: metodologiasQuery.isError,
      isPending: metodologiasQuery.isPending,
      metadata: metodologiasQuery.data?.metadata || null,
    },
    createMetodologiaMutation,
    updateMetodologiaMutation,
    deleteMetodologiaMutation,
  };
};

export default useMetodologiaService;
