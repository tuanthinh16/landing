'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useTranslations } from '@/contexts/I18nContext';
import { useParams } from 'next/navigation';

export default function Footer() {
    const t = useTranslations('footer');
    const tNav = useTranslations('nav');
    const params = useParams();
    const locale = params.locale || 'vi';
    return (
        <footer className="relative bg-slate-900 border-t border-cyan-400/20">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-800 to-transparent" />

            <div className="relative z-10 container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Company Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-bold text-white mb-4 font-logo">Scan Solution</h3>
                        <p className="text-gray-300 mb-4">
                            {t('description')}
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-cyan-400 hover:text-cyan-300 hover:scale-110 transition-all duration-300 cursor-pointer">
                                Facebook
                            </a>
                            <a href="#" className="text-cyan-400 hover:text-cyan-300 hover:scale-110 transition-all duration-300 cursor-pointer">
                                Zalo
                            </a>
                            <a href="#" className="text-cyan-400 hover:text-cyan-300 hover:scale-110 transition-all duration-300 cursor-pointer">
                                YouTube
                            </a>
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-xl font-semibold text-white mb-4">{t('quickLinks')}</h4>
                        <ul className="space-y-2">
                            <li><Link href={`/${locale}`} className="text-gray-300 hover:text-cyan-400 hover:translate-x-2 transition-all duration-300 cursor-pointer">{tNav('home')}</Link></li>
                            <li><Link href={`/${locale}/about`} className="text-gray-300 hover:text-cyan-400 hover:translate-x-2 transition-all duration-300 cursor-pointer">{tNav('about')}</Link></li>
                            <li><Link href={`/${locale}/products`} className="text-gray-300 hover:text-cyan-400 hover:translate-x-2 transition-all duration-300 cursor-pointer">{tNav('products')}</Link></li>
                            <li><Link href={`/${locale}/contact`} className="text-gray-300 hover:text-cyan-400 hover:translate-x-2 transition-all duration-300 cursor-pointer">Liên hệ</Link></li>
                        </ul>
                    </motion.div>

                    {/* Services */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-xl font-semibold text-white mb-4">{useTranslations('products')('ourProducts')}</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li className="hover:text-cyan-400 transition-colors cursor-default">Máy scan 3D</li>
                            <li className="hover:text-cyan-400 transition-colors cursor-default">Máy in UV khổ lớn</li>
                            <li className="hover:text-cyan-400 transition-colors cursor-default">Máy cắt laser</li>
                            <li className="hover:text-cyan-400 transition-colors cursor-default">Thiết bị in ấn</li>
                            <li className="hover:text-cyan-400 transition-colors cursor-default">Tư vấn kỹ thuật</li>
                            <li className="hover:text-cyan-400 transition-colors cursor-default">Bảo hành & hỗ trợ</li>
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-xl font-semibold text-white mb-4">{t('contact')}</h4>
                        <div className="space-y-3 text-gray-300">
                            <p className="hover:text-cyan-400 transition-colors cursor-default">📍 123 Đường ABC, Quận 1, TP.HCM</p>
                            <p className="hover:text-cyan-400 transition-colors cursor-pointer">📞 Hotline: <span className="text-cyan-400">0901 234 567</span></p>
                            <p className="hover:text-cyan-400 transition-colors cursor-pointer">✉️ Email: contact@scansolution.vn</p>
                            <p className="hover:text-cyan-400 transition-colors cursor-default">⏰ T2-T6: 8:00-17:30, T7: 8:00-12:00</p>
                        </div>
                    </motion.div>
                </div>

                {/* Map Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h4 className="text-xl font-semibold text-white mb-4 text-center">Vị trí showroom</h4>
                    <div className="glass-effect p-4 rounded-lg">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4609362278003!2d106.69384931533432!3d10.775432662077746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f40a3b49e59%3A0xa1bd14e53ecf0f84!2zVHLGsOG7nW5nIERIIEtob2EgaOG7jWMgVOG7sSBuaGnDqm4!5e0!3m2!1svi!2s!4v1672234567890!5m2!1svi!2s"
                            width="100%"
                            height="300"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="rounded-lg"
                        ></iframe>
                    </div>
                </motion.div>

                {/* Copyright */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="border-t border-cyan-400/20 pt-8 text-center"
                >
                    <p className="text-gray-400">
                        {t('rights')}
                    </p>
                </motion.div>
                <div className=' flex justify-center items-center mt-10'>
                    <Link className='text-[10px] opacity-40 hover:underline hover:cursor-pointer' href='https://dotuanthinh.id.vn' target='_blank'>Design by Tuan Thinh Do</Link>
                </div>
            </div>
        </footer>
    );
}
