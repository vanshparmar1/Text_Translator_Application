import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightLeft, Copy, Check, Loader2 } from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import { translateText, getLanguages } from '../services/api';

const Translator = () => {
    const [inputText, setInputText] = useState('');
    const [translatedText, setTranslatedText] = useState('');
    const [targetLanguage, setTargetLanguage] = useState('es');
    const [languages, setLanguages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        const loadLanguages = async () => {
            const langs = await getLanguages();
            setLanguages(langs);
        };
        loadLanguages();
    }, []);

    const handleTranslate = async () => {
        if (!inputText.trim()) return;

        setIsLoading(true);
        try {
            const result = await translateText(inputText, targetLanguage);
            // Adjust based on actual API response structure
            const translation = result.data?.translations?.[0]?.translatedText || 'Translation failed';
            setTranslatedText(translation);
        } catch (error) {
            setTranslatedText('Error: Could not translate. Please check your API key.');
        } finally {
            setIsLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (translatedText) {
            navigator.clipboard.writeText(translatedText);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 shadow-2xl"
            >
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Input Section */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-slate-400">English (Source)</label>
                        </div>
                        <textarea
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Enter text to translate..."
                            className="w-full h-64 bg-slate-900/50 border border-slate-700 rounded-2xl p-4 text-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none transition-all"
                        />
                        <div className="text-right text-xs text-slate-500">
                            {inputText.length} chars
                        </div>
                    </div>

                    {/* Output Section */}
                    <div className="space-y-4">
                        <LanguageSelector
                            languages={languages}
                            selectedLanguage={targetLanguage}
                            onSelect={setTargetLanguage}
                        />

                        <div className="relative">
                            <textarea
                                readOnly
                                value={translatedText}
                                placeholder="Translation will appear here..."
                                className="w-full h-64 bg-slate-900/50 border border-slate-700 rounded-2xl p-4 text-lg text-blue-100 placeholder-slate-600 focus:outline-none resize-none"
                            />
                            {translatedText && (
                                <button
                                    onClick={copyToClipboard}
                                    className="absolute bottom-4 right-4 p-2 bg-slate-800 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                                    title="Copy translation"
                                >
                                    {isCopied ? <Check size={18} /> : <Copy size={18} />}
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Action Bar */}
                <div className="mt-8 flex justify-center">
                    <button
                        onClick={handleTranslate}
                        disabled={isLoading || !inputText.trim()}
                        className="group relative inline-flex items-center justify-center px-8 py-3 font-semibold text-white transition-all duration-200 bg-blue-600 rounded-full hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                Translating...
                            </>
                        ) : (
                            <>
                                Translate Text
                                <ArrowRightLeft className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                        <div className="absolute -inset-3 rounded-full bg-blue-400/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default Translator;
