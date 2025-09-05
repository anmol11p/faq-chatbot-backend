import express, { Router } from "express";
import embed from "../services/embed.js";
import saveFaqs from "../functions/saveFaq.js";
const router = express.Router();

// save the faq in vector form in db

router.post("/", async (req, res) => {
  try {
    let faqs = req.body;
    if (!Array.isArray(faqs)) {
      faqs = [faqs]; // If a single object was sent, wrap it in an array
    }
    const faqsWithEmbeddings = await Promise.all(
      faqs.map(async ({ id, question, answer }) => {
        const vector = await embed(question + " " + answer);
        return { id, question, answer, embedding: vector };
      })
    );
    const docs = await saveFaqs(faqsWithEmbeddings);
    res.status(201).json({
      message: "FAQs saved successfully",
      count: docs.length,
      faqs: docs,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
