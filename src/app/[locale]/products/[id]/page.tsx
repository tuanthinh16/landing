'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Star, Heart, Share2, Phone, Mail, MessageCircle, User, Calendar, ThumbsUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '@/types/Products';

interface Props {
    params: { id: string };
}

interface Comment {
    id: string;
    user: string;
    avatar: string;
    rating: number;
    comment: string;
    date: string;
    likes: number;
}

interface ConsultationForm {
    name: string;
    email: string;
    phone: string;
    message: string;
}

// Mock comments data
const mockComments: Comment[] = [
    {
        id: '1',
        user: 'Nguyễn Văn An',
        avatar: '/api/placeholder/40/40',
        rating: 5,
        comment: 'Sản phẩm rất tốt, chất lượng in ấn rõ nét. Tôi đã sử dụng được 6 tháng rồi, hoạt động ổn định.',
        date: '2024-01-15',
        likes: 12
    },
    {
        id: '2',
        user: 'Trần Thị Bình',
        avatar: '/api/placeholder/40/40',
        rating: 4,
        comment: 'Máy scan nhanh, dễ sử dụng. Phần mềm đi kèm khá đầy đủ tính năng.',
        date: '2024-01-10',
        likes: 8
    },
    {
        id: '3',
        user: 'Lê Hoàng Cường',
        avatar: '/api/placeholder/40/40',
        rating: 5,
        comment: 'Giá cả hợp lý, chất lượng vượt mong đợi. Đội ngũ hỗ trợ nhiệt tình.',
        date: '2024-01-05',
        likes: 15
    }
];

async function getProduct(id: string): Promise<Product | null> {
    try {
        const res = await fetch(`/api/products/${id}`, { cache: 'no-store' });
        if (!res.ok) return null;
        return res.json();
    } catch {
        return null;
    }
}

async function getRelatedProducts(): Promise<Product[]> {
    try {
        const res = await fetch('/api/products?limit=4', { cache: 'no-store' });
        if (!res.ok) return [];
        return res.json();
    } catch {
        return [];
    }
}

export default function ProductDetailPage({ params }: Props) {
    const [product, setProduct] = useState<Product | null>(null);
    const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [isConsultationOpen, setIsConsultationOpen] = useState(false);
    const [consultationForm, setConsultationForm] = useState<ConsultationForm>({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    useEffect(() => {
        async function loadData() {
            const resolvedParams = await params;
            const [productData, relatedData] = await Promise.all([
                getProduct(resolvedParams.id),
                getRelatedProducts()
            ]);

            if (!productData) {
                notFound();
                return;
            }

            setProduct(productData);
            setRelatedProducts(relatedData.filter(p => p.id !== resolvedParams.id));
            setLoading(false);
        }

        loadData();
    }, [params]);

    const handleConsultationSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/consultation', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...consultationForm,
                    productId: product?.id,
                    productName: product?.name
                }),
            });

            if (response.ok) {
                setSubmitSuccess(true);
                setConsultationForm({ name: '', email: '', phone: '', message: '' });
                setTimeout(() => {
                    setIsConsultationOpen(false);
                    setSubmitSuccess(false);
                }, 3000);
            }
        } catch (error) {
            console.error('Failed to submit consultation:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!product) {
        notFound();
    }

    // Generate multiple images for gallery (mock)
    const productImages = [
        product.image,
        product.image,
        product.image,
        product.image
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 py-8">
                {/* Main Product Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="aspect-square bg-white dark:bg-gray-800 rounded-lg overflow-hidden"
                        >
                            <Image
                                src={productImages[selectedImageIndex]}
                                alt={product.name}
                                width={600}
                                height={600}
                                className="w-full h-full object-cover"
                            />
                        </motion.div>

                        {/* Thumbnail Gallery */}
                        <div className="grid grid-cols-4 gap-2">
                            {productImages.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImageIndex(index)}
                                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${selectedImageIndex === index
                                        ? 'border-blue-500'
                                        : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                                        }`}
                                >
                                    <Image
                                        src={image}
                                        alt={`${product.name} ${index + 1}`}
                                        width={150}
                                        height={150}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Information */}
                    <div className="space-y-6">
                        <div>
                            <Badge className="mb-2" variant="outline">{product.category}</Badge>
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                                {product.name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-5 h-5 ${i < product.rating
                                                ? 'text-yellow-400 fill-current'
                                                : 'text-gray-300'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                    ({product.rating}/5 - {mockComments.length} đánh giá)
                                </span>
                            </div>

                            <p className="text-3xl font-bold text-blue-600 mb-6">
                                {product.price.toLocaleString()} VND
                            </p>

                            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        {/* Features */}
                        {product.features && product.features.length > 0 && (
                            <div>
                                <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">Tính năng nổi bật:</h3>
                                <ul className="space-y-2">
                                    {product.features.map((feature, index) => (
                                        <li key={index} className="flex items-start gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                                            <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="flex-1">
                                <Phone className="w-4 h-4 mr-2" />
                                Mua ngay
                            </Button>

                            <Dialog open={isConsultationOpen} onOpenChange={setIsConsultationOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="lg" className="flex-1">
                                        <MessageCircle className="w-4 h-4 mr-2" />
                                        Tư vấn cho tôi
                                    </Button>
                                </DialogTrigger>
                            </Dialog>

                            <div className="flex gap-2">
                                <Button variant="outline" size="lg">
                                    <Heart className="w-4 h-4" />
                                </Button>
                                <Button variant="outline" size="lg">
                                    <Share2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Sản phẩm liên quan</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((relatedProduct) => (
                            <Card key={relatedProduct.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                                <CardContent className="p-4">
                                    <Image
                                        src={relatedProduct.image}
                                        alt={relatedProduct.name}
                                        width={300}
                                        height={200}
                                        className="w-full h-48 object-cover rounded-lg mb-4"
                                    />
                                    <h3 className="font-semibold mb-2 line-clamp-2">{relatedProduct.name}</h3>
                                    <p className="text-blue-600 font-bold">
                                        {relatedProduct.price.toLocaleString()} VND
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Comments Section */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                        Đánh giá từ khách hàng ({mockComments.length})
                    </h2>
                    <div className="space-y-6">
                        {mockComments.map((comment) => (
                            <Card key={comment.id}>
                                <CardContent className="p-6">
                                    <div className="flex items-start gap-4">
                                        <Image
                                            src={comment.avatar}
                                            alt={comment.user}
                                            width={40}
                                            height={40}
                                            className="w-10 h-10 rounded-full"
                                        />
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <h4 className="font-semibold">{comment.user}</h4>
                                                <div className="flex items-center">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star
                                                            key={i}
                                                            className={`w-4 h-4 ${i < comment.rating
                                                                ? 'text-yellow-400 fill-current'
                                                                : 'text-gray-300'
                                                                }`}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-gray-700 dark:text-gray-300 mb-3">{comment.comment}</p>
                                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4" />
                                                    {new Date(comment.date).toLocaleDateString('vi-VN')}
                                                </span>
                                                <button className="flex items-center gap-1 hover:text-blue-600">
                                                    <ThumbsUp className="w-4 h-4" />
                                                    {comment.likes}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>
            </div>

            {/* Consultation Dialog */}
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Tư vấn sản phẩm</DialogTitle>
                </DialogHeader>

                {submitSuccess ? (
                    <div className="text-center py-6">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Gửi yêu cầu thành công!</h3>
                        <p className="text-gray-600">Chúng tôi sẽ liên hệ với bạn trong vòng 2 giờ tới.</p>
                    </div>
                ) : (
                    <form onSubmit={handleConsultationSubmit} className="space-y-4">
                        <div>
                            <Label htmlFor="name">Họ và tên *</Label>
                            <Input
                                id="name"
                                required
                                value={consultationForm.name}
                                onChange={(e) => setConsultationForm(prev => ({ ...prev, name: e.target.value }))}
                                placeholder="Nhập họ và tên của bạn"
                            />
                        </div>

                        <div>
                            <Label htmlFor="email">Email *</Label>
                            <Input
                                id="email"
                                type="email"
                                required
                                value={consultationForm.email}
                                onChange={(e) => setConsultationForm(prev => ({ ...prev, email: e.target.value }))}
                                placeholder="example@email.com"
                            />
                        </div>

                        <div>
                            <Label htmlFor="phone">Số điện thoại *</Label>
                            <Input
                                id="phone"
                                required
                                value={consultationForm.phone}
                                onChange={(e) => setConsultationForm(prev => ({ ...prev, phone: e.target.value }))}
                                placeholder="Nhập số điện thoại"
                            />
                        </div>

                        <div>
                            <Label htmlFor="message">Tin nhắn</Label>
                            <Textarea
                                id="message"
                                value={consultationForm.message}
                                onChange={(e) => setConsultationForm(prev => ({ ...prev, message: e.target.value }))}
                                placeholder="Câu hỏi hoặc yêu cầu tư vấn..."
                                rows={3}
                            />
                        </div>

                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu tư vấn'}
                        </Button>
                    </form>
                )}
            </DialogContent>

            {/* Fixed Mobile Consultation Button */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-gray-900 border-t lg:hidden z-50">
                <Dialog open={isConsultationOpen} onOpenChange={setIsConsultationOpen}>
                    <DialogTrigger asChild>
                        <Button size="lg" className="w-full">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Tư vấn miễn phí
                        </Button>
                    </DialogTrigger>
                </Dialog>
            </div>
        </div>
    );
}
