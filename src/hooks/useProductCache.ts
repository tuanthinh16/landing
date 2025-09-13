'use client';

import React, { useEffect } from 'react';
import { productCache } from '@/lib/indexeddb';

export const useProductCache = () => {
    useEffect(() => {
        // Khởi tạo cache và setup auto cleanup khi component mount
        const initCache = async () => {
            try {
                await productCache.init();
                productCache.setupAutoCleanup();
                console.log('Product cache initialized and auto cleanup setup completed');
            } catch (error) {
                console.error('Failed to initialize product cache:', error);
            }
        };

        initCache();

        // Cleanup khi component unmount
        return () => {
            // Có thể thêm cleanup logic ở đây nếu cần
        };
    }, []);

    return {
        cache: productCache
    };
};

// Component wrapper để tự động khởi tạo cache
export const ProductCacheProvider = ({ children }: { children: React.ReactNode }) => {
    useProductCache();
    return children;
};
