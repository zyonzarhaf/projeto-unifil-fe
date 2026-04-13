import { DateTime } from "luxon";

/**
 * Transforms a Projeto entity into a form-compatible object for Mantine forms.
 * Used when pre-filling forms for updating existing projeto data.
 * 
 * @param {Object} params - Parameters object
 * @param {Array} params.metodologias - Array of metodologia entities
 * @param {Projeto} params.projeto - The projeto entity to transform
 * @returns {Object} Form-compatible object with transformed values
 */

const ProjetoFormAdapter = ({ metodologias, status, projeto }) => {
  return {
    projeto: {
      metodologiaId: projeto?.metodologia?.id != null 
        ? String(projeto.metodologia.id) 
        : "",
      statusId: projeto?.status?.id != null 
        ? String(projeto.status.id) 
        : "",
      nome: projeto?.nome ?? "",
      descricao: projeto?.descricao ?? "",
      dataInicio: projeto?.dataInicio 
        ? DateTime.fromISO(projeto.dataInicio).toISODate() 
        : "",
      dataFim: projeto?.dataFim 
        ? DateTime.fromISO(projeto.dataFim).toISODate() 
        : "",
      dataVencimento: projeto?.dataVencimento 
        ? DateTime.fromISO(projeto.dataVencimento).toISODate() 
        : "",
    },
    htmlSelectOptions: {
      metodologias: metodologias?.map(metodologia => ({
        value: String(metodologia.id),
        label: String(metodologia.nome),
      })) || [],
      status: status?.map(s => ({
        value: String(s.id),
        label: String(s.nome),
      })) || [],
    },
  };
};

export default ProjetoFormAdapter;
