import express from "express";
import cors from "cors";
import embed from "./services/embed.js";
import connectDb from "./services/vectorstore.js";
import faqRoute from "./Routers/faq.js";
import searchRoute from "./Routers/search.js";
const app = express();
app.use(express.json());
app.use(cors());
console.log(await connectDb());

//? router
app.use("/faq", faqRoute);
app.use("/search", searchRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server is run on PORT: http://localhost:${PORT}/`);
});
