import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';

export async function GET(
    request: NextRequest,
    context: { params: { id: string } | Promise<{ id: string }> }
) {
    try {
        const params = 'then' in context.params ? await context.params : context.params;

        // Fetch from database
        await connectDB();
        const product = await Product.findById(params.id);

        if (!product) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        // Convert MongoDB _id to id for frontend compatibility
        const productData = {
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
            updatedAt: product.updatedAt,
        };

        return NextResponse.json(productData);
    } catch (error) {
        console.error('Error fetching product:', error);
        return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
    }
}

export async function PUT(
    request: NextRequest,
    context: { params: { id: string } | Promise<{ id: string }> }
) {
    try {
        await connectDB();
        const productData = await request.json();

        const params = 'then' in context.params ? await context.params : context.params;

        // Remove id from update data since MongoDB handles _id
        const { id, ...updateData } = productData;

        const product = await Product.findByIdAndUpdate(params.id, updateData, {
            new: true,
            runValidators: true,
        });

        if (!product) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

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
            updatedAt: product.updatedAt,
        };

        return NextResponse.json(responseData);
    } catch (error) {
        console.error('Error updating product:', error);
        return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    context: { params: { id: string } | Promise<{ id: string }> }
) {
    try {
        const params = 'then' in context.params ? await context.params : context.params;

        await connectDB();
        const product = await Product.findByIdAndDelete(params.id);

        if (!product) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        // Return the deleted product data with id instead of _id
        const deletedProductData = {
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
            updatedAt: product.updatedAt,
        };

        return NextResponse.json({
            message: 'Product deleted successfully',
            product: deletedProductData,
        });
    } catch (error) {
        console.error('Error deleting product:', error);
        return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
    }
}
