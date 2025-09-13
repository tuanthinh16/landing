import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { feedbacks } from '@/data/mockdata';

export default function Feedback() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">Phản hồi từ khách hàng</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {feedbacks.map((fb) => (
                        <Card key={fb.id}>
                            <CardHeader>
                                <CardTitle>{fb.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p>{fb.message}</p>
                                <p className="text-yellow-500">{'★'.repeat(fb.rating)}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
