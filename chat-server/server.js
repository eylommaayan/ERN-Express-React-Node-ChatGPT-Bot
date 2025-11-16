// chat-server/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
console.log("OPENAI_API_KEY loaded?", !!process.env.OPENAI_API_KEY);

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "message is required" });
  }

  try {
    // בקשת fetch ל־OpenAI (Node 18+)
    const apiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini", // או דגם אחר שיש לך
        messages: [
          {
            role: "system",
            content:
              "You are DoggyBot, a friendly dog that answers briefly in Hebrew. Be nice and fun.",
          },
          { role: "user", content: message },
        ],
      }),
    });

    const data = await apiRes.json();

    if (!apiRes.ok) {
      console.error("OpenAI error:", data);
      return res.status(500).json({ error: "OpenAI API error" });
    }

    const reply =
      data.choices?.[0]?.message?.content ||
      "לא הצלחתי לחשוב על תשובה עכשיו 😅";

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`DoggyBot API running on http://localhost:${PORT}`);
});
