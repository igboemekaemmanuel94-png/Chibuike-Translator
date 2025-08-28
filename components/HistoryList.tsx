
import React from 'react';
import { HistoryEntry, Language } from '../types';
import { HistoryItem } from './HistoryItem';

interface HistoryListProps {
    history: HistoryEntry[];
    languages: Language[];
    onItemClick: (item: HistoryEntry) => void;
    onDeleteItem: (id: number) => void;
    onClearHistory: () => void;
}

export const HistoryList: React.FC<HistoryListProps> = ({ history, languages, onItemClick, onDeleteItem, onClearHistory }) => {
    if (history.length === 0) {
        return null;
    }

    return (
        <section className="mt-12">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-text-secondary">History</h2>
                <button
                    onClick={onClearHistory}
                    className="text-sm text-accent hover:underline"
                >
                    Clear History
                </button>
            </div>
            <div className="space-y-4">
                {history.map(item => (
                    <HistoryItem
                        key={item.id}
                        item={item}
                        languages={languages}
                        onClick={() => onItemClick(item)}
                        onDelete={() => onDeleteItem(item.id)}
                    />
                ))}
            </div>
        </section>
    );
};
