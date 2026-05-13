'use client';

import { Search, ListChecks, BookOpenCheck } from 'lucide-react';
import MotionSection from '@/components/motion/MotionSection';

export default function HowItWorks() {
  const steps = [
    {
      title: "Choose Your Class",
      desc: "Select between Class 9 or Class 10 to see your specific subjects.",
      icon: Search,
      color: "from-cyan to-blue-500"
    },
    {
      title: "Select Subject & Unit",
      desc: "Navigate through our organized list of subjects and choose your target unit.",
      icon: ListChecks,
      color: "from-pink to-purple-600"
    },
    {
      title: "Read & Master",
      desc: "Dive into the lesson with interactive tooltips and line-by-line guidance.",
      icon: BookOpenCheck,
      color: "from-lime to-emerald-600"
    }
  ];

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <MotionSection animation="fade-up" className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-text-primary">
            How It <span className="text-pink">Works</span>
          </h2>
          <p className="text-text-secondary mt-4">Three simple steps to start your journey towards excellence.</p>
        </MotionSection>

        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-cyan/20 via-pink/20 to-lime/20 -translate-y-1/2 -z-10"></div>

          <div className="grid lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, i) => (
              <MotionSection key={i} animation="zoom-in" delay={i * 0.2} className="relative group">
                <div className="flex flex-col items-center text-center space-y-6 bg-bg-card p-10 rounded-[2.5rem] border border-border-token hover:border-text-muted/30 transition-all shadow-xl group-hover:shadow-2xl">
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-bg-surface border border-border-token rounded-2xl flex items-center justify-center font-bold text-text-muted group-hover:text-cyan transition-colors">
                    0{i + 1}
                  </div>
                  
                  <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${step.color} p-0.5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <div className="w-full h-full bg-bg-card rounded-[1.4rem] flex items-center justify-center">
                       <step.icon size={32} className="text-text-primary" />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-text-primary">{step.title}</h3>
                    <p className="text-text-secondary leading-relaxed px-4">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </MotionSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
