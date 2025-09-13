import { aboutInfo } from '@/data/mockdata';
import Image from 'next/image';

export default function About() {
    return (
        <div className="container mx-auto py-16 pt-30">
            <h1 className="text-4xl font-bold text-center mb-8">{aboutInfo.title}</h1>
            <p className="text-lg text-center mb-8">{aboutInfo.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {aboutInfo.images.map((img, idx) => (
                    <Image key={idx} src={img} alt={`About ${idx}`} width={500} height={300} className="w-full h-64 object-cover" />
                ))}
            </div>
            <div className="mt-16">
                <h2 className="text-2xl font-bold mb-4">Chi tiết về chúng tôi</h2>
                <p>Scan Solution là công ty hàng đầu trong lĩnh vực cung cấp thiết bị in ấn quảng cáo. Chúng tôi cam kết mang đến sản phẩm chất lượng cao và dịch vụ tận tâm cho khách hàng.</p>
            </div>
        </div>
    );
}
