import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Newsletter from '@/models/Newsletter';
import emailService from '@/lib/email';

export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json();

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        // Basic email validation
        const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
        }

        await connectDB();

        // Check if email already exists
        const existingSubscriber = await Newsletter.findOne({ email: email.toLowerCase() });
        if (existingSubscriber) {
            if (existingSubscriber.isActive) {
                return NextResponse.json({ error: 'Email already subscribed' }, { status: 409 });
            } else {
                // Reactivate subscription
                existingSubscriber.isActive = true;
                existingSubscriber.subscribedAt = new Date();
                await existingSubscriber.save();
            }
        } else {
            // Create new subscription
            const newSubscriber = new Newsletter({
                email: email.toLowerCase(),
                isActive: true,
            });
            await newSubscriber.save();
        }

        // Send notification email to business
        try {
            await emailService.sendNewsletterSubscriptionNotification(email);
        } catch (emailError) {
            console.error('Failed to send notification email:', emailError);
            // Don't fail the subscription if email fails
        }

        // Send welcome email to subscriber
        try {
            await emailService.sendWelcomeEmail(email);
        } catch (emailError) {
            console.error('Failed to send welcome email:', emailError);
            // Don't fail the subscription if email fails
        }

        return NextResponse.json({
            message: 'Successfully subscribed to newsletter',
            success: true
        });

    } catch (error) {
        console.error('Error subscribing to newsletter:', error);
        return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
    }
}

export async function GET() {
    try {
        await connectDB();
        const subscribers = await Newsletter.find({ isActive: true }).sort({ subscribedAt: -1 });
        return NextResponse.json(subscribers);
    } catch (error) {
        console.error('Error fetching subscribers:', error);
        return NextResponse.json({ error: 'Failed to fetch subscribers' }, { status: 500 });
    }
}
