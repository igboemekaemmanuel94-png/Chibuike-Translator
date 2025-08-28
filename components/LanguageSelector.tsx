
import React from 'react';
import { Language } from '../types';

interface LanguageSelectorProps {
    languages: Language[];
    selectedLang: string;
    onSelectLang: (langCode: string) => void;
    includeAuto?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ languages, selectedLang, onSelectLang, includeAuto = false }) => {
    return (
        <div className="w-full">
            <select
                value={selectedLang}
                onChange={(e) => onSelectLang(e.target.value)}
                className="w-full p-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            >
                {includeAuto && <option value="auto">Auto-detect Language</option>}
                {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                        {lang.name}
                    </option>
                ))}
            </select>
        </div>
    );
};
