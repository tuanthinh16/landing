'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Globe, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useRouter, usePathname, useParams } from 'next/navigation';

export default function LanguageSwitcher() {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();
    const currentLocale = (params.locale as string) || 'vi';

    const languages = [
        { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
        { code: 'en', name: 'English', flag: '🇺🇸' }
    ];

    const currentLanguage = languages.find(lang => lang.code === currentLocale) || languages[0];

    const handleLanguageChange = (locale: string) => {
        // Remove current locale from pathname if it exists
        const pathWithoutLocale = pathname.replace(/^\/(en|vi)/, '') || '/';
        const newPath = `/${locale}${pathWithoutLocale}`;

        router.push(newPath);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <Button
                variant="ghost"
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors"
            >
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">{currentLanguage.flag} {currentLanguage.name}</span>
                <span className="sm:hidden">{currentLanguage.flag}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </Button>

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full right-0 mt-2 glass-effect rounded-lg overflow-hidden min-w-[150px] z-50"
                >
                    {languages.map((language) => (
                        <button
                            key={language.code}
                            onClick={() => handleLanguageChange(language.code)}
                            className={`
                w-full px-4 py-3 text-left hover:bg-blue-500/20 transition-colors flex items-center gap-3
                ${currentLocale === language.code ? 'bg-blue-500/30 text-cyan-400' : 'text-white'}
              `}
                        >
                            <span className="text-lg">{language.flag}</span>
                            <span>{language.name}</span>
                        </button>
                    ))}
                </motion.div>
            )}

            {/* Overlay to close dropdown */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </div>
    );
}
