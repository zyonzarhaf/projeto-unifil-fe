import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import ApplicationService from '@/application-services/ApplicationService';
import { 
  AxiosPapelRepository,
  AxiosStatusRepository,
} from '@/infrastructure';

const usePapelService = ({
  papel = { enabled: false, params: {} },
  papeis = { enabled: false, params: {} },
  id = null,
} = {}) => {
  const applicationService = useMemo(
    () => ApplicationService({
      statusRepository: AxiosStatusRepository(),
      metodologiaRepository: null,
      papelRepository: AxiosPapelRepository(),
      projetoRepository: null,
      etapaRepository: null,
      tarefaRepository: null,
      comentarioRepository: null,
    }),
    []
  );

  const papelQuery = useQuery({
    queryKey: ['papel', id, papel.params],
    queryFn: () => applicationService.getPapelById(id),
    enabled: papel.enabled && !!id,
  });

  const papeisQuery = useQuery({
    queryKey: ['papeis', papeis.params],
    queryFn: () => applicationService.findPapeis(papeis.params),
    enabled: papeis.enabled,
  });

  return {
    papel: {
      data: papelQuery.data || null,
      error: papelQuery.error,
      isError: papelQuery.isError,
      isPending: papelQuery.isPending,
    },
    papeis: {
      data: papeisQuery.data?.data || [],
      error: papeisQuery.error,
      isError: papeisQuery.isError,
      isPending: papeisQuery.isPending,
      metadata: papeisQuery.data?.metadata || null,
    },
  };
};

export default usePapelService;
