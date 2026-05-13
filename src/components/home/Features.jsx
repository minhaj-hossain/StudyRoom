'use client';

import { Layers, Lightbulb, BookText, GraduationCap } from 'lucide-react';
import MotionSection from '@/components/motion/MotionSection';

export default function Features() {
  const features = [
    {
      title: "Structured Learning",
      description: "Organized perfectly by Class, Subject, and Unit. Find exactly what you need in seconds.",
      icon: Layers,
      color: "text-cyan",
      border: "border-cyan/20",
      bg: "bg-cyan/5"
    },
    {
      title: "Easy Explanations",
      description: "Complex concepts broken down into simple, conversational language that actually makes sense.",
      icon: Lightbulb,
      color: "text-yellow-400",
      border: "border-yellow-400/20",
      bg: "bg-yellow-400/5"
    },
    {
      title: "Vocabulary Breakdown",
      description: "Hover over difficult words for instant meanings and context-aware line-by-line translations.",
      icon: BookText,
      color: "text-pink",
      border: "border-pink/20",
      bg: "bg-pink/5"
    },
    {
      title: "SSC Curriculum Focus",
      description: "Tailor-made for Bangladesh Class 9 & 10 students following the latest NCTB curriculum.",
      icon: GraduationCap,
      color: "text-lime",
      border: "border-lime/20",
      bg: "bg-lime/5"
    }
  ];

  return (
    <section className="py-24 bg-bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <MotionSection animation="fade-up" className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-text-primary">
            Designed for <span className="text-cyan">Academic Excellence</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            Our platform is built specifically to address the challenges students face when studying complex textbook lessons alone.
          </p>
        </MotionSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <MotionSection 
              key={i} 
              animation="fade-up" 
              delay={i * 0.1}
              className={`p-8 rounded-3xl border ${feature.border} ${feature.bg} backdrop-blur-sm hover:translate-y-[-8px] transition-all duration-300 group`}
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.bg} border ${feature.border} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={feature.color} size={28} />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-4">{feature.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {feature.description}
              </p>
            </MotionSection>
          ))}
        </div>
      </div>
    </section>
  );
}
