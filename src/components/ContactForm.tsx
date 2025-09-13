import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function ContactForm() {
    return (
        <section className="py-16">
            <div className="container mx-auto max-w-md">
                <h2 className="text-3xl font-bold text-center mb-8">Liên hệ tư vấn</h2>
                <form className="space-y-4">
                    <div>
                        <Label htmlFor="name">Tên</Label>
                        <Input id="name" placeholder="Nhập tên của bạn" />
                    </div>
                    <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="Nhập email" />
                    </div>
                    <div>
                        <Label htmlFor="message">Tin nhắn</Label>
                        <Textarea id="message" placeholder="Nhập tin nhắn" />
                    </div>
                    <Button type="submit" className="w-full">Gửi</Button>
                </form>
            </div>
        </section>
    );
}
