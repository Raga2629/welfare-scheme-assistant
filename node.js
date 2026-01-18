import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.post("/ask-gemini", async (req, res) => {
  const { schemeName, schemeInfo, question, language } = req.body;

  const prompt = `
You are a helpful government welfare assistant.

Scheme Name: ${schemeName}
Official Scheme Information: ${schemeInfo}

User Question: ${question}

Explain clearly in ${language === "te" ? "Telugu" : language === "hi" ? "Hindi" : "English"}.
Keep the explanation simple and helpful.
  `;

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_API_KEY",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    }
  );

  const result = await response.json();
  res.json({
    answer: result.candidates[0].content.parts[0].text
  });
});

app.listen(3000, () => console.log("Gemini server running"));
