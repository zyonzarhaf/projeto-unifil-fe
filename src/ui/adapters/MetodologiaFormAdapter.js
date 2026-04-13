/**
 * Transforms a Metodologia entity into a form-compatible object for Mantine forms.
 * Used when pre-filling forms for updating existing metodologia data.
 * 
 * @param {Object} params - Parameters object
 * @param {Metodologia} params.metodologia - The metodologia entity to transform
 * @returns {Object} Form-compatible object with transformed values
 */

const MetodologiaFormAdapter = ({ metodologia }) => {
  return {
    metodologia: {
      nome: metodologia?.nome ?? "",
    },
    htmlSelectOptions: {},
  };
};

export default MetodologiaFormAdapter;
