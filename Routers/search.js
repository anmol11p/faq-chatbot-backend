import express, { Router } from "express";
import embed from "../services/embed.js";
import searchFaq from "../functions/searchFaq.js";
import answerPolish from "../services/llm.js";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      res.status(404).json({ message: "query is not finded" });
    }
    const vector = await embed(q);
    const answer = await searchFaq(vector, 3);

    res.status(200).json({ answer });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
