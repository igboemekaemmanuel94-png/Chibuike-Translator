
export interface Language {
    code: string;
    name: string;
}

export interface HistoryEntry {
    id: number;
    sourceLang: string;
    targetLang: string;
    inputText: string;
    outputText: string;
}
