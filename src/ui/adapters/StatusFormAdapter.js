/**
 * Transforms a Status entity into a form-compatible object for Mantine forms.
 * Used when pre-filling forms for updating existing status data.
 * 
 * @param {Object} params - Parameters object
 * @param {Status} params.status - The status entity to transform
 * @returns {Object} Form-compatible object with transformed values
 */

const StatusFormAdapter = ({ status }) => {
  return {
    status: {
      nome: status?.nome ?? "",
    },
    htmlSelectOptions: {},
  };
};

export default StatusFormAdapter;
