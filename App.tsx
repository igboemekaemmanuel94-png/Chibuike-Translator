import React, { useState, useEffect, useCallback } from 'react';
import { Language, HistoryEntry } from './types';
import { translateText } from './services/translationService';
import { LanguageSelector } from './components/LanguageSelector';
import { TranslationTextArea } from './components/TranslationTextArea';
import { HistoryList } from './components/HistoryList';
import { SwapIcon } from './components/icons/SwapIcon';
import { useLocalStorage } from './hooks/useLocalStorage';
import { LANGUAGES } from './lib/languages';

const App: React.FC = () => {
    const [sourceLang, setSourceLang] = useState<string>('auto');
    const [targetLang, setTargetLang] = useState<string>('en');
    const [inputText, setInputText] = useState<string>('');
    const [outputText, setOutputText] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [history, setHistory] = useLocalStorage<HistoryEntry[]>('translationHistory', []);

    useEffect(() => {
        // Set default target language based on browser preference
        const browserLang = navigator.language.split('-')[0];
        if (LANGUAGES.some(lang => lang.code === browserLang)) {
            setTargetLang(browserLang);
        }
    }, []);

    const handleTranslate = useCallback(async () => {
        if (!inputText.trim()) {
            setOutputText('');
            return;
        }

        setIsLoading(true);
        setError(null);
        setOutputText('Translating...');

        try {
            const translatedText = await translateText(inputText, sourceLang, targetLang);
            setOutputText(translatedText);

            const newHistoryEntry: HistoryEntry = {
                id: Date.now(),
                sourceLang,
                targetLang,
                inputText,
                outputText: translatedText,
            };
            setHistory(prevHistory => [newHistoryEntry, ...prevHistory.slice(0, 19)]);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(`Translation failed: ${errorMessage}`);
            setOutputText('');
        } finally {
            setIsLoading(false);
        }
    }, [inputText, sourceLang, targetLang, setHistory]);

    const handleSwapLanguages = () => {
        if (sourceLang === 'auto') return;
        setSourceLang(targetLang);
        setTargetLang(sourceLang);
        setInputText(outputText);
        setOutputText(inputText);
    };

    const handleHistoryItemClick = (item: HistoryEntry) => {
        setInputText(item.inputText);
        setOutputText(item.outputText);
        setSourceLang(item.sourceLang);
        setTargetLang(item.targetLang);
        window.scrollTo(0, 0);
    };
    
    const handleDeleteHistoryItem = (id: number) => {
        setHistory(prev => prev.filter(item => item.id !== id));
    };

    const handleClearHistory = () => {
        setHistory([]);
    };

    return (
        <div className="min-h-screen bg-background font-sans text-text-primary p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-4xl sm:text-5xl font-bold text-accent">Chibuike Translator</h1>
                    <p className="text-text-secondary mt-2">Powered by Gemini - Fast, Smart & Private Translations</p>
                </header>

                <main className="bg-surface rounded-xl shadow-lg p-4 sm:p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center mb-4">
                        <LanguageSelector
                            languages={LANGUAGES}
                            selectedLang={sourceLang}
                            onSelectLang={setSourceLang}
                            includeAuto={true}
                        />
                        <div className="flex justify-center">
                             <button
                                onClick={handleSwapLanguages}
                                className="p-2 rounded-full bg-background hover:bg-border transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={sourceLang === 'auto'}
                                aria-label="Swap languages"
                            >
                                <SwapIcon className="w-6 h-6 text-accent" />
                            </button>
                        </div>
                        <LanguageSelector
                            languages={LANGUAGES}
                            selectedLang={targetLang}
                            onSelectLang={setTargetLang}
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                        <TranslationTextArea
                            id="input-text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Enter text..."
                            isReadOnly={false}
                        />
                        <TranslationTextArea
                            id="output-text"
                            value={isLoading ? 'Translating...' : outputText}
                            placeholder="Translation"
                            isReadOnly={true}
                            isLoading={isLoading}
                        />
                    </div>
                    
                    {error && <p className="text-red-400 text-center mb-4">{error}</p>}

                    <div className="flex justify-center">
                        <button
                            onClick={handleTranslate}
                            disabled={isLoading || !inputText.trim()}
                            className="w-full max-w-xs bg-primary hover:bg-secondary text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Translating...
                                </>
                            ) : "Translate"}
                        </button>
                    </div>
                </main>
                
                <HistoryList 
                  history={history}
                  languages={LANGUAGES}
                  onItemClick={handleHistoryItemClick}
                  onDeleteItem={handleDeleteHistoryItem}
                  onClearHistory={handleClearHistory}
                />
            </div>
        </div>
    );
};

export default App;