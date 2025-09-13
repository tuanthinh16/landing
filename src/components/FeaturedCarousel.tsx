'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from '@/contexts/I18nContext';
import { Product } from '@/types/Products';


export default function FeaturedCarousel() {
    const t = useTranslations('products');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [visibleCount, setVisibleCount] = useState(3);


    // Fetch products from API
    const fetchProducts = async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch('/api/products');
            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }

            const data: Product[] = await response.json();
            setProducts(data);

        } catch (err) {
            console.error('Error fetching products:', err);
            setError('Không thể tải sản phẩm nổi bật. Vui lòng thử lại sau.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const featured = products.filter(p => p.featured);

    useEffect(() => {
        if (featured.length > 0) {
            const timer = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % featured.length);
            }, 4000);
            return () => clearInterval(timer);
        }
    }, [featured.length]);

    // adjust visible count based on viewport width
    useEffect(() => {
        function update() {
            if (typeof window === 'undefined') return;
            const w = window.innerWidth;
            if (w < 640) setVisibleCount(1); // small
            else if (w < 1024) setVisibleCount(2); // md
            else setVisibleCount(3); // lg+
        }
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, []);

    const getVisibleProducts = () => {
        if (featured.length === 0) return [];
        const visible = [];
        for (let i = 0; i < visibleCount; i++) {
            const index = (currentIndex + i) % featured.length;
            visible.push(featured[index]);
        }
        return visible;
    };

    if (loading && products.length === 0) {
        return (
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800" />
                <div className="relative z-10 container mx-auto px-4">
                    <div className="text-center mb-16">
                        <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-300">Đang tải sản phẩm nổi bật...</p>
                    </div>
                </div>
            </section>
        );
    }

    if (error && products.length === 0) {
        return (
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800" />
                <div className="relative z-10 container mx-auto px-4">


                    <div className="relative min-h-[520px] md:h-96 flex items-center justify-center">
                        <motion.div
                            className="flex w-full gap-8 items-stretch justify-center max-w-6xl px-2"
                        >
                            {Array.from({ length: visibleCount }).map((_, idx) => (
                                <div key={idx} className="w-full md:w-1/2 lg:w-1/3">
                                    <Card className="glass-effect border-cyan-400/10 h-full">
                                        <CardHeader className="p-0">
                                            <div className="relative h-48 overflow-hidden rounded-t-lg bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 animate-pulse" />
                                        </CardHeader>
                                        <CardContent className="p-6">
                                            <div className="h-6 bg-gray-700 rounded mb-3 animate-pulse w-3/4" />
                                            <div className="h-4 bg-gray-700 rounded mb-2 animate-pulse w-full" />
                                            <div className="h-4 bg-gray-700 rounded mb-2 animate-pulse w-5/6" />
                                            <div className="mt-4 h-8 bg-gray-700 rounded animate-pulse w-1/3" />
                                        </CardContent>
                                    </Card>
                                </div>
                            ))}
                        </motion.div>
                    </div>


                </div>
            </section>
        );
    }

    if (featured.length === 0) {
        return (
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800" />
                <div className="relative z-10 container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                            {t('featured')}
                        </h2>
                        <p className="text-xl text-gray-300">Chưa có sản phẩm nổi bật nào.</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800" />

            <motion.div
                className="relative z-10 container mx-auto px-4"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                        {t('featured')}
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        {t('featuredDescription')}
                    </p>
                </div>

                <div className="relative min-h-[520px] md:h-96 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            className="flex w-full gap-8 items-stretch justify-center max-w-6xl px-2"
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5 }}
                        >
                            {getVisibleProducts().map((product, idx) => (
                                <motion.div
                                    key={`${product.id}-${currentIndex}`}
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                                    className="w-full md:w-1/2 lg:w-1/3"
                                >
                                    <Card className="glass-effect border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 group hover:scale-105 h-full">
                                        <CardHeader className="p-0">
                                            <div className="relative h-48 overflow-hidden rounded-t-lg">
                                                <Image
                                                    src={product.image}
                                                    alt={product.name}
                                                    fill
                                                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-6">
                                            <CardTitle className="text-white mb-2 group-hover:text-cyan-400 transition-colors">
                                                {product.name}
                                            </CardTitle>
                                            <p className="text-gray-300 mb-4 line-clamp-2">{product.description}</p>
                                            <p className="text-2xl font-bold text-cyan-400">
                                                {product.price.toLocaleString()} VND
                                            </p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="flex justify-center mt-8 space-x-2">
                    {featured.map((_, idx) => (
                        <button
                            key={idx}
                            className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer hover:scale-125 ${idx === currentIndex ? 'bg-cyan-400 w-8' : 'bg-gray-600 hover:bg-gray-400'
                                }`}
                            onClick={() => setCurrentIndex(idx)}
                        />
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
