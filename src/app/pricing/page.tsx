import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { PricingSection } from '@/components/landing/pricing-section';

export const metadata = {
    title: 'Pricing - Vidra',
    description: 'Simple, transparent pricing for AI video generation. Start free and upgrade when you need more.',
};

export default function PricingPage() {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main className="pt-20">
                <PricingSection />
            </main>
            <Footer />
        </div>
    );
}
