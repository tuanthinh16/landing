'use client';

import React, { createContext, useContext } from 'react';
import { useParams } from 'next/navigation';

// Translation messages
const messages = {
    vi: {
        nav: {
            home: "Trang chủ",
            about: "Giới thiệu",
            products: "Sản phẩm",
            admin: "Quản trị",
            contacts: "Liên hệ"
        },
        hero: {
            title: "Scan Solution",
            subtitle: "Đối tác tin cậy trong lĩnh vực thiết bị in ấn & quảng cáo",
            description: "Công nghệ tiên tiến - Chất lượng vượt trội",
            exploreProducts: "Khám phá sản phẩm",
            learnMore: "Tìm hiểu thêm",
            stats: {
                years: "Năm kinh nghiệm",
                customers: "Khách hàng tin tưởng",
                support: "Hỗ trợ kỹ thuật"
            }
        },
        products: {
            title: "Sản phẩm của chúng tôi",
            subtitle: "Khám phá bộ sưu tập thiết bị in ấn và quảng cáo chất lượng cao",
            featured: "Sản phẩm nổi bật",
            featuredDescription: "Khám phá những thiết bị in ấn tiên tiến nhất với công nghệ hàng đầu",
            viewDetails: "Xem chi tiết",
            buyNow: "Mua ngay",
            search: "Tìm kiếm sản phẩm...",
            searchPlaceholder: "Tìm kiếm theo tên sản phẩm...",
            noResults: {
                title: "Không tìm thấy sản phẩm",
                description: "Thử tìm kiếm với từ khóa khác hoặc xem tất cả sản phẩm"
            },
            allProducts: "Tất cả sản phẩm",
            ourProducts: "Sản phẩm của chúng tôi",
            categories: {
                all: "Tất cả",
                scanner: "Máy Scanner",
                printer: "Máy In",
                multifunction: "Đa chức năng"
            }
        },
        login: {
            title: "Đăng nhập",
            subtitle: "Truy cập vào hệ thống quản lý",
            username: "Tên đăng nhập",
            password: "Mật khẩu",
            submit: "Đăng nhập",
            loading: "Đang đăng nhập...",
            footer: "Hệ thống quản lý dành cho nhân viên và quản trị viên",
            demo: {
                title: "Tài khoản demo"
            },
            username_placeholder: "Nhập tên đăng nhập",
            password_placeholder: "Nhập mật khẩu",
            error: {
                required: "Vui lòng nhập tên đăng nhập và mật khẩu",
                invalid: "Tên đăng nhập hoặc mật khẩu không đúng"
            }
        },
        gallery: {
            title: "Gallery Sản Phẩm Nổi Bật",
            description: "Khám phá những hình ảnh thực tế về thiết bị và quy trình làm việc của chúng tôi",
            pause: "Tạm dừng",
            auto: "Tự động",
            stats: {
                projects: "Dự án hoàn thành",
                equipment: "Thiết bị hiện đại",
                support: "Hỗ trợ kỹ thuật",
                satisfaction: "Hài lòng khách hàng"
            }
        },
        about: {
            title: "Về Scan Solution",
            description: "Chúng tôi chuyên cung cấp các thiết bị in ấn quảng cáo chất lượng cao với hơn 10 năm kinh nghiệm trong ngành.",
            features: {
                technology: {
                    title: "Công nghệ tiên tiến",
                    description: "Sử dụng những công nghệ in ấn và scan mới nhất trên thị trường"
                },
                quality: {
                    title: "Chất lượng vượt trội",
                    description: "Cam kết mang đến sản phẩm chất lượng cao với độ bền bỉ"
                },
                service: {
                    title: "Dịch vụ chuyên nghiệp",
                    description: "Đội ngũ hỗ trợ kỹ thuật chuyên nghiệp 24/7"
                }
            }
        },
        feedback: {
            title: "Khách hàng nói gì về chúng tôi",
            description: "Những phản hồi tích cực từ khách hàng là động lực lớn nhất cho chúng tôi"
        },
        contact: {
            title: "Liên hệ với chúng tôi",
            description: "Sẵn sàng hỗ trợ bạn 24/7",
            phone: "Điện thoại",
            email: "Email",
            address: "Địa chỉ",
            form: {
                name: "Họ và tên",
                email: "Email",
                message: "Tin nhắn",
                send: "Gửi tin nhắn"
            }
        },
        footer: {
            description: "Đối tác tin cậy trong lĩnh vực thiết bị in ấn và quảng cáo",
            quickLinks: "Liên kết nhanh",
            contact: "Thông tin liên hệ",
            followUs: "Theo dõi chúng tôi",
            rights: "Bản quyền thuộc về Scan Solution. Tất cả quyền được bảo lưu."
        },
        common: {
            loading: "Đang tải...",
            error: "Đã có lỗi xảy ra",
            retry: "Thử lại",
            close: "Đóng",
            save: "Lưu",
            cancel: "Hủy",
            confirm: "Xác nhận",
            delete: "Xóa",
            edit: "Chỉnh sửa",
            add: "Thêm",
            search: "Tìm kiếm",
            filter: "Lọc",
            sort: "Sắp xếp",
            next: "Tiếp theo",
            previous: "Trước đó",
            viewMore: "Xem thêm",
            readMore: "Đọc thêm"
        }
    },
    en: {
        nav: {
            home: "Home",
            about: "About",
            products: "Products",
            admin: "Admin",
            contacts: "Contacts"
        },
        hero: {
            title: "Scan Solution",
            subtitle: "Trusted partner in printing & advertising equipment",
            description: "Advanced technology - Superior quality",
            exploreProducts: "Explore Products",
            learnMore: "More Infomation",
            stats: {
                years: "Years of experience",
                customers: "Trusted customers",
                support: "Technical support"
            }
        },
        products: {
            title: "Our Products",
            subtitle: "Explore our collection of high-quality printing and advertising equipment",
            featured: "Featured Products",
            featuredDescription: "Discover the most advanced printing equipment with cutting-edge technology",
            viewDetails: "View Details",
            buyNow: "Buy Now",
            search: "Search products...",
            searchPlaceholder: "Search by product name...",
            noResults: {
                title: "No products found",
                description: "Try searching with different keywords or view all products"
            },
            allProducts: "All Products",
            ourProducts: "Our Products",
            categories: {
                all: "All",
                scanner: "Scanners",
                printer: "Printers",
                multifunction: "Multifunction"
            }
        },
        gallery: {
            title: "Featured Product Gallery",
            description: "Explore real images of our equipment and work processes",
            pause: "Pause",
            auto: "Auto",
            stats: {
                projects: "Completed projects",
                equipment: "Modern equipment",
                support: "Technical support",
                satisfaction: "Customer satisfaction"
            }
        },
        about: {
            title: "About Scan Solution",
            description: "We specialize in providing high-quality printing and advertising equipment with over 10 years of industry experience.",
            features: {
                technology: {
                    title: "Advanced Technology",
                    description: "Using the latest printing and scanning technologies available in the market"
                },
                quality: {
                    title: "Superior Quality",
                    description: "Committed to delivering high-quality products with exceptional durability"
                },
                service: {
                    title: "Professional Service",
                    description: "Professional technical support team available 24/7"
                }
            }
        },
        feedback: {
            title: "What our customers say",
            description: "Positive feedback from customers is our greatest motivation"
        },
        contact: {
            title: "Contact Us",
            description: "Ready to support you 24/7",
            phone: "Phone",
            email: "Email",
            address: "Address",
            form: {
                name: "Full Name",
                email: "Email",
                message: "Message",
                send: "Send Message"
            }
        },
        footer: {
            description: "Trusted partner in printing and advertising equipment",
            quickLinks: "Quick Links",
            contact: "Contact Information",
            followUs: "Follow Us",
            rights: "Copyright © Scan Solution. All rights reserved."
        },
        login: {
            title: "Login",
            subtitle: "Access the management system",
            username: "Username",
            password: "Password",
            submit: "Login",
            loading: "Logging in...",
            footer: "Management system for staff and administrators",
            demo: {
                title: "Demo accounts"
            },
            username_placeholder: "Enter username",
            password_placeholder: "Enter password",
            error: {
                required: "Please enter username and password",
                invalid: "Username or password is incorrect"
            }
        },
        common: {
            loading: "Loading...",
            error: "An error occurred",
            retry: "Retry",
            close: "Close",
            save: "Save",
            cancel: "Cancel",
            confirm: "Confirm",
            delete: "Delete",
            edit: "Edit",
            add: "Add",
            search: "Search",
            filter: "Filter",
            sort: "Sort",
            next: "Next",
            previous: "Previous",
            viewMore: "View More",
            readMore: "Read More"
        }
    }
};

type Locale = 'vi' | 'en';
type Messages = typeof messages['vi'];

interface I18nContextValue {
    locale: Locale;
    messages: Messages;
    t: (path: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
    const params = useParams();
    const locale = (params?.locale as Locale) || 'vi';
    const currentMessages = messages[locale];

    const t = (path: string): string => {
        const keys = path.split('.');
        let value: unknown = currentMessages;

        for (const key of keys) {
            if (value && typeof value === 'object') {
                const record = value as Record<string, unknown>;
                if (!(key in record)) {
                    console.warn(`Translation key "${path}" not found for locale "${locale}"`);
                    return path;
                }
                value = record[key];
            } else {
                console.warn(`Translation key "${path}" not found for locale "${locale}"`);
                return path;
            }
        }

        return typeof value === 'string' ? value : path;
    };

    return (
        <I18nContext.Provider value={{ locale, messages: currentMessages, t }}>
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const context = useContext(I18nContext);

    if (!context) {
        throw new Error('useI18n must be used within I18nProvider');
    }

    return context;
}

export function useTranslations(namespace?: string) {
    const context = useContext(I18nContext);

    if (!context) {
        throw new Error('useTranslations must be used within I18nProvider');
    }

    return (key: string) => {
        const fullKey = namespace ? `${namespace}.${key}` : key;
        return context.t(fullKey);
    };
}
