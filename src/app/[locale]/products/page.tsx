'use client';

import { useState, useMemo, useEffect } from 'react';
import { useTranslations } from '@/contexts/I18nContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import SearchBox from '@/components/SearchBox';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { Product } from '@/types/Products';



export default function ProductsPage() {
    const nav = useRouter();
    const t = useTranslations('products');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const params = useParams();
    const locale = params.locale || 'vi';
    const categories = ['all', 'scanner', 'printer', 'multifunction'];

    // Fetch products from API
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch('/api/products');

                if (!response.ok) {
                    throw new Error('Failed to fetch products');
                }

                const data = await response.json();
                console.log(data)
                setProducts(data);
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Không thể tải danh sách sản phẩm. Vui lòng thử lại sau.');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory, products]);

    const onSelectProduct = (productId: string) => {
        nav.push(`/${locale}/products/${productId}`);
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 pt-24 pb-12">
            <div className="container mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {t('title')}
                    </h1>
                    <p className="text-xl text-blue-200 max-w-3xl mx-auto">
                        {t('subtitle')}
                    </p>
                </motion.div>

                {/* Search and Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mb-8"
                >
                    <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                        <SearchBox
                            value={searchQuery}
                            onChange={setSearchQuery}
                            placeholder={t('searchPlaceholder')}
                        />

                        <div className="flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <Button
                                    key={category}
                                    variant={selectedCategory === category ? "default" : "outline"}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`${selectedCategory === category
                                        ? 'bg-blue-600 hover:bg-blue-700'
                                        : 'border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white'
                                        } transition-all duration-300`}
                                >
                                    {t(`categories.${category}`)}
                                </Button>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Products Grid */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {loading ? (
                        // Loading skeleton
                        Array.from({ length: 6 }).map((_, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="group"
                            >
                                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 overflow-hidden h-full">
                                    <div className="relative overflow-hidden">
                                        <div className="w-full h-48 bg-gray-700 animate-pulse"></div>
                                        <div className="absolute top-4 right-4">
                                            <div className="w-16 h-6 bg-gray-600 rounded animate-pulse"></div>
                                        </div>
                                    </div>
                                    <CardContent className="p-6">
                                        <div className="h-6 bg-gray-700 rounded animate-pulse mb-2"></div>
                                        <div className="h-4 bg-gray-700 rounded animate-pulse mb-4"></div>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="h-6 w-20 bg-gray-700 rounded animate-pulse"></div>
                                            <div className="h-4 w-12 bg-gray-700 rounded animate-pulse"></div>
                                        </div>
                                        <div className="space-y-2 mb-4">
                                            <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
                                            <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
                                            <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
                                        </div>
                                        <div className="h-10 bg-gray-700 rounded animate-pulse"></div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))
                    ) : error ? (
                        // Error state
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            className="col-span-full text-center py-12"
                        >
                            <div className="text-6xl mb-4">⚠️</div>
                            <h3 className="text-2xl font-bold text-white mb-2">
                                Có lỗi xảy ra
                            </h3>
                            <p className="text-gray-400 mb-4">
                                {error}
                            </p>
                            <Button
                                onClick={() => window.location.reload()}
                                className="bg-blue-600 hover:bg-blue-700"
                            >
                                Thử lại
                            </Button>
                        </motion.div>
                    ) : (
                        // Products list
                        filteredProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="group"
                            >
                                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 hover:border-blue-500 transition-all duration-300 overflow-hidden h-full cursor-pointer" >
                                    <div className="relative overflow-hidden">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            width={400}
                                            height={250}
                                            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                        <div className="absolute top-4 right-4">
                                            <Badge className="bg-blue-600 hover:bg-blue-700">
                                                {t(`categories.${product.category}`)}
                                            </Badge>
                                        </div>
                                    </div>

                                    <CardContent className="p-6">
                                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                                            {product.name}
                                        </h3>

                                        <p className="text-gray-300 mb-4 line-clamp-2">
                                            {product.description}
                                        </p>

                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-2xl font-bold text-blue-400">
                                                ${product.price.toLocaleString()}
                                            </span>
                                            <div className="flex items-center">
                                                <span className="text-yellow-400 mr-1">★</span>
                                                <span className="text-gray-300">{product.rating}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-2 mb-4">
                                            {product.features.slice(0, 3).map((feature, idx) => (
                                                <div key={idx} className="flex items-center text-sm text-gray-300">
                                                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                                                    {feature}
                                                </div>
                                            ))}
                                        </div>

                                        <Button
                                            onClick={() => onSelectProduct(product.id)}
                                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                                            {t('viewDetails')}
                                        </Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))
                    )}
                </motion.div>

                {/* No Results */}
                {!loading && !error && filteredProducts.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="text-center py-12"
                    >
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                            {t('noResults.title')}
                        </h3>
                        <p className="text-gray-400">
                            {t('noResults.description')}
                        </p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
