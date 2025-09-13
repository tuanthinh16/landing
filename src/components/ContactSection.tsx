'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useTranslations } from '@/contexts/I18nContext';

export default function ContactSection() {
    const t = useTranslations('contact');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [isSubscribing, setIsSubscribing] = useState(false);
    const [subscribeMessage, setSubscribeMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            setSubmitMessage('Vui lòng điền đầy đủ thông tin bắt buộc.');
            return;
        }

        setIsSubmitting(true);
        setSubmitMessage('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setSubmitMessage('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.');
                setFormData({ name: '', email: '', phone: '', message: '' });
            } else {
                setSubmitMessage(data.error || 'Có lỗi xảy ra. Vui lòng thử lại.');
            }
        } catch (error) {
            setSubmitMessage('Có lỗi xảy ra. Vui lòng thử lại.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newsletterEmail) return;

        setIsSubscribing(true);
        setSubscribeMessage('');

        try {
            const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: newsletterEmail }),
            });

            const data = await response.json();

            if (response.ok) {
                setSubscribeMessage('Cảm ơn bạn đã đăng ký! Chúng tôi sẽ gửi email chào mừng đến bạn.');
                setNewsletterEmail('');
            } else {
                setSubscribeMessage(data.error || 'Có lỗi xảy ra. Vui lòng thử lại.');
            }
        } catch (error) {
            setSubscribeMessage('Có lỗi xảy ra. Vui lòng thử lại.');
        } finally {
            setIsSubscribing(false);
        }
    };

    return (
        <section className="py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-cyan-900/30" />

            <motion.div
                className="relative z-10 container mx-auto px-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                            {t('title')}
                        </h2>
                        <p className="text-xl text-gray-300">
                            {t('description')}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="text-2xl font-bold text-white mb-6">{useTranslations('footer')('contact')}</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 hover:scale-105 transition-transform cursor-default">
                                    <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">
                                        📍
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">{t('address')}</p>
                                        <p className="text-gray-300">123 Đường ABC, Quận 1, TP.HCM</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 hover:scale-105 transition-transform cursor-pointer">
                                    <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">
                                        📞
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">{t('phone')}</p>
                                        <p className="text-gray-300">0901 234 567</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 hover:scale-105 transition-transform cursor-pointer">
                                    <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">
                                        ✉️
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">{t('email')}</p>
                                        <p className="text-gray-300">contact@scansolution.vn</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">
                                        ⏰
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Giờ làm việc</p>
                                        <p className="text-gray-300">T2-T6: 8:00 - 17:30, T7: 8:00 - 12:00</p>
                                    </div>
                                </div>
                            </div>

                            {/* Newsletter Subscription */}
                            <div className="mt-8 p-6 bg-slate-800/30 rounded-lg border border-cyan-400/20">
                                <h4 className="text-lg font-semibold text-white mb-3">📧 Đăng ký nhận tin</h4>
                                <p className="text-gray-300 text-sm mb-4">
                                    Nhận thông tin về sản phẩm mới và khuyến mãi đặc biệt
                                </p>
                                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                                    <Input
                                        type="email"
                                        value={newsletterEmail}
                                        onChange={(e) => setNewsletterEmail(e.target.value)}
                                        placeholder="Nhập email của bạn"
                                        className="bg-slate-800/50 border-cyan-400/30 text-white placeholder:text-gray-400 focus:border-cyan-400 hover:border-cyan-300 transition-colors"
                                        required
                                    />
                                    <Button
                                        type="submit"
                                        disabled={isSubscribing}
                                        className="w-full bg-cyan-600 hover:bg-cyan-700 text-white transition-colors"
                                    >
                                        {isSubscribing ? 'Đang đăng ký...' : 'Đăng ký ngay'}
                                    </Button>
                                </form>
                                {subscribeMessage && (
                                    <p className={`mt-3 text-sm ${subscribeMessage.includes('Cảm ơn') ? 'text-green-400' : 'text-red-400'}`}>
                                        {subscribeMessage}
                                    </p>
                                )}
                            </div>
                        </motion.div>

                        <motion.form
                            onSubmit={handleSubmit}
                            className="glass-effect p-8 rounded-lg space-y-6"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <div>
                                <Label htmlFor="name" className="text-white">{t('form.name')} *</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder={t('form.name')}
                                    className="bg-slate-800/50 border-cyan-400/30 text-white placeholder:text-gray-400 focus:border-cyan-400 hover:border-cyan-300 transition-colors cursor-text"
                                    required
                                />
                            </div>
                            <div>
                                <Label htmlFor="email" className="text-white">{t('form.email')} *</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder={t('form.email')}
                                    className="bg-slate-800/50 border-cyan-400/30 text-white placeholder:text-gray-400 focus:border-cyan-400 hover:border-cyan-300 transition-colors cursor-text"
                                    required
                                />
                            </div>
                            <div>
                                <Label htmlFor="phone" className="text-white">{t('phone')}</Label>
                                <Input
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder={t('phone')}
                                    className="bg-slate-800/50 border-cyan-400/30 text-white placeholder:text-gray-400 focus:border-cyan-400 hover:border-cyan-300 transition-colors cursor-text"
                                />
                            </div>
                            <div>
                                <Label htmlFor="message" className="text-white">{t('form.message')} *</Label>
                                <Textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder={t('form.message')}
                                    rows={4}
                                    className="bg-slate-800/50 border-cyan-400/30 text-white placeholder:text-gray-400 focus:border-cyan-400 hover:border-cyan-300 transition-colors cursor-text resize-none"
                                    required
                                />
                            </div>
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full gradient-primary hover:scale-105 transition-all duration-300 neon-glow py-3 text-lg font-medium cursor-pointer hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Đang gửi...' : t('form.send')}
                            </Button>
                            {submitMessage && (
                                <p className={`mt-3 text-sm ${submitMessage.includes('Cảm ơn') ? 'text-green-400' : 'text-red-400'}`}>
                                    {submitMessage}
                                </p>
                            )}
                        </motion.form>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
