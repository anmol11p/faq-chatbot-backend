# 📌 Smart FAQ Bot – Project Structure

This project implements a **Smart FAQ Chatbot** using Node.js, Express, MongoDB Atlas (Vector Search), and AI models for embeddings + optional answer polishing.

---

## 📂 Project Structure

```
├── node_modules/                # Dependencies (auto-installed)
├── src/
│   ├── functions/
│   │   ├── saveFaq.js           # Logic for saving FAQs to MongoDB with embeddings
│   │   └── searchFaq.js         # Vector search logic using MongoDB Atlas $vectorSearch
│   │
│   ├── model/
│   │   └── faqModel.js          # Mongoose schema for FAQ documents
│   │
│   ├── routes/
│   │   ├── faq.js               # API routes for creating FAQs
│   │   └── search.js            # API route for searching FAQs via vector search
│   │
│   ├── services/
│   │   ├── embed.js             # Embedding text using Xenova MiniLM (all-MiniLM-L6-v2)
│   │   ├── llm.js               # (Optional) Polishing answers with Gemini / OpenAI LLM
│   │   └── vectorstore.js       # Helper functions to interact with MongoDB Atlas vector search
│   │
│   ├── app.js                   # Express app setup, middleware, routes
│   └── server.js                # Server entry point (connects DB + runs app)
│
├── .env                         # Environment variables (Mongo URI, API keys)
├── package.json                 # Dependencies & scripts
└── README.md                    # Project documentation
```

---

## ⚙️ Core Workflow

1. **Embedding & Saving**

   - `saveFaq.js` → Takes FAQ `{id, question, answer}`
   - Calls `embed.js` → Generates 384-dim vector embedding
   - Stores `{id, question, answer, embedding}` in **MongoDB Atlas**.

2. **Searching**

   - User query → embed with `embed.js`
   - Run `$vectorSearch` via `searchFaq.js`
   - Returns top-k similar FAQs (`id, question, answer`).

3. **(Optional) Answer Polishing**

   - Retrieved FAQ → passed to `llm.js`
   - Gemini / OpenAI LLM generates a polished, user-friendly response.

4. **Frontend Integration**
   - React widget → Sends user input to `/search` endpoint
   - Displays chatbot-style response with original source.

---

## 🚀 Scripts

```bash
# Run in dev mode
npm run dev

# Start server
npm start
```

---

## 🔮 Future Improvements

- Multi-turn conversation memory
- Feedback loop for better ranking
- Add authentication for admin FAQ management
- Deploy React widget for live demo

---
