'use client';

import Link from 'next/link';
import { Rocket, ArrowRight } from 'lucide-react';
import MotionSection from '@/components/motion/MotionSection';

export default function CTA() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <MotionSection animation="zoom-in">
          <div className="relative overflow-hidden bg-gradient-to-br from-cyan/20 via-bg-card to-pink/20 border border-border-token rounded-[3.5rem] p-12 lg:p-24 text-center">
            {/* Background Glows */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-cyan/10 blur-[100px] rounded-full -z-10"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink/10 blur-[100px] rounded-full -z-10"></div>

            <div className="max-w-3xl mx-auto space-y-10 relative z-10">
              <div className="w-20 h-20 bg-bg-surface border border-border-token rounded-3xl flex items-center justify-center mx-auto shadow-2xl text-cyan animate-bounce">
                 <Rocket size={40} />
              </div>

              <h2 className="text-4xl lg:text-7xl font-bold text-text-primary leading-tight">
                Ready to Boost Your <span className="text-cyan">Academic Score?</span>
              </h2>
              
              <p className="text-xl text-text-secondary leading-relaxed">
                Join thousands of students who are already learning smarter with MJ Academy. Access all our structured lessons for free today.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
                <Link href="/lessons" className="btn-cyan px-12 py-5 text-xl flex items-center gap-3 w-full sm:w-auto justify-center">
                   Start Learning Now
                   <ArrowRight size={20} />
                </Link>
                <Link href="/about" className="btn-outline-premium px-12 py-5 text-xl w-full sm:w-auto justify-center">
                   Learn More
                </Link>
              </div>
              
              <p className="text-sm font-bold text-text-muted uppercase tracking-[0.2em]">
                No credit card required · 100% Free for Everyone
              </p>
            </div>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
