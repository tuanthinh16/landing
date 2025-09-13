import nodemailer from 'nodemailer';

interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    text?: string;
}

class EmailService {
    private transporter: nodemailer.Transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: parseInt(process.env.SMTP_PORT || '587'),
            secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });
    }

    async sendEmail(options: EmailOptions): Promise<void> {
        try {
            const mailOptions = {
                from: `"Scan Solution" <${process.env.SMTP_USER}>`,
                to: options.to,
                subject: options.subject,
                html: options.html,
                text: options.text,
            };

            const info = await this.transporter.sendMail(mailOptions);
            console.log('Email sent successfully:', info.messageId);
        } catch (error) {
            console.error('Error sending email:', error);
            throw new Error('Failed to send email');
        }
    }

    async sendNewsletterSubscriptionNotification(subscriberEmail: string): Promise<void> {
        const subject = 'New Newsletter Subscription - Scan Solution';
        const html = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <title>New Newsletter Subscription</title>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
                    .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
                    .highlight { background: #e3f2fd; padding: 15px; border-radius: 5px; margin: 15px 0; border-left: 4px solid #2196f3; }
                    .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>📰 New Newsletter Subscription</h1>
                    </div>
                    <div class="content">
                        <p>Hello Scan Solution Team,</p>
                        <p>You have received a new newsletter subscription!</p>

                        <div class="highlight">
                            <strong>Subscriber Email:</strong> ${subscriberEmail}<br>
                            <strong>Subscription Date:</strong> ${new Date().toLocaleString('vi-VN')}
                        </div>

                        <p>Please welcome this new subscriber to our community. You may want to send them a welcome email or add them to your mailing list.</p>

                        <p>Best regards,<br>Scan Solution System</p>
                    </div>
                    <div class="footer">
                        <p>This is an automated notification from your website.</p>
                    </div>
                </div>
            </body>
            </html>
        `;

        await this.sendEmail({
            to: process.env.BUSINESS_EMAIL || 'contact@scansolution.vn',
            subject,
            html,
        });
    }

    async sendWelcomeEmail(subscriberEmail: string): Promise<void> {
        const subject = 'Welcome to Scan Solution Newsletter! 🎉';
        const html = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <title>Welcome to Scan Solution</title>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
                    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
                    .welcome-message { background: #e8f5e8; padding: 20px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #4caf50; }
                    .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin: 20px 0; }
                    .feature { background: white; padding: 15px; border-radius: 5px; text-align: center; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
                    .cta-button { display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; font-weight: bold; }
                    .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🎉 Welcome to Scan Solution!</h1>
                        <p>Thank you for subscribing to our newsletter</p>
                    </div>
                    <div class="content">
                        <div class="welcome-message">
                            <h2>Chào mừng bạn đến với Scan Solution!</h2>
                            <p>Cảm ơn bạn đã đăng ký nhận bản tin của chúng tôi. Bạn sẽ là người đầu tiên nhận được những thông tin mới nhất về:</p>
                        </div>

                        <div class="features">
                            <div class="feature">
                                <h3>🖨️ Sản phẩm mới</h3>
                                <p>Các máy in ấn và thiết bị scan mới nhất</p>
                            </div>
                            <div class="feature">
                                <h3>📈 Khuyến mãi</h3>
                                <p>Ưu đãi đặc biệt và giảm giá hấp dẫn</p>
                            </div>
                            <div class="feature">
                                <h3>📰 Tin tức</h3>
                                <p>Cập nhật xu hướng công nghệ in ấn</p>
                            </div>
                            <div class="feature">
                                <h3>💡 Mẹo hay</h3>
                                <p>Khuyên dùng và bảo trì thiết bị</p>
                            </div>
                        </div>

                        <p>Nếu bạn có bất kỳ câu hỏi nào, đừng ngần ngại liên hệ với chúng tôi qua email hoặc hotline.</p>

                        <div style="text-align: center;">
                            <a href="mailto:contact@scansolution.vn" class="cta-button">Liên hệ chúng tôi</a>
                        </div>

                        <p>Trân trọng,<br><strong>Đội ngũ Scan Solution</strong></p>
                    </div>
                    <div class="footer">
                        <p>Bạn nhận được email này vì đã đăng ký newsletter tại website của chúng tôi.</p>
                        <p>Nếu không muốn nhận email nữa, vui lòng reply email này với nội dung "UNSUBSCRIBE".</p>
                    </div>
                </div>
            </body>
            </html>
        `;

        await this.sendEmail({
            to: subscriberEmail,
            subject,
            html,
        });
    }

    async sendContactThankYouEmail(contactData: { name: string; email: string }): Promise<void> {
        const subject = 'Cảm ơn bạn đã liên hệ với Scan Solution! 🌟';
        const html = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <title>Cảm ơn bạn đã liên hệ</title>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
                    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
                    .welcome-message { background: #e8f5e8; padding: 20px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #4caf50; }
                    .contact-info { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; border: 1px solid #e0e0e0; }
                    .cta-button { display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; font-weight: bold; }
                    .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🌟 Cảm ơn bạn đã liên hệ!</h1>
                        <p>Scan Solution rất trân trọng sự quan tâm của bạn</p>
                    </div>
                    <div class="content">
                        <div class="welcome-message">
                            <h2>Kính chào ${contactData.name}!</h2>
                            <p>Cảm ơn bạn đã gửi thông tin liên hệ đến Scan Solution. Chúng tôi đã nhận được thông tin của bạn và sẽ phản hồi trong thời gian sớm nhất.</p>
                        </div>

                        <div class="contact-info">
                            <h3>Thông tin liên hệ của chúng tôi:</h3>
                            <p><strong>📍 Địa chỉ:</strong> 123 Đường ABC, Quận 1, TP.HCM</p>
                            <p><strong>📞 Điện thoại:</strong> 0901 234 567</p>
                            <p><strong>✉️ Email:</strong> contact@scansolution.vn</p>
                            <p><strong>⏰ Giờ làm việc:</strong> T2-T6: 8:00 - 17:30, T7: 8:00 - 12:00</p>
                        </div>

                        <p><strong>Chúng tôi cam kết:</strong></p>
                        <ul>
                            <li>Phản hồi trong vòng 24 giờ</li>
                            <li>Tư vấn chuyên nghiệp và tận tình</li>
                            <li>Giải đáp đầy đủ các thắc mắc của bạn</li>
                            <li>Hỗ trợ kỹ thuật chuyên nghiệp</li>
                        </ul>

                        <div style="text-align: center;">
                            <a href="mailto:contact@scansolution.vn" class="cta-button">Liên hệ trực tiếp</a>
                        </div>

                        <p>Nếu bạn cần hỗ trợ khẩn cấp, vui lòng gọi trực tiếp đến hotline của chúng tôi.</p>

                        <p>Trân trọng,<br><strong>Đội ngũ Scan Solution</strong></p>
                    </div>
                    <div class="footer">
                        <p>Email này được gửi tự động từ hệ thống liên hệ của chúng tôi.</p>
                        <p>Nếu bạn không phải là người gửi form, vui lòng bỏ qua email này.</p>
                    </div>
                </div>
            </body>
            </html>
        `;

        await this.sendEmail({
            to: contactData.email,
            subject,
            html,
        });
    }

    async sendContactFormNotification(contactData: { name: string; email: string; phone: string; message: string }): Promise<void> {
        const subject = 'Form liên hệ mới từ website - Scan Solution';
        const html = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <title>Form liên hệ mới</title>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
                    .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
                    .contact-details { background: white; padding: 20px; border-radius: 5px; margin: 15px 0; border: 1px solid #e0e0e0; }
                    .message-box { background: #fff3cd; padding: 15px; border-radius: 5px; margin: 15px 0; border-left: 4px solid #ffc107; }
                    .action-buttons { text-align: center; margin: 20px 0; }
                    .btn { display: inline-block; padding: 10px 20px; margin: 0 10px; text-decoration: none; border-radius: 5px; font-weight: bold; }
                    .btn-reply { background: #28a745; color: white; }
                    .btn-call { background: #007bff; color: white; }
                    .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>📬 Form liên hệ mới</h1>
                        <p>Có khách hàng mới liên hệ qua website</p>
                    </div>
                    <div class="content">
                        <p><strong>Đội ngũ Scan Solution,</strong></p>
                        <p>Bạn có một form liên hệ mới từ website. Vui lòng xử lý và phản hồi khách hàng trong thời gian sớm nhất.</p>

                        <div class="contact-details">
                            <h3>Thông tin khách hàng:</h3>
                            <p><strong>👤 Tên:</strong> ${contactData.name}</p>
                            <p><strong>✉️ Email:</strong> ${contactData.email}</p>
                            <p><strong>📞 Điện thoại:</strong> ${contactData.phone || 'Không cung cấp'}</p>
                            <p><strong>🕒 Thời gian gửi:</strong> ${new Date().toLocaleString('vi-VN')}</p>
                        </div>

                        <div class="message-box">
                            <h3>💬 Nội dung tin nhắn:</h3>
                            <p style="white-space: pre-wrap;">${contactData.message}</p>
                        </div>

                        <div class="action-buttons">
                            <a href="mailto:${contactData.email}" class="btn btn-reply">📧 Reply Email</a>
                            ${contactData.phone ? `<a href="tel:${contactData.phone}" class="btn btn-call">📞 Gọi điện</a>` : ''}
                        </div>

                        <p><strong>Hướng dẫn xử lý:</strong></p>
                        <ol>
                            <li>Kiểm tra thông tin và xác minh tính hợp lệ</li>
                            <li>Phản hồi trong vòng 24 giờ</li>
                            <li>Ghi nhận vào hệ thống CRM nếu có</li>
                            <li>Theo dõi và cập nhật trạng thái xử lý</li>
                        </ol>

                        <p><strong>Khẩn cấp:</strong> Nếu đây là yêu cầu hỗ trợ kỹ thuật khẩn cấp, vui lòng ưu tiên xử lý.</p>

                        <p>Chúc bạn xử lý tốt!</p>
                    </div>
                    <div class="footer">
                        <p>Email thông báo tự động từ hệ thống quản lý liên hệ.</p>
                        <p>Thời gian nhận: ${new Date().toLocaleString('vi-VN')}</p>
                    </div>
                </div>
            </body>
            </html>
        `;

        await this.sendEmail({
            to: process.env.BUSINESS_EMAIL || 'contact@scansolution.vn',
            subject,
            html,
        });
    }
}

export default new EmailService();
