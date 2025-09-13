import { NextRequest, NextResponse } from 'next/server';
import emailService from '@/lib/email';

interface ContactFormData {
    name: string;
    email: string;
    phone: string;
    message: string;
}

export async function POST(request: NextRequest) {
    try {
        const { name, email, phone, message }: ContactFormData = await request.json();

        // Validation
        if (!name || !email || !message) {
            return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
        }

        // Basic email validation
        const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
        }

        // Send notification email to business
        try {
            await emailService.sendContactFormNotification({
                name,
                email,
                phone,
                message
            });
        } catch (emailError) {
            console.error('Failed to send contact notification email:', emailError);
            // Don't fail the form submission if email fails
        }

        // Send thank you email to customer
        try {
            await emailService.sendContactThankYouEmail({
                name,
                email
            });
        } catch (emailError) {
            console.error('Failed to send thank you email:', emailError);
            // Don't fail the form submission if email fails
        }

        return NextResponse.json({
            message: 'Contact form submitted successfully',
            success: true
        });

    } catch (error) {
        console.error('Error processing contact form:', error);
        return NextResponse.json({ error: 'Failed to process contact form' }, { status: 500 });
    }
}
