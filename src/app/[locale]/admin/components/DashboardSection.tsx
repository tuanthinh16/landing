'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    BarChart3,
    Users,
    Package,
    ShoppingCart,
    TrendingUp,
    Download,
    FileSpreadsheet,
    DollarSign,
    Star,
    Activity,
    Mail
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Area,
    AreaChart
} from 'recharts';

interface DashboardStats {
    products: {
        total: number;
        featured: number;
        recent: number;
        byCategory: Array<{ _id: string; count: number }>;
        priceRanges: Array<{ _id: string; count: number }>;
        topRated: Array<{ name: string; rating: number; category: string }>;
    };
    users: {
        total: number;
        active: number;
        recent: number;
        byRole: Array<{ _id: string; count: number }>;
    };
    newsletter: {
        total: number;
        recent: number;
    };
    orders: {
        total: number;
        recent: number;
        revenue: number;
    };
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

export default function DashboardSection() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [exporting, setExporting] = useState(false);
    const [chartHeight, setChartHeight] = useState<number>(300);

    useEffect(() => {
        fetchStats();
    }, []);

    // adjust chart height based on viewport width for better mobile rendering
    useEffect(() => {
        const updateHeight = () => {
            if (typeof window === 'undefined') return;
            const w = window.innerWidth;
            if (w < 480) setChartHeight(200);
            else if (w < 640) setChartHeight(220);
            else if (w < 768) setChartHeight(260);
            else setChartHeight(300);
        };
        updateHeight();
        window.addEventListener('resize', updateHeight);
        return () => window.removeEventListener('resize', updateHeight);
    }, []);

    const fetchStats = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/dashboard/stats');
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error('Failed to fetch dashboard stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async (type: 'products' | 'users' | 'all') => {
        try {
            setExporting(true);
            const response = await fetch(`/api/dashboard/export?type=${type}`);
            if (response.ok) {
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${type}_export.xlsx`;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
            }
        } catch (error) {
            console.error('Failed to export data:', error);
        } finally {
            setExporting(false);
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(amount);
    };

    if (loading) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                <div className="flex items-center justify-center h-96">
                    <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            </motion.div>
        );
    }

    if (!stats) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                <div className="text-center text-gray-400">
                    Failed to load dashboard data
                </div>
            </motion.div>
        );
    }

    // Prepare chart data
    const categoryData = stats.products.byCategory.map(item => ({
        name: item._id.charAt(0).toUpperCase() + item._id.slice(1),
        value: item.count
    }));

    const roleData = stats.users.byRole.map(item => ({
        name: item._id.charAt(0).toUpperCase() + item._id.slice(1),
        value: item.count
    }));

    const priceRangeData = stats.products.priceRanges.map(item => ({
        range: item._id === '50000000+' ? '50M+' : `${(parseInt(item._id) / 1000000).toFixed(0)}M`,
        count: item.count
    }));

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="flex flex-col justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
                        <BarChart3 className="h-8 w-8 mr-3 text-purple-400" />
                        Dashboard
                    </h1>
                    <p className="text-gray-400">
                        Overview of your business metrics
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        onClick={() => handleExport('products')}
                        disabled={exporting}
                        variant="outline"
                        className="bg-green-600/20 border-green-500/30 text-green-400 hover:bg-green-600/40 cursor-pointer"
                    >
                        <FileSpreadsheet className="h-4 w-4 mr-2" />
                        <span className="hidden sm:inline">{exporting ? 'Exporting...' : 'Export Products'}</span>
                        <span className="sm:hidden">Export</span>
                    </Button>
                    <Button
                        onClick={() => handleExport('users')}
                        disabled={exporting}
                        variant="outline"
                        className="bg-blue-600/20 border-blue-500/30 text-blue-400 hover:bg-blue-600/40 cursor-pointer"
                    >
                        <FileSpreadsheet className="h-4 w-4 mr-2" />
                        <span className="hidden sm:inline">{exporting ? 'Exporting...' : 'Export Users'}</span>
                        <span className="sm:hidden">Export</span>
                    </Button>
                    <Button
                        onClick={() => handleExport('all')}
                        disabled={exporting}
                        variant="outline"
                        className="bg-purple-600/20 border-purple-500/30 text-purple-400 hover:bg-purple-600/40 cursor-pointer"
                    >
                        <Download className="h-4 w-4 mr-2" />
                        <span className="hidden sm:inline">{exporting ? 'Exporting...' : 'Export All'}</span>
                        <span className="sm:hidden">Export</span>
                    </Button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6"
                >
                    <div className="flex items-center">
                        <div className="p-3 bg-blue-500/20 rounded-lg">
                            <Package className="h-6 w-6 text-blue-400" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-400">Total Products</p>
                            <p className="text-2xl font-bold text-white">{stats.products.total}</p>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
                        <span className="text-green-400">+{stats.products.recent} this month</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6"
                >
                    <div className="flex items-center">
                        <div className="p-3 bg-green-500/20 rounded-lg">
                            <Users className="h-6 w-6 text-green-400" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-400">Total Users</p>
                            <p className="text-2xl font-bold text-white">{stats.users.total}</p>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <Activity className="h-4 w-4 text-blue-400 mr-1" />
                        <span className="text-blue-400">{stats.users.active} active</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6"
                >
                    <div className="flex items-center">
                        <div className="p-3 bg-yellow-500/20 rounded-lg">
                            <Star className="h-6 w-6 text-yellow-400" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-400">Featured Products</p>
                            <p className="text-2xl font-bold text-white">{stats.products.featured}</p>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-gray-400">
                            {((stats.products.featured / stats.products.total) * 100).toFixed(1)}% of total
                        </span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6"
                >
                    <div className="flex items-center">
                        <div className="p-3 bg-red-500/20 rounded-lg">
                            <ShoppingCart className="h-6 w-6 text-red-400" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-400">Orders</p>
                            <p className="text-2xl font-bold text-white">{stats.orders.total}</p>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <DollarSign className="h-4 w-4 text-green-400 mr-1" />
                        <span className="text-green-400">{formatCurrency(stats.orders.revenue)}</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6"
                >
                    <div className="flex items-center">
                        <div className="p-3 bg-yellow-500/20 rounded-lg">
                            <Mail className="h-6 w-6 text-yellow-400" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-400">Newsletter</p>
                            <p className="text-2xl font-bold text-white">{stats.newsletter.total}</p>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <TrendingUp className="h-4 w-4 text-blue-400 mr-1" />
                        <span className="text-blue-400">+{stats.newsletter.recent} this month</span>
                    </div>
                </motion.div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Products by Category */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6"
                >
                    <h3 className="text-lg font-semibold text-white mb-4">Products by Category</h3>
                    <ResponsiveContainer width="100%" height={chartHeight}>
                        <PieChart>
                            <Pie
                                data={categoryData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {categoryData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Users by Role */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6"
                >
                    <h3 className="text-lg font-semibold text-white mb-4">Users by Role</h3>
                    <ResponsiveContainer width="100%" height={chartHeight}>
                        <BarChart data={roleData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="name" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1F2937',
                                    border: '1px solid #374151',
                                    borderRadius: '8px'
                                }}
                            />
                            <Bar dataKey="value" fill="#3B82F6" />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Price Ranges */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6"
                >
                    <h3 className="text-lg font-semibold text-white mb-4">Product Price Ranges</h3>
                    <ResponsiveContainer width="100%" height={chartHeight}>
                        <AreaChart data={priceRangeData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="range" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1F2937',
                                    border: '1px solid #374151',
                                    borderRadius: '8px'
                                }}
                            />
                            <Area type="monotone" dataKey="count" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                        </AreaChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Top Rated Products */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6"
                >
                    <h3 className="text-lg font-semibold text-white mb-4">Top Rated Products</h3>
                    <div className="space-y-4">
                        {stats.products.topRated.map((product, index) => (
                            <div key={index} className="flex items-center justify-between">
                                <div className="flex-1">
                                    <p className="text-white font-medium truncate">{product.name}</p>
                                    <p className="text-sm text-gray-400 capitalize">{product.category}</p>
                                </div>
                                <div className="flex items-center">
                                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                                    <span className="text-white font-medium">{product.rating}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
