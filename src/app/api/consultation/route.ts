import { NextRequest, NextResponse } from 'next/server';
import emailService from '@/lib/email';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, phone, message, productId, productName } = body;

        // Validate required fields
        if (!name || !email || !phone) {
            return NextResponse.json(
                { error: 'Vui lòng điền đầy đủ thông tin bắt buộc' },
                { status: 400 }
            );
        }

        // Get business email from environment
        const businessEmail = process.env.BUSINESS_EMAIL || 'admin@company.com';

        // Prepare email content
        const emailContent = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #333;">Yêu cầu tư vấn sản phẩm mới</h2>
                
                <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #495057; margin-top: 0;">Thông tin khách hàng:</h3>
                    <p><strong>Họ tên:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Số điện thoại:</strong> ${phone}</p>
                </div>

                <div style="background: #e3f2fd; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #1976d2; margin-top: 0;">Sản phẩm quan tâm:</h3>
                    <p><strong>Tên sản phẩm:</strong> ${productName || 'Không xác định'}</p>
                    <p><strong>Mã sản phẩm:</strong> ${productId || 'Không có'}</p>
                </div>

                ${message ? `
                    <div style="background: #fff3e0; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="color: #f57c00; margin-top: 0;">Tin nhắn từ khách hàng:</h3>
                        <p style="white-space: pre-wrap;">${message}</p>
                    </div>
                ` : ''}

                <div style="background: #e8f5e8; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <p style="color: #2e7d32; margin: 0;">
                        <strong>Lưu ý:</strong> Vui lòng liên hệ với khách hàng trong vòng 2 giờ để tư vấn sản phẩm.
                    </p>
                </div>

                <hr style="border: none; border-top: 1px solid #dee2e6; margin: 30px 0;">
                <p style="color: #6c757d; font-size: 14px; text-align: center;">
                    Email này được gửi từ hệ thống tư vấn sản phẩm - ${new Date().toLocaleString('vi-VN')}
                </p>
            </div>
        `;

        // Send email to business
        await emailService.sendEmail({
            to: businessEmail,
            subject: `Yêu cầu tư vấn sản phẩm từ ${name}`,
            html: emailContent
        });

        // Send confirmation email to customer
        const customerEmailContent = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #333;">Cảm ơn bạn đã liên hệ!</h2>
                
                <div style="background: #e8f5e8; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <p style="color: #2e7d32; margin: 0;">
                        <strong>Chúng tôi đã nhận được yêu cầu tư vấn của bạn!</strong>
                    </p>
                </div>

                <p>Xin chào <strong>${name}</strong>,</p>
                
                <p>Cảm ơn bạn đã quan tâm đến sản phẩm <strong>"${productName}"</strong> của chúng tôi.</p>
                
                <p>Đội ngũ tư vấn của chúng tôi sẽ liên hệ với bạn qua số điện thoại <strong>${phone}</strong> trong vòng <strong>2 giờ tới</strong> để hỗ trợ bạn một cách tốt nhất.</p>

                <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #495057; margin-top: 0;">Thông tin liên hệ:</h3>
                    <p><strong>Hotline:</strong> 1900-xxxx</p>
                    <p><strong>Email:</strong> ${businessEmail}</p>
                    <p><strong>Địa chỉ:</strong> 123 Đường ABC, Quận XYZ, TP.HCM</p>
                </div>

                <p>Trân trọng,<br><strong>Đội ngũ tư vấn</strong></p>

                <hr style="border: none; border-top: 1px solid #dee2e6; margin: 30px 0;">
                <p style="color: #6c757d; font-size: 14px; text-align: center;">
                    Nếu bạn không yêu cầu email này, vui lòng bỏ qua.
                </p>
            </div>
        `;

        await emailService.sendEmail({
            to: email,
            subject: 'Xác nhận yêu cầu tư vấn - Chúng tôi sẽ liên hệ trong 2h',
            html: customerEmailContent
        });

        return NextResponse.json({
            success: true,
            message: 'Yêu cầu tư vấn đã được gửi thành công'
        });

    } catch (error) {
        console.error('Consultation API Error:', error);
        return NextResponse.json(
            { error: 'Có lỗi xảy ra, vui lòng thử lại sau' },
            { status: 500 }
        );
    }
}
