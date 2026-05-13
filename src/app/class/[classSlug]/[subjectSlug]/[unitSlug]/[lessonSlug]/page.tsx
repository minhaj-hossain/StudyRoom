import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { User, Tag, ArrowLeft, Languages, Info, Sparkles, BookOpen } from 'lucide-react';

export const revalidate = 3600;

export async function generateStaticParams() {
  const { data: lessons } = await supabase
    .from('lessons')
    .select('slug, units(slug, subjects(slug, classes(slug)))')
    .eq('status', 'published');
    
  return lessons?.map((l: any) => ({
    classSlug: l.units.subjects.classes.slug,
    subjectSlug: l.units.subjects.slug,
    unitSlug: l.units.slug,
    lessonSlug: l.slug
  })) || [];
}

export default async function LessonPage({ params }: { params: Promise<{ classSlug: string, subjectSlug: string, unitSlug: string, lessonSlug: string }> }) {
  const { classSlug, subjectSlug, unitSlug, lessonSlug } = await params;
  const { data: lesson } = await supabase
    .from('lessons')
    .select('*, units!inner(*, subjects!inner(*, classes!inner(*)))')
    .eq('slug', lessonSlug)
    .eq('units.slug', unitSlug)
    .eq('units.subjects.slug', subjectSlug)
    .single();

  if (!lesson) notFound();

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between bg-bg-surface/50 backdrop-blur-xl border border-border-token rounded-2xl px-6 py-4 sticky top-4 z-50">
        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-text-muted">
           <span>{lesson.units.subjects.classes.name}</span>
           <span className="text-border-token">/</span>
           <span>Unit {lesson.units.order_num}</span>
           <span className="text-border-token">/</span>
           <span className="text-cyan">{lesson.title}</span>
        </div>
        <div className="hidden md:flex items-center gap-3 bg-bg-card border border-border-token rounded-full px-4 py-1.5 text-[10px] font-bold text-text-muted">
           <div className="w-1.5 h-1.5 rounded-full bg-pink animate-pulse"></div>
           শব্দে HOVER করো → MEANING দেখো
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-6">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan/10 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-pink/10 blur-[100px] rounded-full"></div>

        <div className="relative space-y-6">
          <div className="flex items-center gap-3">
             <div className="h-px w-8 bg-pink"></div>
             <span className="text-xs font-black uppercase tracking-[0.2em] text-pink">Unit {lesson.units.order_num} · Lesson {lesson.order_num || 1}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-r from-white via-cyan to-pink bg-clip-text text-transparent">
            {lesson.title}
          </h1>

          <div className="flex items-center gap-4 text-sm font-medium text-text-secondary">
             <span>by <em className="text-lime not-italic font-bold">{lesson.author || 'MJ Academy'}</em></span>
             <span className="text-border-token">|</span>
             <span>Bangladeshi Literature</span>
          </div>

          <div className="card-premium border-cyan/20 bg-cyan-soft/5 border-l-4 border-l-cyan py-6 px-8 max-w-3xl">
            <p className="text-lg text-text-secondary leading-relaxed italic">
              {lesson.intro_text}
            </p>
          </div>
        </div>
      </section>

      {/* Concept Tags */}
      <div className="flex flex-wrap gap-3">
        {lesson.concept_tags?.map((tag: string, i: number) => (
          <div key={i} className={`px-4 py-1.5 rounded-full border text-[11px] font-bold tracking-wide flex items-center gap-2 
            ${i % 3 === 0 ? 'bg-pink-soft text-pink border-pink/30' : 
              i % 3 === 1 ? 'bg-cyan-soft text-cyan border-cyan/30' : 
              'bg-lime-soft text-lime border-lime/30'}`}>
            <Sparkles size={12} /> {tag}
          </div>
        ))}
      </div>

      {/* Visual Scene Placeholder */}
      <div className="card-premium flex flex-col md:flex-row items-center gap-8 p-8 bg-bg-card/50">
         <div className="w-32 h-32 rounded-3xl bg-bg-surface border border-border-token flex items-center justify-center shrink-0">
            <Sparkles size={48} className="text-cyan/20" />
         </div>
         <div className="space-y-3">
            <h3 className="text-xl font-bold text-cyan">🏡 গল্পের পটভূমি — Scene Setting</h3>
            <p className="text-text-secondary leading-relaxed">
              গল্পটি একটি গ্রামীণ বাংলাদেশে সেট করা হয়েছে। এই অংশে আমরা চরিত্রের পরিচয় এবং তাদের মধ্যকার সম্পর্কের গভীরতা অনুভব করব।
            </p>
         </div>
      </div>

      {/* Section Header */}
      <div className="flex items-center gap-6 pt-10">
         <span className="text-4xl font-black text-pink opacity-20">01</span>
         <h2 className="text-2xl font-bold">Deep Breakdown & Translation</h2>
         <div className="h-px flex-1 bg-border-token"></div>
      </div>

      {/* Key Vocab */}
      {lesson.vocabulary?.length > 0 && (
        <div className="card-premium border-pink/20 p-8 space-y-6">
          <div className="flex items-center gap-3">
             <Languages size={18} className="text-pink" />
             <h4 className="text-xs font-black uppercase tracking-[0.2em] text-pink">Key Vocabulary</h4>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {lesson.vocabulary.map((v: any, i: number) => (
              <div key={i} className="vocab-chip group">
                <span className="text-sm font-bold text-text-primary group-hover:text-pink transition-colors">{v.word}</span>
                <span className="text-xs font-bold text-lime mt-1">{v.bangla}</span>
                <span className="text-[10px] italic text-pink/60 mt-1">{v.ipa}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Content Lines */}
      <div className="space-y-4">
        {lesson.lines?.map((line: any, i: number) => (
          <div key={i} className="line-block">
            <div className="p-5 md:p-6 space-y-4">
              <div className="eng-sentence-wrap">
                <div className="text-xl md:text-2xl font-bold leading-relaxed flex flex-wrap gap-x-2 text-text-primary">
                  {line.english.split(' ').map((word: string, wi: number) => {
                    const cleanWord = word.replace(/[.,!?]/g, '');
                    const match = line.words?.find((w: any) => w.word.toLowerCase() === cleanWord.toLowerCase());
                    
                    if (match) {
                      return (
                        <span key={wi} className="hw">
                          {word}
                          <div className="word-tip">
                            <div className="text-xs font-black text-cyan uppercase tracking-widest mb-1">{cleanWord}</div>
                            <div className="text-lg font-bold text-lime mb-1">{match.bangla}</div>
                            <div className="text-[10px] italic text-pink">{match.ipa}</div>
                          </div>
                        </span>
                      );
                    }
                    return <span key={wi}>{word}</span>;
                  })}
                </div>

                {/* Full Sentence Translation Overlay */}
                <div className="sentence-overlay">
                   <div className="flex items-center gap-2 text-[10px] font-black text-lime uppercase tracking-widest mb-3">
                      <Info size={12} /> সম্পূর্ণ অর্থ
                   </div>
                   <p className="text-lg md:text-xl font-bold text-white leading-relaxed">
                     {line.bangla}
                   </p>
                </div>
              </div>

              {/* Static Translation Bar */}
              <div className="trans-bar">
                 <div className="text-lg mt-0.5">🇧🇩</div>
                 <p className="text-sm md:text-base text-text-secondary leading-relaxed font-medium">
                    {line.bangla.split(' ').map((w: string, index: number) => {
                      // Simple highlighting for important words if needed, or just normal text
                      return <span key={index}>{w} </span>;
                    })}
                 </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lesson Footer */}
      <div className="card-premium flex items-center gap-6 p-8 opacity-80">
         <div className="w-12 h-12 rounded-2xl bg-bg-surface flex items-center justify-center text-text-muted">
            <BookOpen size={24} />
         </div>
         <p className="text-xs font-medium text-text-muted leading-relaxed">
           <strong>Note:</strong> The excerpts are selected for educational purposes. 
           Content is powered by MJ Academy Digital Curriculum v2.0.
         </p>
      </div>

      {/* Navigation Footer */}
      <div className="flex justify-between items-center pt-10">
         <Link href={`/class/${classSlug}/${subjectSlug}`} className="btn-outline-premium flex items-center gap-2">
            <ArrowLeft size={18} /> Back to Modules
         </Link>
         <button className="btn-cyan px-10">
            Next Lesson →
         </button>
      </div>
    </div>
  );
}
