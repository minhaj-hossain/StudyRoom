'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import MotionSection from '@/components/motion/MotionSection';

export default function PopularClasses() {
  const classes = [
    {
      name: "Class 9",
      desc: "Laying the foundation for SSC success with core concepts and interactive learning.",
      subjects: "Physics, Chemistry, Biology, English...",
      bg: "bg-cyan/5",
      accent: "text-cyan",
      border: "border-cyan/20",
      slug: "class-9"
    },
    {
      name: "Class 10",
      desc: "Intensive preparation for the SSC examination with detailed lesson breakdowns.",
      subjects: "Mathematics, Physics, Chemistry, English...",
      bg: "bg-pink/5",
      accent: "text-pink",
      border: "border-pink/20",
      slug: "class-10"
    }
  ];

  return (
    <section className="py-24 bg-bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <MotionSection animation="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold text-text-primary">
              Popular <span className="text-cyan">Academic Tracks</span>
            </h2>
            <p className="text-text-secondary max-w-xl text-lg">
              Our curriculum is precisely mapped to the national board requirements to ensure you never miss a topic.
            </p>
          </div>
          <Link href="/classes" className="text-cyan font-bold hover:underline flex items-center gap-2 transition-all hover:gap-3">
            View All Classes <ArrowRight size={18} />
          </Link>
        </MotionSection>

        <div className="grid md:grid-cols-2 gap-8">
          {classes.map((cls, i) => (
            <MotionSection 
              key={i} 
              animation={i === 0 ? "fade-right" : "fade-left"}
              className={`relative overflow-hidden group p-10 rounded-[2.5rem] border ${cls.border} ${cls.bg} backdrop-blur-md`}
            >
              {/* Decorative background number */}
              <div className={`absolute -bottom-10 -right-10 text-[12rem] font-black opacity-[0.03] select-none group-hover:scale-110 transition-transform duration-700 ${cls.accent}`}>
                {cls.name.split(' ')[1]}
              </div>

              <div className="relative z-10 space-y-6">
                <div className={`w-12 h-12 rounded-2xl ${cls.bg} border ${cls.border} flex items-center justify-center ${cls.accent}`}>
                   <BookOpen size={24} />
                </div>
                
                <h3 className="text-4xl font-bold text-text-primary">{cls.name}</h3>
                <p className="text-text-secondary text-lg max-w-md leading-relaxed">
                  {cls.desc}
                </p>
                
                <div className="pt-4 flex flex-col gap-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-text-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan"></span>
                    {cls.subjects}
                  </div>
                  <Link 
                    href={`/class/${cls.slug}`} 
                    className={`inline-flex items-center gap-3 font-bold ${cls.accent} group/btn`}
                  >
                    View Subjects 
                    <div className={`w-10 h-10 rounded-full border ${cls.border} flex items-center justify-center group-hover/btn:translate-x-2 transition-transform`}>
                       <ArrowRight size={18} />
                    </div>
                  </Link>
                </div>
              </div>
            </MotionSection>
          ))}
        </div>
      </div>
    </section>
  );
}
