import { pipeline } from "@xenova/transformers";
//? Create a feature-extraction pipeline
const embed = async (sentences) => {
  try {
    const extraction = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2"
    );

    const output = await extraction(sentences, {
      pooling: "mean",
      normalize: true,
    });
    return Array.from(output.data);
  } catch (error) {
    return error;
  }
};

export default embed;
