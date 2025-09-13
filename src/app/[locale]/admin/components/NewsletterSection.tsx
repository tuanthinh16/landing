'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Plus, Search, Edit, Trash2, CheckCircle, XCircle, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

interface Subscriber {
    _id: string;
    email: string;
    subscribedAt: string;
    isActive: boolean;
}

export default function NewsletterSection() {
    const { user, token } = useAuth();
    const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchSubscribers();
    }, []);

    const fetchSubscribers = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/newsletter');
            if (response.ok) {
                const data = await response.json();
                setSubscribers(data);
            }
        } catch (error) {
            console.error('Failed to fetch subscribers:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleStatus = async (subscriberId: string, currentStatus: boolean) => {
        try {
            const response = await fetch(`/api/newsletter/${subscriberId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ isActive: !currentStatus }),
            });

            if (response.ok) {
                fetchSubscribers();
            }
        } catch (error) {
            console.error('Failed to update subscriber status:', error);
        }
    };

    const handleDeleteSubscriber = async (subscriberId: string) => {
        if (confirm('Are you sure you want to deactivate this subscriber?')) {
            try {
                const response = await fetch(`/api/newsletter/${subscriberId}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    },
                });

                if (response.ok) {
                    fetchSubscribers();
                }
            } catch (error) {
                console.error('Failed to delete subscriber:', error);
            }
        }
    };

    const filteredSubscribers = subscribers.filter(subscriber =>
        subscriber.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
                        <Mail className="h-8 w-8 mr-3 text-yellow-400" />
                        Newsletter Subscribers
                    </h1>
                    <p className="text-gray-400">
                        Manage newsletter subscriptions
                    </p>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="text-right">
                        <p className="text-2xl font-bold text-white">{subscribers.length}</p>
                        <p className="text-sm text-gray-400">Total Subscribers</p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                        <Users className="h-6 w-6 text-yellow-400" />
                    </div>
                </div>
            </div>

            {/* Search */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6"
            >
                <div className="flex items-center gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search subscribers..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Subscribers Table / Mobile Cards */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden"
            >
                {loading ? (
                    <div className="p-8 text-center">
                        <div className="w-8 h-8 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-400">Loading subscribers...</p>
                    </div>
                ) : (
                    <div>
                        <div className="hidden md:block overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-700/50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Email</th>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Status</th>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Subscribed</th>
                                        {user?.role === 'admin' && (
                                            <th className="px-6 py-4 text-right text-sm font-medium text-gray-300">Actions</th>
                                        )}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-700">
                                    {filteredSubscribers.map((subscriber) => (
                                        <tr key={subscriber._id} className="hover:bg-gray-700/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-white">{subscriber.email}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {subscriber.isActive ? (
                                                    <span className="inline-flex items-center text-green-400 text-sm">
                                                        <CheckCircle className="h-4 w-4 mr-1" />
                                                        Active
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center text-red-400 text-sm">
                                                        <XCircle className="h-4 w-4 mr-1" />
                                                        Inactive
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-400">
                                                {new Date(subscriber.subscribedAt).toLocaleDateString('vi-VN')}
                                            </td>
                                            {user?.role === 'admin' && (
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end space-x-2">
                                                        <Button
                                                            onClick={() => handleToggleStatus(subscriber._id, subscriber.isActive)}
                                                            variant="outline"
                                                            size="sm"
                                                            className={`cursor-pointer ${subscriber.isActive
                                                                ? 'bg-yellow-600/20 border-yellow-500/30 text-yellow-400 hover:bg-yellow-600/40'
                                                                : 'bg-green-600/20 border-green-500/30 text-green-400 hover:bg-green-600/40'
                                                                }`}
                                                        >
                                                            {subscriber.isActive ? 'Deactivate' : 'Activate'}
                                                        </Button>
                                                        <Button
                                                            onClick={() => handleDeleteSubscriber(subscriber._id)}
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

                        {/* Mobile stacked cards */}
                        <div className="md:hidden p-4 space-y-3">
                            {filteredSubscribers.map(s => (
                                <div key={s._id} className="bg-gray-800/60 rounded-lg p-4 border border-gray-700">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="font-medium text-white truncate">{s.email}</div>
                                            <div className="text-sm text-gray-400">{new Date(s.subscribedAt).toLocaleDateString('vi-VN')}</div>
                                        </div>
                                        <div className="text-right">
                                            {s.isActive ? (
                                                <span className="inline-flex items-center text-green-400 text-sm">
                                                    <CheckCircle className="h-4 w-4 mr-1" />
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center text-red-400 text-sm">
                                                    <XCircle className="h-4 w-4 mr-1" />
                                                    Inactive
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {user?.role === 'admin' && (
                                        <div className="mt-3 flex items-center justify-end space-x-2">
                                            <Button size="sm" variant="outline" onClick={() => handleToggleStatus(s._id, s.isActive)} className={`cursor-pointer ${s.isActive ? 'bg-yellow-600/20 border-yellow-500/30 text-yellow-400 hover:bg-yellow-600/40' : 'bg-green-600/20 border-green-500/30 text-green-400 hover:bg-green-600/40'}`}>{s.isActive ? 'Deactivate' : 'Activate'}</Button>
                                            <Button size="sm" variant="destructive" onClick={() => handleDeleteSubscriber(s._id)}>Delete</Button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </motion.div>

            {filteredSubscribers.length === 0 && !loading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                >
                    <Mail className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">No subscribers found</h3>
                    <p className="text-gray-400">
                        {searchTerm ? 'No subscribers match your search.' : 'No newsletter subscribers yet.'}
                    </p>
                </motion.div>
            )}
        </motion.div>
    );
}
