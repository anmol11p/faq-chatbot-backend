import mongoose from "mongoose";

const faqSchema = new mongoose.Schema({
  id: { type: String, required: true },
  question: { type: String, required: true },
  answer: { type: String, required: true },
  embedding: { type: [Number], required: true },
});

export default mongoose.model("faqs", faqSchema);
