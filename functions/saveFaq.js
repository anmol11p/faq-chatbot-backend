import faqmodel from "../model/faqModel.js";

const saveFaqs = async (faqs) => {
  try {
    if (Array.isArray(faqs)) {
      // Insert many at once
      return await faqmodel.insertMany(faqs);
    } else {
      // Insert a single FAQ
      return await faqmodel.create(faqs);
    }
  } catch (error) {
    return error;
  }
};

export default saveFaqs;
