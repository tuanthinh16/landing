'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchBoxProps {
    onSearch?: (query: string) => void;
    onChange?: (value: string) => void;
    value?: string;
    placeholder?: string;
}

export default function SearchBox({ onSearch, onChange, value = '', placeholder = "Search products..." }: SearchBoxProps) {
    const [internalQuery, setInternalQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const currentValue = value !== undefined ? value : internalQuery;

    const handleSearch = (newValue: string) => {
        if (onChange) {
            onChange(newValue);
        } else {
            setInternalQuery(newValue);
        }
        if (onSearch) {
            onSearch(newValue);
        }
    };

    const clearSearch = () => {
        if (onChange) {
            onChange('');
        } else {
            setInternalQuery('');
        }
        if (onSearch) {
            onSearch('');
        }
    };

    return (
        <motion.div
            className="relative max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className={`
        relative flex items-center transition-all duration-300
        ${isFocused ? 'scale-105' : 'scale-100'}
      `}>
                <div className="relative w-full">
                    <Search
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 z-10"
                    />
                    <Input
                        type="text"
                        value={currentValue}
                        onChange={(e) => handleSearch(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder={placeholder}
                        className={`
              pl-12 pr-12 py-3 text-lg
              bg-slate-800/50 border-cyan-400/30 text-white placeholder:text-gray-400
              focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20
              transition-all duration-300
              ${isFocused ? 'neon-glow' : ''}
            `}
                    />

                    <AnimatePresence>
                        {currentValue && (
                            <motion.button
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                onClick={clearSearch}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-200 z-10"
                            >
                                <X className="w-5 h-5" />
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Search suggestions or results indicator */}
            <AnimatePresence>
                {currentValue && isFocused && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 right-0 mt-2 glass-effect rounded-lg p-3 z-20"
                    >
                        <p className="text-sm text-gray-300">
                            Tìm kiếm cho: <span className="text-cyan-400 font-medium">{'"'}{currentValue}{'"'}</span>
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating search particles effect */}
            <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-1/2 left-1/2 w-2 h-2 bg-blue-400 rounded-full opacity-20"
                    animate={isFocused ? {
                        x: [-10, 10, -10],
                        y: [-5, 5, -5],
                        scale: [1, 1.2, 1]
                    } : {}}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute top-1/4 right-1/4 w-1 h-1 bg-cyan-400 rounded-full opacity-30"
                    animate={isFocused ? {
                        x: [5, -5, 5],
                        y: [3, -3, 3],
                        scale: [1, 0.8, 1]
                    } : {}}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                    }}
                />
            </div>
        </motion.div>
    );
}
