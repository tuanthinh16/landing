'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useTranslations } from '@/contexts/I18nContext';
import { galleryImages } from '@/data/gallery';


export default function Gallery() {
    const t = useTranslations('gallery');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    useEffect(() => {
        if (!isAutoPlaying) return;

        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
        }, 30000);

        return () => clearInterval(timer);
    }, [isAutoPlaying]);

    const handleImageClick = (index: number) => {
        setCurrentIndex(index);
        setIsAutoPlaying(false);
        // Resume auto-play after 10 seconds
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    const getVisibleImages = () => {
        const visible = [];
        for (let i = 0; i < 6; i++) {
            const index = (currentIndex + i) % galleryImages.length;
            visible.push({ ...galleryImages[index], displayIndex: i });
        }
        return visible;
    };

    return (
        <section className="py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-purple-900/20 to-pink-900/30" />

            <motion.div
                className="relative z-10 container mx-auto px-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <div className="text-center mb-16">
                    <motion.h2
                        className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        {t('title')}
                    </motion.h2>
                    <motion.p
                        className="text-xl text-gray-300 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        {t('description')}
                    </motion.p>
                </div>

                {/* Main Gallery Grid */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            className="grid grid-cols-2 md:grid-cols-3 gap-4 h-[600px]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            {getVisibleImages().map((image, idx) => {
                                const isMain = idx === 0;
                                const isSecondary = idx === 1 || idx === 2;

                                return (
                                    <motion.div
                                        key={`${image.id}-${currentIndex}`}
                                        className={`
                      relative overflow-hidden rounded-lg cursor-pointer group
                      ${isMain ? 'col-span-2 row-span-2' : ''}
                      ${isSecondary ? 'row-span-1' : ''}
                    `}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.4, delay: idx * 0.1 }}
                                        onClick={() => handleImageClick((currentIndex + idx) % galleryImages.length)}
                                        whileHover={{ scale: 1.02 }}
                                    >
                                        <div className="relative w-full h-full min-h-[140px]">
                                            <Image
                                                src={image.src}
                                                alt={image.alt}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                            {/* Overlay Content */}
                                            <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                                <h3 className="text-white font-bold text-sm md:text-base mb-1">
                                                    {image.title}
                                                </h3>
                                                <p className="text-gray-200 text-xs md:text-sm">
                                                    {image.description}
                                                </p>
                                            </div>

                                            {/* Glass Effect Border */}
                                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-400/50 rounded-lg transition-all duration-300" />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Controls */}
                <div className="flex justify-center items-center mt-8 space-x-4">
                    <button
                        onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                        className="hidden px-4 py-2 bg-purple-600 hover:bg-purple-700 hover:scale-105 text-white rounded-lg transition-all duration-300 cursor-pointer"
                    >
                        {isAutoPlaying ? t('pause') : t('auto')}
                    </button>

                    <div className="flex space-x-2">
                        {galleryImages.map((_, idx) => (
                            <button
                                key={idx}
                                className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer hover:scale-150 ${idx === currentIndex
                                    ? 'bg-purple-400 w-6'
                                    : 'bg-gray-600 hover:bg-gray-400'
                                    }`}
                                onClick={() => handleImageClick(idx)}
                            />
                        ))}
                    </div>
                </div>

                {/* Stats Section */}
                <motion.div
                    className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                >
                    <div className="text-center glass-effect p-6 rounded-lg hover:scale-105 transition-transform duration-300 cursor-default">
                        <h4 className="text-2xl font-bold text-purple-400 mb-1">1000+</h4>
                        <p className="text-gray-300 text-sm">{t('stats.projects')}</p>
                    </div>
                    <div className="text-center glass-effect p-6 rounded-lg hover:scale-105 transition-transform duration-300 cursor-default">
                        <h4 className="text-2xl font-bold text-purple-400 mb-1">50+</h4>
                        <p className="text-gray-300 text-sm">{t('stats.equipment')}</p>
                    </div>
                    <div className="text-center glass-effect p-6 rounded-lg hover:scale-105 transition-transform duration-300 cursor-default">
                        <h4 className="text-2xl font-bold text-purple-400 mb-1">24/7</h4>
                        <p className="text-gray-300 text-sm">{t('stats.support')}</p>
                    </div>
                    <div className="text-center glass-effect p-6 rounded-lg hover:scale-105 transition-transform duration-300 cursor-default">
                        <h4 className="text-2xl font-bold text-purple-400 mb-1">100%</h4>
                        <p className="text-gray-300 text-sm">{t('stats.satisfaction')}</p>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
