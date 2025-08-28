import { GoogleGenAI } from "@google/genai";
import { LANGUAGES } from '../lib/languages';

// The API key is expected to be set as an environment variable.
const apiKey = process.env.API_KEY;
if (!apiKey) {
    // In a real app, you might want to show a more user-friendly message
    // or disable the translation functionality.
    console.error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: apiKey || '' });

const getLanguageName = (code: string): string | null => {
    const lang = LANGUAGES.find(l => l.code === code);
    return lang ? lang.name : null;
};

/**
 * Translates a given text using the Gemini API.
 * @param text The text to translate.
 * @param source The source language code ('auto' for auto-detection).
 * @param target The target language code.
 * @returns A promise that resolves to the translated text.
 */
export const translateText = async (text: string, source: string, target: string): Promise<string> => {
    if (!apiKey) {
        throw new Error("API key is not configured. Translation is disabled.");
    }
    
    const targetLangName = getLanguageName(target);
    if (!targetLangName) throw new Error(`Unsupported target language: ${target}`);

    let prompt = '';
    const instruction = "Only provide the translation, without any additional comments, context, or explanations. Do not include quotes unless they are part of the translated text itself.";

    if (source === 'auto') {
        prompt = `Translate the following text to ${targetLangName}. ${instruction}\n\nText: "${text}"`;
    } else {
        const sourceLangName = getLanguageName(source);
        if (!sourceLangName) throw new Error(`Unsupported source language: ${source}`);
        prompt = `Translate the following text from ${sourceLangName} to ${targetLangName}. ${instruction}\n\nText: "${text}"`;
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        const translatedText = response.text.trim();
        // The model might still sometimes wrap the output in quotes.
        if (translatedText.startsWith('"') && translatedText.endsWith('"')) {
            return translatedText.substring(1, translatedText.length - 1);
        }
        return translatedText;
    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("Failed to get translation from the AI model.");
    }
};
