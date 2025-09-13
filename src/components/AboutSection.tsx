'use client';

import { motion } from 'framer-motion';
import { useTranslations } from '@/contexts/I18nContext';

export default function AboutSection() {
    const t = useTranslations('about');
    return (
        <section className="py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-slate-900" />

            <motion.div
                className="relative z-10 container mx-auto px-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                            {t('title')}
                        </h2>
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            {t('description')}
                        </p>

                        <div className="space-y-6">
                            <motion.div
                                className="flex items-start gap-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                viewport={{ once: true }}
                            >
                                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                                    ✓
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-white mb-2">{t('features.technology.title')}</h4>
                                    <p className="text-gray-300">{t('features.technology.description')}</p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex items-start gap-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                viewport={{ once: true }}
                            >
                                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                                    ✓
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-white mb-2">{t('features.quality.title')}</h4>
                                    <p className="text-gray-300">{t('features.quality.description')}</p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex items-start gap-4"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.6 }}
                                viewport={{ once: true }}
                            >
                                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                                    ✓
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-white mb-2">{t('features.service.title')}</h4>
                                    <p className="text-gray-300">{t('features.service.description')}</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="relative"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="grid grid-cols-2 gap-4">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                                className="glass-effect p-6 rounded-lg text-center cursor-default"
                            >
                                <h3 className="text-3xl font-bold text-green-400 mb-2">10+</h3>
                                <p className="text-gray-300">{useTranslations('hero')('stats.years')}</p>
                            </motion.div>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                                className="glass-effect p-6 rounded-lg text-center cursor-default"
                            >
                                <h3 className="text-3xl font-bold text-green-400 mb-2">500+</h3>
                                <p className="text-gray-300">{useTranslations('hero')('stats.customers')}</p>
                            </motion.div>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                                className="glass-effect p-6 rounded-lg text-center cursor-default"
                            >
                                <h3 className="text-3xl font-bold text-green-400 mb-2">1000+</h3>
                                <p className="text-gray-300">{useTranslations('gallery')('stats.projects')}</p>
                            </motion.div>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                                className="glass-effect p-6 rounded-lg text-center cursor-default"
                            >
                                <h3 className="text-3xl font-bold text-green-400 mb-2">24/7</h3>
                                <p className="text-gray-300">{useTranslations('hero')('stats.support')}</p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}