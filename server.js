import { rateLimit } from 'express-rate-limit'
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const app = express();
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        error: 'Too many requests. Please try again later.'
    }
});
console.log("Gemini API key loaded:", !!process.env.GEMINI_API_KEY);
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/chat', limiter);

app.post('/api/chat', async (req, res) => {
    console.log("Received message:", req.body.message);
    try {
        const message = req.body.message;
        if (typeof message !== 'string' || message.length > 2000) {
    return res.status(400).json({
        error: 'Message must be under 2000 characters.'
    });
}

        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: message
        });

        res.json({
            reply: response.text
        });

    } catch (error) {
    console.error("GEMINI ERROR:", error);

    res.status(500).json({
        error: error.message
    });
}
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`StudyBot server running on port ${PORT}`);
});
