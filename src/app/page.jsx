import Navbar from '@/components/home/Navbar';
import Hero from '@/components/home/Hero';
import Features from '@/components/home/Features';
import HowItWorks from '@/components/home/HowItWorks';
import PopularClasses from '@/components/home/PopularClasses';
import AboutMJ from '@/components/home/AboutMJ';
import CTA from '@/components/home/CTA';
import Footer from '@/components/home/Footer';

export const metadata = {
  title: 'Home | MJ Academy - Learn Smarter, Not Harder',
  description: 'The ultimate educational platform for Class 9 and 10 students. Experience high-quality, interactive lessons designed for excellence.',
};

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      {/* Header / Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <PopularClasses />
        <AboutMJ />
        <CTA />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}
