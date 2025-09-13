'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { feedbacks } from '@/data/mockdata';
import { motion } from 'framer-motion';
import { useTranslations } from '@/contexts/I18nContext';

export default function FeedbackSection() {
    const t = useTranslations('feedback');
    return (
        <section className="py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20" />

            <motion.div
                className="relative z-10 container mx-auto px-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {t('title')}
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        {t('description')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {feedbacks.map((feedback, idx) => (
                        <motion.div
                            key={feedback.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="glass-effect border-purple-400/20 hover:border-purple-400/50 transition-all duration-300 h-full group hover:scale-105 cursor-default">
                                <CardHeader>
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold">
                                            {feedback.name.charAt(0)}
                                        </div>
                                        <div>
                                            <CardTitle className="text-white group-hover:text-purple-400 transition-colors">
                                                {feedback.name}
                                            </CardTitle>
                                            <div className="flex text-yellow-400">
                                                {'★'.repeat(feedback.rating)}{'☆'.repeat(5 - feedback.rating)}
                                            </div>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-300 italic">{'"'}{feedback.message}{'"'}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
