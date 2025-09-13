'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useTranslations } from '@/contexts/I18nContext';
import { useAuth } from '@/contexts/AuthContext';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { User, LogOut, Menu, X, Home, Info, Box, Settings } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import LoginPopup from './LoginPopup';

export default function Nav() {
    const t = useTranslations('nav');
    const { user, logout } = useAuth();
    const params = useParams();
    const locale = params.locale || 'vi';
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Render nav and the mobile overlay as siblings so the overlay isn't affected by
    // the nav's glass-effect/backdrop styling. Also lock body scroll when menu is open.
    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    return (
        <>
            <motion.nav
                className="nav-fixed glass-effect"
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <Link href={`/${locale}`} className="text-xl md:text-2xl font-bold text-white font-logo">
                        Scan Solution
                    </Link>
                    <div className="flex items-center space-x-2 md:space-x-4">
                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-4">
                            <Link href={`/${locale}`}>
                                <Button variant="ghost" className="text-white transition-colors text-sm md:text-base">
                                    {t('home')}
                                </Button>
                            </Link>
                            <Link href={`/${locale}/about`}>
                                <Button variant="ghost" className="text-white transition-colors text-sm md:text-base">
                                    {t('about')}
                                </Button>
                            </Link>
                            <Link href={`/${locale}/products`}>
                                <Button variant="ghost" className="text-white transition-colors text-sm md:text-base">
                                    {t('products')}
                                </Button>
                            </Link>
                            <Link href={`/${locale}/contacts`}>
                                <Button variant="ghost" className="text-white transition-colors text-sm md:text-base">
                                    {t('contacts')}
                                </Button>
                            </Link>
                            {user && (user.role === 'admin' || user.role === 'staff') && (
                                <Link href={`/${locale}/admin`}>
                                    <Button variant="ghost" className="text-white transition-colors text-sm md:text-base">
                                        {t('admin')}
                                    </Button>
                                </Link>
                            )}
                        </div>

                        <LanguageSwitcher />

                        {user ? (
                            <div className="hidden md:flex items-center space-x-1 md:space-x-2">
                                <span className="text-white text-xs md:text-sm hidden sm:block">
                                    {user.username} ({user.role})
                                </span>
                                <Button
                                    onClick={logout}
                                    variant="ghost"
                                    size="sm"
                                    className="text-white hover:bg-white/20 transition-colors cursor-pointer p-1 md:p-2"
                                >
                                    <LogOut className="h-3 w-3 md:h-4 md:w-4" />
                                </Button>
                            </div>
                        ) : (
                            <div className="hidden md:block">
                                <Button
                                    onClick={() => setIsLoginOpen(true)}
                                    variant="outline"
                                    size="sm"
                                    className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer text-xs md:text-sm px-2 md:px-3"
                                >
                                    <User className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                                    <span className="hidden sm:inline">Login</span>
                                </Button>
                            </div>
                        )}

                        {/* Mobile Menu Button */}
                        <Button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            variant="ghost"
                            size="sm"
                            className="md:hidden text-white hover:bg-white/20 transition-colors cursor-pointer p-2"
                        >
                            {isMobileMenuOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </Button>
                    </div>
                </div>

            </motion.nav>

            {/* Mobile Menu Overlay (full-screen white) - rendered outside the nav to avoid parent's glass-effect/backdrop */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 md:hidden bg-white"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-hidden={!isMobileMenuOpen}
                >
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.28 }}
                        className="relative z-50 h-full w-full overflow-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-8 pt-10 pb-16 max-w-4xl mx-auto">
                            {/* Header with Logo and Close */}
                            <div className="flex items-center justify-between mb-6">
                                <Link href={`/${locale}`} onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-bold text-gray-900 font-logo">
                                    Scan Solution
                                </Link>
                                <Button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    variant="ghost"
                                    size="sm"
                                    className="text-gray-500 hover:bg-gray-100"
                                >
                                    <X className="h-6 w-6" />
                                </Button>
                            </div>

                            {/* User Info or Login */}
                            {user ? (
                                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium text-gray-900">{user.username}</p>
                                            <p className="text-sm text-gray-600 capitalize">{user.role}</p>
                                        </div>
                                        <Button
                                            onClick={() => {
                                                logout();
                                                setIsMobileMenuOpen(false);
                                            }}
                                            variant="outline"
                                            size="sm"
                                            className="text-red-600 border-red-600"
                                        >
                                            <LogOut className="h-4 w-4 mr-2" />
                                            Đăng xuất
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div className="mb-6">
                                    <Button
                                        onClick={() => {
                                            setIsLoginOpen(true);
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className="w-full bg-blue-600 text-white py-3 rounded-lg"
                                    >
                                        <User className="h-4 w-4 mr-2 inline-block" />
                                        Đăng nhập
                                    </Button>
                                </div>
                            )}

                            {/* Navigation Links with icons and more spacing */}
                            <nav className="space-y-6 mb-10">
                                <Link href={`/${locale}`} onClick={() => setIsMobileMenuOpen(false)}>
                                    <span className="flex items-center gap-4 py-4 text-2xl font-semibold text-gray-900">
                                        <Home className="h-6 w-6 text-gray-700" />
                                        {t('home')}
                                    </span>
                                </Link>
                                <Link href={`/${locale}/about`} onClick={() => setIsMobileMenuOpen(false)}>
                                    <span className="flex items-center gap-4 py-4 text-2xl font-semibold text-gray-900">
                                        <Info className="h-6 w-6 text-gray-700" />
                                        {t('about')}
                                    </span>
                                </Link>
                                <Link href={`/${locale}/products`} onClick={() => setIsMobileMenuOpen(false)}>
                                    <span className="flex items-center gap-4 py-4 text-2xl font-semibold text-gray-900">
                                        <Box className="h-6 w-6 text-gray-700" />
                                        {t('products')}
                                    </span>
                                </Link>
                                <Link href={`/${locale}/contacts`} onClick={() => setIsMobileMenuOpen(false)}>
                                    <span className="flex items-center gap-4 py-4 text-2xl font-semibold text-gray-900">
                                        <Box className="h-6 w-6 text-gray-700" />
                                        {t('contacts')}
                                    </span>
                                </Link>
                                {user && (user.role === 'admin' || user.role === 'staff') && (
                                    <Link href={`/${locale}/admin`} onClick={() => setIsMobileMenuOpen(false)}>
                                        <span className="flex items-center gap-4 py-4 text-2xl font-semibold text-gray-900">
                                            <Settings className="h-6 w-6 text-gray-700" />
                                            {t('admin')}
                                        </span>
                                    </Link>
                                )}
                            </nav>
                        </div>
                    </motion.div>
                </motion.div>
            )}
            <LoginPopup
                isOpen={isLoginOpen}
                onClose={() => setIsLoginOpen(false)}
            />
        </>
    );
}