'use client';

import Link from 'next/link';
import { Play, ArrowRight, Sparkles } from 'lucide-react';
import MotionSection from '@/components/motion/MotionSection';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-cyan/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[40%] h-full bg-pink/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/4 -z-10"></div>
      
      {/* Floating decorative cards */}
      <div className="absolute hidden lg:block top-1/4 right-10 w-48 h-32 bg-bg-card/40 backdrop-blur-md border border-border-token rounded-2xl rotate-6 animate-pulse -z-10"></div>
      <div className="absolute hidden lg:block bottom-1/4 left-10 w-40 h-28 bg-bg-card/40 backdrop-blur-md border border-border-token rounded-2xl -rotate-12 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center">
        <MotionSection animation="fade-right" duration={1} className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-soft rounded-full border border-cyan/20">
            <Sparkles size={14} className="text-cyan" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-cyan">
              Next-Gen Academic Platform
            </span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] text-text-primary">
            Learn <span className="text-cyan">Smarter</span>,<br />
            Not <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink to-pink-soft">Harder</span>.
          </h1>

          <p className="text-lg text-text-secondary leading-relaxed max-w-xl">
            A specialized education dashboard for SSC students. Master Class 9 & 10 curriculums with line-by-line interactive explanations and semantic learning tools.
          </p>

          <div className="flex flex-wrap gap-5 pt-4">
            <Link href="/lessons" className="btn-cyan px-10 py-4 flex items-center gap-3 text-lg">
              <Play size={20} fill="currentColor" />
              Start Learning
            </Link>
            <Link href="/classes" className="btn-outline-premium px-10 py-4 flex items-center gap-3 text-lg">
              Browse Classes
              <ArrowRight size={20} />
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-8 pt-10 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-xs font-bold uppercase tracking-tighter">Trusted by 5000+ Students</div>
            <div className="h-px w-12 bg-border-token"></div>
            <div className="text-xs font-bold uppercase tracking-tighter">100% Free Curriculum</div>
          </div>
        </MotionSection>

        {/* Visual Element / Placeholder for Illustration */}
        <MotionSection animation="zoom-in" delay={0.2} className="relative hidden lg:block">
          <div className="aspect-square bg-gradient-to-br from-cyan/20 to-pink/20 rounded-[3rem] p-1 border border-border-token rotate-3">
             <div className="w-full h-full bg-bg-card rounded-[2.8rem] flex items-center justify-center relative overflow-hidden">
                {/* Abstract geometric patterns */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--color-cyan)_1px,_transparent_1px)] bg-[size:24px_24px]"></div>
                <div className="text-8xl font-black text-white/5 uppercase select-none">Academy</div>
                
                {/* Dashboard Mockup Feel */}
                <div className="w-[80%] h-[70%] bg-bg-surface border border-border-token rounded-2xl shadow-2xl overflow-hidden -rotate-6">
                   <div className="h-10 bg-bg-card border-b border-border-token flex items-center px-4 gap-2">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                   </div>
                   <div className="p-4 space-y-4">
                      <div className="h-4 w-3/4 bg-border-token rounded"></div>
                      <div className="grid grid-cols-2 gap-3">
                         <div className="h-20 bg-cyan/10 rounded-xl border border-cyan/20"></div>
                         <div className="h-20 bg-pink/10 rounded-xl border border-pink/20"></div>
                      </div>
                      <div className="h-4 w-full bg-border-token rounded"></div>
                      <div className="h-4 w-5/6 bg-border-token rounded"></div>
                   </div>
                </div>
             </div>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
