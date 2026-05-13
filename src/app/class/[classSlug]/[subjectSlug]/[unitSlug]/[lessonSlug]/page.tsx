import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, User, Tag, HelpCircle, ChevronRight, Menu } from 'lucide-react';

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

export default async function LessonPage({ params }: { params: { classSlug: string, subjectSlug: string, unitSlug: string, lessonSlug: string } }) {
  const { data: lesson } = await supabase
    .from('lessons')
    .select('*, units!inner(*, subjects!inner(*, classes!inner(*)))')
    .eq('slug', params.lessonSlug)
    .eq('units.slug', params.unitSlug)
    .eq('units.subjects.slug', params.subjectSlug)
    .single();

  if (!lesson) notFound();

  const { data: allUnits } = await supabase
    .from('units')
    .select('*, lessons(*)')
    .eq('subject_id', lesson.units.subject_id)
    .order('order_num', { ascending: true });

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-80 border-r border-white/5 bg-white/[0.02] h-screen sticky top-0 overflow-y-auto scrollbar-hide p-6 space-y-8">
        <div>
          <Link href={`/class/${params.classSlug}/${params.subjectSlug}`} className="text-xs opacity-50 hover:opacity-100 flex items-center gap-1 mb-4">
            <ChevronRight size={14} className="rotate-180" /> Back to Subject
          </Link>
          <h2 className="text-xl font-bold text-glow-cyan leading-tight">{lesson.units.subjects.name}</h2>
          <p className="text-[10px] uppercase tracking-widest opacity-30 mt-1">{lesson.units.subjects.classes.name}</p>
        </div>

        <div className="space-y-6">
          {allUnits?.map(u => (
            <div key={u.id} className="space-y-2">
              <h3 className="text-xs font-bold opacity-30 uppercase tracking-tighter">{u.title}</h3>
              <div className="space-y-1">
                {u.lessons?.map((l: any) => (
                  <Link 
                    key={l.id} 
                    href={l.status === 'draft' ? '#' : `/class/${params.classSlug}/${params.subjectSlug}/${u.slug}/${l.slug}`}
                    className={`block px-3 py-2 rounded-lg text-sm transition-all ${l.slug === params.lessonSlug ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'hover:bg-white/5 opacity-70'} ${l.status === 'draft' && 'opacity-30 cursor-not-allowed'}`}
                  >
                    {l.title}
                    {l.status === 'draft' && <span className="ml-2 text-[8px] bg-white/10 px-1 rounded">Soon</span>}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto px-4 lg:px-12 py-12 lg:py-20 space-y-16">
        {/* Mobile Header */}
        <div className="lg:hidden flex justify-between items-center mb-8 border-b border-white/10 pb-4">
           <span className="font-bold text-cyan-400">StudyRoom</span>
           <button className="p-2 bg-white/5 rounded-lg"><Menu size={20}/></button>
        </div>

        {/* Hero Section */}
        <header className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[10px] uppercase tracking-widest text-cyan-400">
            <BookOpen size={12}/> Lesson Content
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight">{lesson.title}</h1>
          
          <div className="flex flex-wrap gap-6 items-center text-sm opacity-60">
            <div className="flex items-center gap-2">
              <User size={16} className="text-pink-500"/>
              <span>By {lesson.author || 'Anonymous'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag size={16} className="text-lime-400"/>
              <div className="flex gap-2">
                {lesson.concept_tags?.map((tag: string) => (
                  <span key={tag} className="px-2 py-0.5 bg-white/5 rounded border border-white/5">#{tag}</span>
                ))}
              </div>
            </div>
          </div>

          <p className="text-xl lg:text-2xl font-light leading-relaxed text-slate-300 border-l-2 border-pink-500 pl-6">
            {lesson.intro_text}
          </p>
        </header>

        {/* Vocabulary Grid */}
        {lesson.vocabulary?.length > 0 && (
          <section className="space-y-8">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <HelpCircle className="text-lime-400"/> Vocabulary <span className="opacity-30 font-normal">({lesson.vocabulary.length} words)</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {lesson.vocabulary.map((v: any, i: number) => (
                <div key={i} className="glass-card p-5 group hover:border-lime-400/50 transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xl font-bold group-hover:text-lime-400 transition-colors">{v.word}</span>
                    <span className="text-[10px] opacity-30 italic">{v.ipa}</span>
                  </div>
                  <p className="text-slate-400">{v.bangla}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Lesson Body: Line-by-Line */}
        <section className="space-y-12">
          {lesson.lines?.map((line: any, i: number) => (
            <div key={i} className="space-y-4 group">
              <div className="text-2xl lg:text-3xl leading-snug flex flex-wrap gap-x-2">
                {line.english.split(' ').map((word: string, wi: number) => {
                  const cleanWord = word.replace(/[.,!?]/g, '');
                  const match = line.words?.find((w: any) => w.word.toLowerCase() === cleanWord.toLowerCase());
                  
                  if (match) {
                    return (
                      <span key={wi} className="relative cursor-help group/word border-b-2 border-dotted border-cyan-500/50 hover:text-cyan-400 transition-colors">
                        {word}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[200px] bg-cyan-950 border border-cyan-500/50 p-2 rounded-lg text-xs shadow-2xl opacity-0 translate-y-2 pointer-events-none group-hover/word:opacity-100 group-hover/word:translate-y-0 transition-all z-10">
                          <p className="font-bold">{match.bangla}</p>
                          <p className="opacity-50 italic">{match.ipa}</p>
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-cyan-500/50"></div>
                        </div>
                      </span>
                    );
                  }
                  return <span key={wi}>{word}</span>;
                })}
              </div>
              <p className="text-lg lg:text-xl text-lime-400/80 font-medium opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 transition-transform">
                {line.bangla}
              </p>
              <div className="h-px w-20 bg-white/5 group-hover:w-full transition-all duration-700"></div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
