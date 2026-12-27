const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors());
app.use(express.json());

// =========================
// GEMINI API
// =========================

if (!process.env.GEMINI_API_KEY) {
console.error("❌ GEMINI_API_KEY পাওয়া যায়নি। .env ফাইল চেক করো।");
process.exit(1);
}

const ai = new GoogleGenAI({
apiKey: process.env.GEMINI_API_KEY
});

// =========================
// TEST ROUTE
// =========================

app.get("/api/health", (req, res) => {
res.json({
status: "OK",
message: "EduMatch AI Tutor server is running."
});
});

// =========================
// AI TUTOR
// =========================

app.post("/api/ask", async (req, res) => {


console.log("📩 Question received:", req.body.question);

try {

    const question = req.body.question;

    if (!question || !question.trim()) {
        return res.status(400).json({
            error: "Please write a question."
        });
    }

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: question.trim(),
        config: { systemInstruction:
            "You are EduMatch AI Tutor. " +
            "Help school students learn clearly and safely. " +
            "Explain answers step by step using simple language. " +
            "If the student asks in Bengali, answer in Bengali. " +
            "If the student asks in English, answer in English." } });

    console.log("✅ Gemini answer received");

    res.json({
        answer: response.text || "No answer received."
    });

} catch (error) {

    console.error("❌ GEMINI ERROR:");
    console.error(error);

    res.status(500).json({
        error:
            error.message ||
            "AI Tutor could not answer right now."
    });
}



});

// =========================
// START SERVER
// =========================

const PORT = process.env.PORT || 3000; app.listen(PORT, "0.0.0.0", () => {


console.log(
    "🤖 EduMatch AI Tutor running on port " + PORT
);

console.log(
    "📱 Phone access: http://10.96.7.160:3000"
);


});
