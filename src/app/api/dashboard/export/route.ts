import { NextRequest, NextResponse } from 'next/server';
import * as XLSX from 'xlsx';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import User from '@/models/User';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type'); // 'products', 'users', or 'all'

        let data: Record<string, string | number>[] = [];
        let filename = 'export.xlsx';

        if (type === 'products' || type === 'all') {
            type ProductDoc = {
                _id: { toString: () => string } | string;
                name?: string;
                description?: string;
                price?: number;
                category?: string;
                featured?: boolean;
                rating?: number;
                features?: string[];
                createdAt?: string | Date;
            };

            const products = await Product.find({}).lean<ProductDoc[]>();
            const productData = products.map((product) => ({
                'ID': typeof product._id === 'string' ? product._id : product._id.toString(),
                'Tên sản phẩm': product.name || '',
                'Mô tả': product.description || '',
                'Giá (VND)': product.price || 0,
                'Danh mục': product.category || '',
                'Nổi bật': product.featured ? 'Có' : 'Không',
                'Đánh giá': product.rating ?? 0,
                'Tính năng': (product.features || []).join(', '),
                'Ngày tạo': product.createdAt ? new Date(product.createdAt).toLocaleDateString('vi-VN') : '',
            }));

            if (type === 'products') {
                data = productData;
                filename = 'products.xlsx';
            } else {
                data = productData;
            }
        }

        if (type === 'users' || type === 'all') {
            type UserDoc = {
                _id: { toString: () => string } | string;
                username?: string;
                email?: string;
                role?: string;
                isActive?: boolean;
                createdAt?: string | Date;
            };

            const users = await User.find({}).select('-password').lean<UserDoc[]>();
            const userData = users.map((user) => ({
                'ID': typeof user._id === 'string' ? user._id : user._id.toString(),
                'Tên đăng nhập': user.username || '',
                'Email': user.email || '',
                'Vai trò': user.role || '',
                'Hoạt động': user.isActive ? 'Có' : 'Không',
                'Ngày tạo': user.createdAt ? new Date(user.createdAt).toLocaleDateString('vi-VN') : '',
            }));

            if (type === 'users') {
                data = userData;
                filename = 'users.xlsx';
            } else if (type === 'all') {
                // For 'all', we'll create multiple sheets
                const workbook = XLSX.utils.book_new();

                const productSheet = XLSX.utils.json_to_sheet(data);
                XLSX.utils.book_append_sheet(workbook, productSheet, 'Sản phẩm');

                const userSheet = XLSX.utils.json_to_sheet(userData);
                XLSX.utils.book_append_sheet(workbook, userSheet, 'Người dùng');

                const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

                return new NextResponse(buffer, {
                    headers: {
                        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                        'Content-Disposition': `attachment; filename="all_data.xlsx"`,
                    },
                });
            }
        }

        // Single sheet export
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, type === 'products' ? 'Sản phẩm' : 'Người dùng');

        const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

        return new NextResponse(buffer, {
            headers: {
                'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'Content-Disposition': `attachment; filename="${filename}"`,
            },
        });

    } catch (error) {
        console.error('Error exporting data:', error);
        return NextResponse.json({ error: 'Failed to export data' }, { status: 500 });
    }
}
