import Hero from '@/components/Hero';
import FeaturedCarousel from '@/components/FeaturedCarousel';
import Gallery from '@/components/Gallery';
import AboutSection from '@/components/AboutSection';
import FeedbackSection from '@/components/FeedbackSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
    return (
        <div className="pt-20">
            <Hero />
            <Gallery />
            <FeaturedCarousel />
            <AboutSection />
            <FeedbackSection />
            <ContactSection />
        </div>
    );
}
