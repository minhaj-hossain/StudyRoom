'use client';

import { Quote, Github, Twitter, Linkedin } from 'lucide-react';
import MotionSection from '@/components/motion/MotionSection';

export default function AboutMJ() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-cyan/5 blur-[100px] rounded-full -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <MotionSection animation="fade-right" className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-border-token shadow-2xl relative group">
              <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent opacity-60 z-10"></div>
              {/* Using a placeholder-like styled div since I don't have the actual photo */}
              <div className="w-full h-full bg-bg-surface flex items-center justify-center">
                 <div className="w-32 h-32 rounded-full bg-cyan-soft border border-cyan/20 flex items-center justify-center text-5xl font-black text-cyan">
                    MJ
                 </div>
              </div>
              
              <div className="absolute bottom-10 left-10 z-20 space-y-2">
                 <p className="text-2xl font-bold text-text-primary">MJ</p>
                 <p className="text-sm font-bold text-cyan uppercase tracking-widest">Founder & Lead Educator</p>
              </div>
            </div>
            
            {/* Experience badge */}
            <div className="absolute -bottom-6 -right-6 p-8 bg-bg-card border border-border-token rounded-[2rem] shadow-2xl z-30 hidden md:block">
               <p className="text-4xl font-black text-pink">8+</p>
               <p className="text-xs font-bold text-text-secondary uppercase tracking-tighter">Years of Teaching</p>
            </div>
          </MotionSection>

          <MotionSection animation="fade-left" className="space-y-8">
            <div className="w-16 h-16 bg-pink-soft rounded-2xl flex items-center justify-center text-pink">
               <Quote size={32} fill="currentColor" />
            </div>
            
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-5xl font-bold text-text-primary leading-tight">
                Our Mission is to <span className="text-pink">Democratize</span> Education.
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed italic">
                "I started MJ Academy because I saw too many talented students struggling with textbooks that felt like another language. My goal is to bridge that gap with technology and simple, intuitive explanations."
              </p>
              <p className="text-text-secondary leading-relaxed">
                MJ is a passionate educator and software engineer who believes that every student deserves access to premium learning materials regardless of their background. Through this platform, we've helped thousands of SSC students achieve their dream grades.
              </p>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <a href="#" className="w-12 h-12 rounded-xl bg-bg-surface border border-border-token flex items-center justify-center text-text-secondary hover:text-cyan hover:border-cyan/50 transition-all">
                <Github size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-bg-surface border border-border-token flex items-center justify-center text-text-secondary hover:text-cyan hover:border-cyan/50 transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-bg-surface border border-border-token flex items-center justify-center text-text-secondary hover:text-cyan hover:border-cyan/50 transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </MotionSection>
        </div>
      </div>
    </section>
  );
}
