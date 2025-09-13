'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    Plus,
    Search,
    Filter,
    Edit,
    Trash2,
    CheckCircle,
    XCircle,
    ShieldCheck,
    Shield,
    UserCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

type Role = 'admin' | 'staff' | 'user';

interface User {
    _id: string;
    username: string;
    email: string;
    role: Role;
    isActive: boolean;
    createdAt: string;
}

interface UserFormData {
    username: string;
    email: string;
    password: string;
    role: Role;
}

interface UserSectionProps {
    users: User[];
    loading: boolean;
    onUserUpdate: () => void;
}

export default function UserSection({ users, loading, onUserUpdate }: UserSectionProps) {
    const { user, token } = useAuth();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState<'all' | Role>('all');
    const [formData, setFormData] = useState<UserFormData>({
        username: '',
        email: '',
        password: '',
        role: 'user'
    });

    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch('/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                onUserUpdate();
                setIsCreateModalOpen(false);
                setFormData({ username: '', email: '', password: '', role: 'user' });
            }
        } catch (error) {
            console.error('Failed to create user:', error);
        }
    };

    const handleUpdateUser = async (userId: string, updates: Partial<User>) => {
        try {
            const response = await fetch(`/api/users/${userId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(updates),
            });

            if (response.ok) {
                onUserUpdate();
                setEditingUser(null);
            }
        } catch (error) {
            console.error('Failed to update user:', error);
        }
    };

    const handleDeleteUser = async (userId: string) => {
        if (confirm('Are you sure you want to delete this user?')) {
            try {
                const response = await fetch(`/api/users/${userId}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    },
                });

                if (response.ok) {
                    onUserUpdate();
                }
            } catch (error) {
                console.error('Failed to delete user:', error);
            }
        }
    };

    const filteredUsers = users.filter(u => {
        const matchesSearch = u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter === 'all' || u.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    const getRoleIcon = (role: Role) => {
        switch (role) {
            case 'admin': return <ShieldCheck className="h-4 w-4 text-red-500" />;
            case 'staff': return <Shield className="h-4 w-4 text-blue-500" />;
            default: return <UserCheck className="h-4 w-4 text-gray-500" />;
        }
    };

    const getRoleBadgeClass = (role: Role) => {
        switch (role) {
            case 'admin': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
            case 'staff': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
        }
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
                        <Users className="h-8 w-8 mr-3 text-blue-400" />
                        User Management
                    </h1>
                    <p className="text-gray-400">
                        Manage users, roles, and permissions
                    </p>
                </div>
                {user?.role === 'admin' && (
                    <Button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        Add User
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
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-gray-400" />
                        <select
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value as 'all' | Role)}
                            className="px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
                        >
                            <option value="all">All Roles</option>
                            <option value="admin">Admin</option>
                            <option value="staff">Staff</option>
                            <option value="user">User</option>
                        </select>
                    </div>
                </div>
            </motion.div>

            {/* Users Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden"
            >
                {loading ? (
                    <div className="p-8 text-center">
                        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-400">Loading users...</p>
                    </div>
                ) : (
                    <div className="">
                        {/* Desktop: table */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-700/50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">User</th>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Email</th>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Role</th>
                                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Joined</th>
                                        {user?.role === 'admin' && (
                                            <th className="px-6 py-4 text-right text-sm font-medium text-gray-300">Actions</th>
                                        )}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-700">
                                    {filteredUsers.map(u => (
                                        <tr key={u._id} className="hover:bg-gray-700/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-white">{u.username}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-400">{u.email}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 text-xs rounded ${getRoleBadgeClass(u.role)}`}>{u.role}</span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-400">{new Date(u.createdAt).toLocaleDateString('vi-VN')}</td>
                                            {user?.role === 'admin' && (
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end space-x-2">
                                                        <Button size="sm" variant="ghost" onClick={() => setEditingUser(u)}>Edit</Button>
                                                        <Button size="sm" variant="destructive" onClick={() => handleDeleteUser(u._id)}>Delete</Button>
                                                    </div>
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile: stacked cards */}
                        <div className="md:hidden p-4 space-y-3">
                            {filteredUsers.map(u => (
                                <div key={u._id} className="bg-gray-800/60 rounded-lg p-4 border border-gray-700">
                                    <div className="flex items-start justify-between">
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">{u.username?.charAt(0)?.toUpperCase()}</div>
                                                <div>
                                                    <div className="font-medium text-white truncate">{u.username}</div>
                                                    <div className="text-sm text-gray-400 truncate">{u.email}</div>
                                                    <div className="mt-2">
                                                        <span className={`px-2 py-1 text-xs rounded ${getRoleBadgeClass(u.role)}`}>{u.role}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-sm text-gray-400 ml-4">{new Date(u.createdAt).toLocaleDateString('vi-VN')}</div>
                                    </div>

                                    {user?.role === 'admin' && (
                                        <div className="mt-3 flex items-center justify-end space-x-2">
                                            <Button size="sm" variant="ghost" onClick={() => setEditingUser(u)}>Edit</Button>
                                            <Button size="sm" variant="destructive" onClick={() => handleDeleteUser(u._id)}>Delete</Button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </motion.div>

            {/* Create User Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-gray-800 rounded-xl border border-gray-700 p-6 w-full max-w-md mx-4"
                    >
                        <h3 className="text-lg font-semibold text-white mb-4">Create New User</h3>
                        <form onSubmit={handleCreateUser} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Username</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.username}
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
                                <input
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Role</label>
                                <select
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value as Role })}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 cursor-pointer"
                                >
                                    <option value="user">User</option>
                                    <option value="staff">Staff</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div className="flex space-x-3 pt-4">
                                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 cursor-pointer">
                                    Create User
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
