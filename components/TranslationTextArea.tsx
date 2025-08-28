
import React, { useState } from 'react';
import { CopyIcon } from './icons/CopyIcon';

interface TranslationTextAreaProps {
    id: string;
    value: string;
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    placeholder: string;
    isReadOnly: boolean;
    isLoading?: boolean;
}

export const TranslationTextArea: React.FC<TranslationTextAreaProps> = ({ id, value, onChange, placeholder, isReadOnly, isLoading }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (value) {
            navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };
    
    return (
        <div className="relative w-full h-64">
            <textarea
                id={id}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                readOnly={isReadOnly}
                className={`w-full h-full p-4 pr-12 bg-background border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-accent transition-all ${isLoading ? 'opacity-50' : ''}`}
            />
             {value && (
                <button
                    onClick={handleCopy}
                    className="absolute top-3 right-3 p-2 text-text-secondary hover:text-text-primary transition-colors rounded-md"
                    aria-label="Copy to clipboard"
                >
                    {copied ? (
                        <span className="text-sm text-accent">Copied!</span>
                    ) : (
                        <CopyIcon className="w-5 h-5" />
                    )}
                </button>
            )}
        </div>
    );
};
