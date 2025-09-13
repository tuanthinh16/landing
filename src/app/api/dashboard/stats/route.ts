import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import User from '@/models/User';
import Newsletter from '@/models/Newsletter';

export async function GET() {
    try {
        await connectDB();

        // Get product statistics
        const totalProducts = await Product.countDocuments();
        const featuredProducts = await Product.countDocuments({ featured: true });
        const productsByCategory = await Product.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 } } }
        ]);

        // Get user statistics
        const totalUsers = await User.countDocuments();
        const activeUsers = await User.countDocuments({ isActive: true });
        const usersByRole = await User.aggregate([
            { $group: { _id: '$role', count: { $sum: 1 } } }
        ]);

        // Get recent users (last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const recentUsers = await User.countDocuments({
            createdAt: { $gte: thirtyDaysAgo }
        });

        // Get recent products (last 30 days)
        const recentProducts = await Product.countDocuments({
            createdAt: { $gte: thirtyDaysAgo }
        });

        // Get newsletter statistics
        const totalSubscribers = await Newsletter.countDocuments({ isActive: true });
        const recentSubscribers = await Newsletter.countDocuments({
            isActive: true,
            subscribedAt: { $gte: thirtyDaysAgo }
        });

        // Get top rated products
        const topRatedProducts = await Product.find({})
            .sort({ rating: -1 })
            .limit(5)
            .select('name rating category');

        // Get product price ranges
        const priceRanges = await Product.aggregate([
            {
                $bucket: {
                    groupBy: '$price',
                    boundaries: [0, 5000000, 10000000, 20000000, 50000000],
                    default: '50000000+',
                    output: { count: { $sum: 1 } }
                }
            }
        ]);

        const stats = {
            products: {
                total: totalProducts,
                featured: featuredProducts,
                recent: recentProducts,
                byCategory: productsByCategory,
                priceRanges: priceRanges,
                topRated: topRatedProducts
            },
            users: {
                total: totalUsers,
                active: activeUsers,
                recent: recentUsers,
                byRole: usersByRole
            },
            newsletter: {
                total: totalSubscribers,
                recent: recentSubscribers
            },
            // Placeholder for orders (will be implemented when orders are added)
            orders: {
                total: 0,
                recent: 0,
                revenue: 0
            }
        };

        return NextResponse.json(stats);
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        return NextResponse.json({ error: 'Failed to fetch statistics' }, { status: 500 });
    }
}
