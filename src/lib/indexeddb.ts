import { Product } from "@/types/Products";

// IndexedDB utility for caching products
export class ProductCache {
    private dbName = 'ProductsDB';
    private version = 1;
    private storeName = 'products';
    private db: IDBDatabase | null = null;
    private sessionId: string;

    constructor() {
        this.sessionId = this.generateSessionId();
        this.setupBrowserCloseHandler();
    }

    private generateSessionId(): string {
        return Date.now().toString() + Math.random().toString(36).substr(2, 9);
    }

    private setupBrowserCloseHandler(): void {
        // Sử dụng sessionStorage để theo dõi session
        if (typeof window !== 'undefined') {
            // Nếu không có sessionId trong sessionStorage, nghĩa là đây là session mới
            const currentSessionId = sessionStorage.getItem('cache_session_id');
            if (!currentSessionId) {
                // Xóa cache cũ khi bắt đầu session mới
                this.clearCacheOnNewSession();
                sessionStorage.setItem('cache_session_id', this.sessionId);
            } else {
                this.sessionId = currentSessionId;
            }

            // Lắng nghe sự kiện đóng trình duyệt/tab
            window.addEventListener('beforeunload', () => {
                // Đánh dấu rằng trình duyệt sẽ đóng
                localStorage.setItem('browser_closing', 'true');
            });

            // Kiểm tra khi load trang
            window.addEventListener('load', () => {
                const wasClosing = localStorage.getItem('browser_closing');
                if (wasClosing === 'true') {
                    // Nếu trước đó đã đóng trình duyệt, xóa cache
                    this.clearCache();
                    localStorage.removeItem('browser_closing');
                }
                // Xóa flag này để chuẩn bị cho lần sau
                localStorage.removeItem('browser_closing');
            });

            // Sử dụng Page Visibility API để phát hiện khi tab bị ẩn
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    // Tab bị ẩn, có thể đang đóng
                    localStorage.setItem('last_hidden_time', Date.now().toString());
                } else {
                    // Tab được hiển thị lại
                    const lastHiddenTime = localStorage.getItem('last_hidden_time');
                    if (lastHiddenTime) {
                        const hiddenDuration = Date.now() - parseInt(lastHiddenTime);
                        // Nếu ẩn quá 30 phút, coi như đã đóng trình duyệt
                        if (hiddenDuration > 30 * 60 * 1000) {
                            this.clearCache();
                        }
                        localStorage.removeItem('last_hidden_time');
                    }
                }
            });
        }
    }

    private async clearCacheOnNewSession(): Promise<void> {
        try {
            await this.init();
            await this.clearCache();
            console.log('Cache cleared on new session');
        } catch (error) {
            console.warn('Failed to clear cache on new session:', error);
        }
    }

    async init(): Promise<void> {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onerror = () => {
                reject(new Error('Failed to open IndexedDB'));
            };

            request.onsuccess = () => {
                this.db = request.result;
                resolve();
            };

            request.onupgradeneeded = (event) => {
                const db = (event.target as IDBOpenDBRequest).result;
                if (!db.objectStoreNames.contains(this.storeName)) {
                    const store = db.createObjectStore(this.storeName, { keyPath: 'id' });
                    store.createIndex('category', 'category', { unique: false });
                    store.createIndex('featured', 'featured', { unique: false });
                }
            };
        });
    }

    async getProduct(id: string): Promise<Product | null> {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db!.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const request = store.get(id);

            request.onsuccess = () => {
                resolve(request.result || null);
            };

            request.onerror = () => {
                reject(new Error('Failed to get product from cache'));
            };
        });
    }

    async getAllProducts(): Promise<Product[]> {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db!.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const request = store.getAll();

            request.onsuccess = () => {
                resolve(request.result || []);
            };

            request.onerror = () => {
                reject(new Error('Failed to get products from cache'));
            };
        });
    }

    async saveProduct(product: Product): Promise<void> {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db!.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.put(product);

            request.onsuccess = () => {
                resolve();
            };

            request.onerror = () => {
                reject(new Error('Failed to save product to cache'));
            };
        });
    }

    async saveProducts(products: Product[]): Promise<void> {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db!.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);

            let completed = 0;
            const total = products.length;

            if (total === 0) {
                resolve();
                return;
            }

            products.forEach(product => {
                const request = store.put(product);

                request.onsuccess = () => {
                    completed++;
                    if (completed === total) {
                        resolve();
                    }
                };

                request.onerror = () => {
                    reject(new Error('Failed to save products to cache'));
                };
            });
        });
    }

    async deleteProduct(id: string): Promise<void> {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db!.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.delete(id);

            request.onsuccess = () => {
                resolve();
            };

            request.onerror = () => {
                reject(new Error('Failed to delete product from cache'));
            };
        });
    }

    async clearCache(): Promise<void> {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db!.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.clear();

            request.onsuccess = () => {
                resolve();
            };

            request.onerror = () => {
                reject(new Error('Failed to clear cache'));
            };
        });
    }

    // Check if cache is stale (older than 5 minutes)
    async isCacheStale(): Promise<boolean> {
        const cacheTime = localStorage.getItem('products_cache_time');
        if (!cacheTime) return true;

        const fiveMinutes = 5 * 60 * 1000; // 5 minutes in milliseconds
        return (Date.now() - parseInt(cacheTime)) > fiveMinutes;
    }

    // Force clear cache immediately (có thể gọi từ bên ngoài)
    async forceClearCache(): Promise<void> {
        await this.clearCache();
        localStorage.removeItem('products_cache_time');
        localStorage.removeItem('last_session_id');
        sessionStorage.removeItem('cache_session_id');
        console.log('Cache force cleared');
    }

    async updateCacheTime(): Promise<void> {
        localStorage.setItem('products_cache_time', Date.now().toString());
    }

    // Method để xóa cache khi phát hiện session mới
    async cleanupOnBrowserRestart(): Promise<void> {
        if (typeof window !== 'undefined') {
            // Kiểm tra xem có phải session mới không
            const lastSessionId = localStorage.getItem('last_session_id');
            const currentSessionId = sessionStorage.getItem('cache_session_id');

            if (!currentSessionId || lastSessionId !== currentSessionId) {
                // Đây là session mới, xóa cache
                await this.clearCache();
                console.log('Cache cleared due to new browser session');

                // Lưu session ID hiện tại
                if (currentSessionId) {
                    localStorage.setItem('last_session_id', currentSessionId);
                }
            }
        }
    }

    // Method để setup tự động xóa cache
    setupAutoCleanup(): void {
        if (typeof window !== 'undefined') {
            // Xóa cache khi trang được load (phát hiện restart browser)
            this.cleanupOnBrowserRestart();

            // Tự động xóa cache sau một khoảng thời gian nhất định (option)
            const cleanupInterval = setInterval(async () => {
                const isStale = await this.isCacheStale();
                if (isStale) {
                    const cacheTime = localStorage.getItem('products_cache_time');
                    if (cacheTime) {
                        const timeDiff = Date.now() - parseInt(cacheTime);
                        // Xóa cache nếu cũ hơn 1 giờ
                        if (timeDiff > 60 * 60 * 1000) {
                            await this.clearCache();
                            console.log('Cache automatically cleaned due to age');
                        }
                    }
                }
            }, 10 * 60 * 1000); // Kiểm tra mỗi 10 phút

            // Cleanup interval khi unload
            window.addEventListener('beforeunload', () => {
                clearInterval(cleanupInterval);
            });
        }
    }
}

export const productCache = new ProductCache();
