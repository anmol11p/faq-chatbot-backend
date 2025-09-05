import faqmodel from "../model/faqModel.js";

const searchFaq = async (queryvector, k = 3) => {
  try {
    const result = await faqmodel.aggregate([
      {
        $vectorSearch: {
          index: "vector_index",
          path: "embedding",
          queryVector: queryvector,
          limit: k,
          numCandidates: 100,
        },
      },
      {
        $project: {
          _id: 0,
          embedding: 0,
        },
      },
    ]);

    return result;
  } catch (error) {
    return error;
  }
};

export default searchFaq;
