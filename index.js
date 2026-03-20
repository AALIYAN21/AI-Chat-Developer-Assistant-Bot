import express from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
    console.error("ERROR: GEMINI_API_KEY is not set in .env");
    process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });
const modelName = "gemini-2.5-flash";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/api/chat", async (req, res) => {
    try {
        const { messages } = req.body;
        if (!Array.isArray(messages)) {
            return res.status(400).json({ error: "messages array required" });
        }

        const contents = [
            {
                role: "user",
                parts: [
                    {
                        text: "You are a helpful assistant for developers. Answer clearly and with code examples where relevant.",
                    },
                ],
            },
            ...messages.map((message) => ({
                role: message.role,
                parts: [{ text: message.text }],
            })),
        ];

        const response = await ai.models.generateContent({
            model: modelName,
            temperature: 0.7,
            maxOutputTokens: 6000,
            contents,
        });

        const replyText = response.text ?? "";

        res.json({
            reply: replyText,
            model: response.modelVersion ?? modelName,
        });
    } catch (error) {
        console.error("Gemini API error:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Unknown error" });
    }
});

app.listen(PORT, () => {
    console.log(`Chat UI server running on http://localhost:${PORT}`);
});