'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import ThreeBackground from './ThreeBackground';
import Link from 'next/link';
import { useTranslations } from '@/contexts/I18nContext';
import { useParams } from 'next/navigation';

export default function Hero() {
    const t = useTranslations('hero');
    const params = useParams();
    const locale = params.locale || 'vi';

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pb-10">
            <ThreeBackground />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-blue-900/60 to-purple-900/80" />

            <motion.div
                className="relative z-10 container mx-auto text-center px-4"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
            >
                <motion.h1
                    className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        {t('title')}
                    </span>
                </motion.h1>

                <motion.p
                    className="text-xl md:text-3xl mb-8 text-gray-200 max-w-4xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    {t('subtitle')}
                    <br />
                    <span className="text-cyan-400 font-semibold">{t('description')}</span>
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.1 }}
                >
                    <Link href={`/${locale}/products`}>
                        <Button size="lg" className="gradient-primary hover:scale-105 transition-all duration-300 neon-glow px-8 py-4 text-lg">
                            {t('exploreProducts')}
                        </Button>
                    </Link>
                    <Link href={`/${locale}/contacts`}>
                        <Button variant="outline" size="lg" className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300 px-8 py-4 text-lg">
                            {t('learnMore')}
                        </Button>
                    </Link>
                </motion.div>

                <motion.div
                    className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                >
                    <div className="glass-effect p-6 rounded-lg text-center">
                        <h3 className="text-2xl font-bold text-cyan-400 mb-2">10+</h3>
                        <p className="text-gray-300">{t('stats.years')}</p>
                    </div>
                    <div className="glass-effect p-6 rounded-lg text-center">
                        <h3 className="text-2xl font-bold text-cyan-400 mb-2">500+</h3>
                        <p className="text-gray-300">{t('stats.customers')}</p>
                    </div>
                    <div className="glass-effect p-6 rounded-lg text-center">
                        <h3 className="text-2xl font-bold text-cyan-400 mb-2">24/7</h3>
                        <p className="text-gray-300">{t('stats.support')}</p>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}