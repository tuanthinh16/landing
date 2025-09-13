import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Newsletter from '@/models/Newsletter';

export async function PUT(
    request: NextRequest,
    context: { params: { id: string } | Promise<{ id: string }> }
) {
    try {
        await connectDB();
        const { isActive } = await request.json();

        const params = 'then' in context.params ? await context.params : context.params;

        const subscriber = await Newsletter.findByIdAndUpdate(
            params.id,
            { isActive },
            { new: true }
        );

        if (!subscriber) {
            return NextResponse.json({ error: 'Subscriber not found' }, { status: 404 });
        }

        return NextResponse.json(subscriber);
    } catch (error) {
        console.error('Error updating subscriber:', error);
        return NextResponse.json({ error: 'Failed to update subscriber' }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    context: { params: { id: string } | Promise<{ id: string }> }
) {
    try {
        await connectDB();

        const params = 'then' in context.params ? await context.params : context.params;

        const subscriber = await Newsletter.findByIdAndUpdate(
            params.id,
            { isActive: false },
            { new: true }
        );

        if (!subscriber) {
            return NextResponse.json({ error: 'Subscriber not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Subscriber deactivated successfully' });
    } catch (error) {
        console.error('Error deactivating subscriber:', error);
        return NextResponse.json({ error: 'Failed to deactivate subscriber' }, { status: 500 });
    }
}
