'use client';

import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

export default function OrderSection() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
                        <ShoppingCart className="h-8 w-8 mr-3 text-purple-400" />
                        Order Management
                    </h1>
                    <p className="text-gray-400">
                        View and manage customer orders
                    </p>
                </div>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8 text-center">
                <ShoppingCart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Order Management</h3>
                <p className="text-gray-400">Order management features coming soon...</p>
            </div>
        </motion.div>
    );
}
