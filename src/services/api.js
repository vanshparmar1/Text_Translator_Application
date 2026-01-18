import axios from 'axios';

const BASE_URL = 'http://localhost:5000/translate';

export const translateText = async (text, targetLanguage) => {
    try {
        const response = await axios.post(BASE_URL, {
            text,
            targetLanguage
        });
        return response.data;
    } catch (error) {
        console.error('Translation API Error:', error);
        throw error;
    }
};

export const getLanguages = async () => {
    // Returning a curated list of popular languages
    return [
        { code: 'es', name: 'Spanish' },
        { code: 'fr', name: 'French' },
        { code: 'de', name: 'German' },
        { code: 'it', name: 'Italian' },
        { code: 'pt', name: 'Portuguese' },
        { code: 'ru', name: 'Russian' },
        { code: 'ja', name: 'Japanese' },
        { code: 'ko', name: 'Korean' },
        { code: 'zh', name: 'Chinese (Simplified)' },
        { code: 'hi', name: 'Hindi' },
        { code: 'ar', name: 'Arabic' },
    ];
};
