"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import { Product } from '@/types/Products';


export default function FeaturedProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch('/api/products');
                if (!res.ok) throw new Error('Failed to fetch products');
                const data: Product[] = await res.json();
                setProducts(data || []);
            } catch (err: unknown) {
                console.error('Error fetching products', err);
                setError('Không thể tải sản phẩm. Vui lòng thử lại sau.');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const featured = products.filter(p => p.featured);

    if (loading) {
        return (
            <section className="py-16">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-8">Sản phẩm nổi bật</h2>
                    <div className="text-center text-gray-400">Đang tải...</div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="py-16">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-8">Sản phẩm nổi bật</h2>
                    <div className="text-center text-red-400">{error}</div>
                </div>
            </section>
        );
    }

    if (!featured || featured.length === 0) {
        return (
            <section className="py-16">
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-8">Sản phẩm nổi bật</h2>
                    <p className="text-center text-gray-500">Chưa có sản phẩm nổi bật nào.</p>
                </div>
            </section>
        );
    }

    return (
        <section className="py-16">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">Sản phẩm nổi bật</h2>
                <Carousel className="w-full max-w-5xl mx-auto">
                    <CarouselContent>
                        {featured.map((product) => (
                            <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                                <Card>
                                    <CardHeader>
                                        <Image src={product.image} alt={product.name} width={300} height={200} className="w-full h-48 object-cover" />
                                    </CardHeader>
                                    <CardContent>
                                        <CardTitle>{product.name}</CardTitle>
                                        <p>{product.description}</p>
                                        <p className="font-bold">{product.price.toLocaleString()} VND</p>
                                    </CardContent>
                                </Card>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
            </div>
        </section>
    );
}
