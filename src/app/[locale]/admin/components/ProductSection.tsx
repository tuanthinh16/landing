'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Package,
    Plus,
    Search,
    Filter,
    Edit,
    Trash2,
    Star,
    Eye,
    DollarSign
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    featured: boolean;
    rating: number;
    features: string[];
    createdAt?: string;
}

interface ProductFormData {
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    featured: boolean;
    rating: number;
    features: string[];
}

export default function ProductSection() {
    const { user, token } = useAuth();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<string>('all');
    const [formData, setFormData] = useState<ProductFormData>({
        name: '',
        description: '',
        price: 0,
        image: '',
        category: 'scanner',
        featured: false,
        rating: 0,
        features: []
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/products');
            if (response.ok) {
                const data = await response.json();
                setProducts(data);
            }
        } catch (error) {
            console.error('Failed to fetch products:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch('/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                fetchProducts();
                setIsCreateModalOpen(false);
                setFormData({
                    name: '',
                    description: '',
                    price: 0,
                    image: '',
                    category: 'scanner',
                    featured: false,
                    rating: 0,
                    features: []
                });
            }
        } catch (error) {
            console.error('Failed to create product:', error);
        }
    };

    const handleUpdateProduct = async (productId: string, updates: Partial<Product>) => {
        try {
            const response = await fetch(`/api/products/${productId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(updates),
            });

            if (response.ok) {
                fetchProducts();
                setEditingProduct(null);
            }
        } catch (error) {
            console.error('Failed to update product:', error);
        }
    };

    const handleDeleteProduct = async (productId: string) => {
        if (confirm('Are you sure you want to delete this product?')) {
            try {
                const response = await fetch(`/api/products/${productId}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    },
                });

                if (response.ok) {
                    fetchProducts();
                }
            } catch (error) {
                console.error('Failed to delete product:', error);
            }
        }
    };

    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    };

    const getCategoryBadgeClass = (category: string) => {
        const classes = {
            scanner: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
            printer: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
            multifunction: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300'
        };
        return classes[category as keyof typeof classes] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
                        <Package className="h-8 w-8 mr-3 text-green-400" />
                        Product Management
                    </h1>
                    <p className="text-gray-400">
                        Manage products and inventory
                    </p>
                </div>
                {user?.role === 'admin' && (
                    <Button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="bg-green-600 hover:bg-green-700 text-white cursor-pointer"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Product
                    </Button>
                )}
            </div>

            {/* Filters */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6"
            >
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-gray-400" />
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-green-500 focus:border-transparent cursor-pointer"
                        >
                            <option value="all">All Categories</option>
                            <option value="scanner">Scanner</option>
                            <option value="printer">Printer</option>
                            <option value="multifunction">Multifunction</option>
                        </select>
                    </div>
                </div>
            </motion.div>

            {/* Products Table / Mobile Cards */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden"
            >
                {loading ? (
                    <div className="p-8 text-center">
                        <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-400">Loading products...</p>
                    </div>
                ) : (
                    <div>
                        <div className="hidden md:block overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-700/50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Product</th>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Category</th>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Price</th>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Rating</th>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Featured</th>
                                        {user?.role === 'admin' && (
                                            <th className="px-6 py-4 text-right text-sm font-medium text-gray-300">Actions</th>
                                        )}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-700">
                                    {filteredProducts.map((p) => (
                                        <tr key={p._id} className="hover:bg-gray-700/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <img
                                                        src={p.image}
                                                        alt={p.name}
                                                        className="w-12 h-12 rounded-lg object-cover mr-4"
                                                    />
                                                    <div>
                                                        <div className="font-medium text-white">{p.name}</div>
                                                        <div className="text-sm text-gray-400 line-clamp-1">{p.description}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getCategoryBadgeClass(p.category)}`}>
                                                    {p.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center text-green-400 font-medium">
                                                    <DollarSign className="h-4 w-4 mr-1" />
                                                    {formatPrice(p.price)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                                                    <span className="text-white">{p.rating}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {p.featured ? (
                                                    <span className="inline-flex items-center text-green-400 text-sm">
                                                        <Eye className="h-4 w-4 mr-1" />
                                                        Featured
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-400 text-sm">Regular</span>
                                                )}
                                            </td>
                                            {user?.role === 'admin' && (
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end space-x-2">
                                                        <Button
                                                            onClick={() => setEditingProduct(p)}
                                                            variant="outline"
                                                            size="sm"
                                                            className="bg-blue-600/20 border-blue-500/30 text-blue-400 hover:bg-blue-600/40 cursor-pointer"
                                                        >
                                                            <Edit className="h-3 w-3" />
                                                        </Button>
                                                        <Button
                                                            onClick={() => handleDeleteProduct(p._id)}
                                                            variant="outline"
                                                            size="sm"
                                                            className="bg-red-600/20 border-red-500/30 text-red-400 hover:bg-red-600/40 cursor-pointer"
                                                        >
                                                            <Trash2 className="h-3 w-3" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile cards */}
                        <div className="md:hidden p-4 space-y-3">
                            {filteredProducts.map(p => (
                                <div key={p._id} className="bg-gray-800/60 rounded-lg p-4 border border-gray-700">
                                    <div className="flex items-start gap-4">
                                        <img src={p.image} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between">
                                                <div className="font-medium text-white truncate">{p.name}</div>
                                                <div className="text-sm text-gray-400">{formatPrice(p.price)}</div>
                                            </div>
                                            <div className="text-sm text-gray-400 line-clamp-2 mt-1">{p.description}</div>
                                            <div className="mt-2 flex items-center justify-between">
                                                <span className={`px-2 py-1 text-xs rounded ${getCategoryBadgeClass(p.category)}`}>{p.category}</span>
                                                {user?.role === 'admin' && (
                                                    <div className="flex items-center gap-2">
                                                        <Button size="sm" variant="ghost" onClick={() => setEditingProduct(p)}>Edit</Button>
                                                        <Button size="sm" variant="destructive" onClick={() => handleDeleteProduct(p._id)}>Delete</Button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </motion.div>

            {/* Create Product Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-gray-800 rounded-xl border border-gray-700 p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto"
                    >
                        <h3 className="text-lg font-semibold text-white mb-4">Create New Product</h3>
                        <form onSubmit={handleCreateProduct} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-green-500 cursor-pointer"
                                    >
                                        <option value="scanner">Scanner</option>
                                        <option value="printer">Printer</option>
                                        <option value="multifunction">Multifunction</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                                <textarea
                                    required
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    rows={3}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-green-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Price (VND)</label>
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Rating</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="5"
                                        step="0.1"
                                        value={formData.rating}
                                        onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Image URL</label>
                                <input
                                    type="url"
                                    required
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-green-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Features (comma separated)</label>
                                <input
                                    type="text"
                                    value={formData.features.join(', ')}
                                    onChange={(e) => setFormData({ ...formData, features: e.target.value.split(',').map(f => f.trim()) })}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-green-500"
                                    placeholder="Feature 1, Feature 2, Feature 3"
                                />
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="featured"
                                    checked={formData.featured}
                                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                                />
                                <label htmlFor="featured" className="ml-2 block text-sm text-gray-300">
                                    Featured Product
                                </label>
                            </div>

                            <div className="flex space-x-3 pt-4">
                                <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700 cursor-pointer">
                                    Create Product
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setIsCreateModalOpen(false)}
                                    className="flex-1 cursor-pointer"
                                >
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </motion.div>
    );
}
