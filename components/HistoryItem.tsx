
import React from 'react';
import { HistoryEntry, Language } from '../types';
import { DeleteIcon } from './icons/DeleteIcon';

interface HistoryItemProps {
    item: HistoryEntry;
    languages: Language[];
    onClick: () => void;
    onDelete: () => void;
}

const getLanguageName = (code: string, languages: Language[]): string => {
    if (code === 'auto') return 'Auto-Detect';
    return languages.find(lang => lang.code === code)?.name || code;
};

export const HistoryItem: React.FC<HistoryItemProps> = ({ item, languages, onClick, onDelete }) => {
    const sourceLangName = getLanguageName(item.sourceLang, languages);
    const targetLangName = getLanguageName(item.targetLang, languages);
    
    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent onClick from firing on the parent
        onDelete();
    };

    return (
        <div
            onClick={onClick}
            className="bg-surface p-4 rounded-lg cursor-pointer hover:bg-border transition-colors group"
        >
            <div className="flex justify-between items-start">
                <div>
                    <div className="text-xs text-text-secondary mb-2">
                        {sourceLangName} &rarr; {targetLangName}
                    </div>
                    <p className="text-text-primary line-clamp-2">{item.inputText}</p>
                    <p className="text-accent line-clamp-2 mt-1">{item.outputText}</p>
                </div>
                <button
                    onClick={handleDelete}
                    className="p-2 text-text-secondary hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Delete history item"
                >
                    <DeleteIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};
