import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Nav from '@/components/Nav';
import Footer from "@/components/Footer";
import { I18nProvider } from '@/contexts/I18nContext';
import { notFound } from 'next/navigation';

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Scan Solution – Thiết bị in ấn quảng cáo",
    description: "Chuyên cung cấp thiết bị in ấn quảng cáo, máy in khổ lớn, máy cắt decal, mực in chính hãng.",
    keywords: [
        "Scan Solution",
        "thiết bị in ấn",
        "máy in quảng cáo",
        "máy cắt decal",
        "mực in chính hãng"
    ],
    authors: [{ name: "Scan Solution" }],
    creator: "Scan Solution",
    publisher: "Scan Solution",

    // Cấu hình robots
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
        },
    },

    // Open Graph cho Facebook/Zalo
    openGraph: {
        title: "Scan Solution – Thiết bị in ấn quảng cáo",
        description:
            "Scan Solution chuyên cung cấp thiết bị in ấn quảng cáo: máy in khổ lớn, máy cắt decal, mực in chính hãng.",
        url: "https://scansolution.vn",
        siteName: "Scan Solution",
        images: [
            {
                url: "https://scansolution.vn/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "Scan Solution – Thiết bị in ấn quảng cáo",
            },
        ],
        locale: "vi_VN",
        type: "website",
    },

    // Twitter Card
    twitter: {
        card: "summary_large_image",
        title: "Scan Solution – Thiết bị in ấn quảng cáo",
        description:
            "Chuyên cung cấp thiết bị in ấn quảng cáo, máy in khổ lớn, máy cắt decal, mực in chính hãng.",
        images: ["https://scansolution.vn/og-image.jpg"],
        creator: "@scansolution", // nếu có tài khoản Twitter
    },

    // Alternates (đa ngôn ngữ, canonical)
    alternates: {
        canonical: "https://scansolution.vn",
    },

    // Icons
    icons: {
        icon: "/favicon.ico",
        apple: "/apple-touch-icon.png",
    },
};

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: { locale: string } | Promise<{ locale: string }>;
}) {
    const resolvedParams = 'then' in params ? await params : params;
    const { locale } = resolvedParams;

    // Validate that the incoming `locale` parameter is valid
    const locales = ['en', 'vi'];
    if (!locales.includes(locale)) {
        notFound();
    }

    return (
        <html lang={locale}>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <I18nProvider>
                    <Nav />
                    <main>
                        {children}
                    </main>
                    <Footer />
                </I18nProvider>
            </body>
        </html>
    );
}