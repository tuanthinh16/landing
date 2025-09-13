"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Product } from '@/types/Products';


export default function FlashSale() {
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

    const saleProduct = products && products.length > 0 ? products[0] : null;

    if (loading) {
        return (
            <section className="bg-red-100 py-16">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-8">Flash Sale</h2>
                    <div className="text-gray-600">Đang tải sản phẩm...</div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="bg-red-100 py-16">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-8">Flash Sale</h2>
                    <div className="text-red-600 mb-4">{error}</div>
                    <Button onClick={() => { setLoading(true); setError(null); fetch('/api/products').then(r => r.json()).then(d => setProducts(d)).catch(e => setError('Lỗi')).finally(() => setLoading(false)); }}>Thử lại</Button>
                </div>
            </section>
        );
    }

    if (!saleProduct) {
        return (
            <section className="bg-red-100 py-16">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-8">Flash Sale</h2>
                    <p className="text-gray-600">Chưa có sản phẩm giảm giá.</p>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-red-100 py-16">
            <div className="container mx-auto text-center">
                <h2 className="text-3xl font-bold mb-8">Flash Sale</h2>
                <Card className="max-w-md mx-auto">
                    <CardHeader>
                        <Image src={saleProduct.image} alt={saleProduct.name} width={300} height={200} className="w-full h-48 object-cover" />
                    </CardHeader>
                    <CardContent>
                        <CardTitle>{saleProduct.name}</CardTitle>
                        <p>{saleProduct.description}</p>
                        <p className="font-bold text-red-600">{saleProduct.price.toLocaleString()} VND</p>
                        <Button className="mt-4">Mua ngay</Button>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}
