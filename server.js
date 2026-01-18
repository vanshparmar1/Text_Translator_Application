import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/translate', async (req, res) => {
    const { text, targetLanguage } = req.body;

    if (!text || !targetLanguage) {
        return res.status(400).json({ error: 'Text and targetLanguage are required' });
    }

    const API_KEY = process.env.RAPIDAPI_KEY;
    const API_HOST = 'google-translate113.p.rapidapi.com';
    const BASE_URL = `https://${API_HOST}/api/v1/translator/json`;

    if (!API_KEY) {
        console.error('RAPIDAPI_KEY is missing in .env');
        return res.status(500).json({ error: 'Server configuration error' });
    }

    const options = {
        method: 'POST',
        url: BASE_URL,
        headers: {
            'content-type': 'application/json',
            'x-rapidapi-key': API_KEY,
            'x-rapidapi-host': API_HOST
        },
        data: {
            from: 'auto',
            to: targetLanguage,
            json: {
                q: text
            }
        }
    };

    try {
        const response = await axios.request(options);
        // Transform response to match frontend expectation
        // API returns { trans: { q: "translated text" } }
        // Frontend expects { data: { translations: [{ translatedText: "..." }] } }
        const translatedText = response.data.trans.q;
        res.json({
            data: {
                translations: [
                    { translatedText: translatedText }
                ]
            }
        });
    } catch (error) {
        console.error('Translation API Error:', error.response ? error.response.data : error.message);
        res.status(500).json({ error: 'Translation failed', details: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
