import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';


export async function GET() {
    try {
        // Fetch from database
        await connectDB();
        const products = await Product.find({});

        // Convert MongoDB _id to id for frontend compatibility
        const productsData = products.map(product => ({
            id: product._id.toString(),
            name: product.name,
            description: product.description,
            price: product.price,
            image: product.image,
            category: product.category,
            featured: product.featured,
            rating: product.rating,
            features: product.features,
            createdAt: product.createdAt,
            updatedAt: product.updatedAt
        }));

        return NextResponse.json(productsData);
    } catch (error) {
        console.error('Error fetching products:', error);
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const productData = await request.json();

        // Remove id from request data if present, let MongoDB generate _id
        const { id, ...createData } = productData;

        const product = new Product(createData);
        await product.save();

        // Convert MongoDB _id to id for frontend compatibility
        const responseData = {
            id: product._id.toString(),
            name: product.name,
            description: product.description,
            price: product.price,
            image: product.image,
            category: product.category,
            featured: product.featured,
            rating: product.rating,
            features: product.features,
            createdAt: product.createdAt,
            updatedAt: product.updatedAt
        };

        // Add new product to cache
        // Note: server-side code should not access browser IndexedDB cache

        return NextResponse.json(responseData, { status: 201 });
    } catch (error) {
        console.error('Error creating product:', error);
        return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
    }
}
