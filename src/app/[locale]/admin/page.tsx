'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useI18n } from '@/contexts/I18nContext';
import { motion } from 'framer-motion';
import {
    Users,
    Package,
    ShoppingCart,
    Mail,
    BarChart3,
    Menu,
    X,
    Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import UserSection from './components/UserSection';
import ProductSection from './components/ProductSection';
import OrderSection from './components/OrderSection';
import NewsletterSection from './components/NewsletterSection';
import DashboardSection from './components/DashboardSection';

interface User {
    _id: string;
    username: string;
    email: string;
    role: 'admin' | 'staff' | 'user';
    isActive: boolean;
    createdAt: string;
}

type AdminSection = 'dashboard' | 'users' | 'products' | 'orders' | 'newsletter';

interface NavItem {
    id: AdminSection;
    label: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    badge?: number;
}

export default function AdminPage() {
    const { user } = useAuth();
    const { t } = useI18n();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeSection, setActiveSection] = useState<AdminSection>('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navItems: NavItem[] = [
        { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
        { id: 'users', label: 'Users', icon: Users },
        { id: 'products', label: 'Products', icon: Package },
        { id: 'orders', label: 'Orders', icon: ShoppingCart },
        { id: 'newsletter', label: 'Newsletter', icon: Mail }
    ];

    useEffect(() => {
        if (user && (user.role === 'admin' || user.role === 'staff')) {
            fetchUsers();
        }
    }, [user]);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/users', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                },
            });

            if (response.ok) {
                const data = await response.json();
                setUsers(data);
            }
        } catch (error) {
            console.error('Failed to fetch users:', error);
        } finally {
            setLoading(false);
        }
    };

    // Check if user has access
    if (!user || (user.role !== 'admin' && user.role !== 'staff')) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
                <div className="text-center text-white">
                    <Shield className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                    <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
                    <p className="text-gray-400">{"You don't have permission to access this page."}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-16">
            <div className="flex">
                {/* Sidebar */}
                <motion.div
                    initial={{ x: -300 }}
                    animate={{ x: 0 }}
                    className={`fixed lg:static inset-y-0 left-0 z-50 w-64 sm:w-64 bg-gray-800/95 backdrop-blur-sm border-r border-gray-700 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
                        } transition-transform duration-300 ease-in-out`}
                >
                    <div className="flex flex-col h-full">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between p-6 border-b border-gray-700">
                            <div className="flex items-center">
                                <BarChart3 className="h-8 w-8 text-blue-400 mr-3" />
                                <h2 className="text-xl font-bold text-white">Admin Panel</h2>
                            </div>
                            <Button
                                onClick={() => setSidebarOpen(false)}
                                variant="ghost"
                                size="sm"
                                className="lg:hidden text-gray-400 hover:text-white cursor-pointer"
                            >
                                <X className="h-5 w-5" />
                            </Button>
                        </div>

                        {/* Navigation */}
                        <nav className="flex-1 px-4 py-6">
                            <ul className="space-y-2">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = activeSection === item.id;
                                    return (
                                        <li key={item.id}>
                                            <button
                                                onClick={() => {
                                                    setActiveSection(item.id);
                                                    setSidebarOpen(false);
                                                }}
                                                className={`w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer ${isActive
                                                    ? 'bg-blue-600 text-white shadow-lg'
                                                    : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                                                    }`}
                                            >
                                                <Icon className="h-5 w-5 mr-3" />
                                                <span className="font-medium">{item.label}</span>
                                                {item.badge && (
                                                    <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                                        {item.badge}
                                                    </span>
                                                )}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>

                        {/* User Info */}
                        <div className="p-4 border-t border-gray-700">
                            <div className="flex items-center">
                                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                                    <span className="text-white font-semibold text-sm">
                                        {user?.username?.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-white truncate">
                                        {user?.username}
                                    </p>
                                    <p className="text-xs text-gray-400 capitalize">
                                        {user?.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Mobile backdrop when sidebar is open */}
                {sidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                        aria-hidden
                    />
                )}

                {/* Main Content */}
                <div className="flex-1 min-w-0 lg:pl-64">
                    {/* Mobile menu button */}
                    <div className="lg:hidden p-4">
                        <Button
                            onClick={() => setSidebarOpen(true)}
                            variant="outline"
                            size="sm"
                            className="bg-gray-800/50 border-gray-600 text-white cursor-pointer"
                        >
                            <Menu className="h-4 w-4 mr-2" />
                            Menu
                        </Button>
                    </div>

                    {/* Content Area */}
                    <div className="p-6">
                        {activeSection === 'dashboard' && <DashboardSection />}
                        {activeSection === 'users' && (
                            <UserSection
                                users={users}
                                loading={loading}
                                onUserUpdate={fetchUsers}
                            />
                        )}
                        {activeSection === 'products' && <ProductSection />}
                        {activeSection === 'orders' && <OrderSection />}
                        {activeSection === 'newsletter' && <NewsletterSection />}
                    </div>
                </div>
            </div>
        </div>
    );
}
