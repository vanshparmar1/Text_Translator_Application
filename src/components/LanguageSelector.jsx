import React from 'react';
import { ChevronDown } from 'lucide-react';

const LanguageSelector = ({ languages, selectedLanguage, onSelect }) => {
    return (
        <div className="relative">
            <label className="block text-sm font-medium text-slate-400 mb-2">
                Target Language
            </label>
            <div className="relative">
                <select
                    value={selectedLanguage}
                    onChange={(e) => onSelect(e.target.value)}
                    className="block w-full appearance-none bg-slate-800 border border-slate-700 text-white py-3 px-4 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer hover:bg-slate-750"
                >
                    {languages.map((lang) => (
                        <option key={lang.code} value={lang.code}>
                            {lang.name}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                    <ChevronDown size={20} />
                </div>
            </div>
        </div>
    );
};

export default LanguageSelector;
