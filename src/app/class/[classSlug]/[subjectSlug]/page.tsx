import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const revalidate = 3600;

export async function generateStaticParams() {
  const { data: subjects } = await supabase
    .from('subjects')
    .select('slug, classes(slug)');
    
  return subjects?.map((s: any) => ({
    classSlug: s.classes.slug,
    subjectSlug: s.slug
  })) || [];
}

export default async function SubjectPage({ params }: { params: { classSlug: string, subjectSlug: string } }) {
  const { data: subject } = await supabase
    .from('subjects')
    .select('id, name, classes!inner(id, name)')
    .eq('slug', params.subjectSlug)
    .eq('classes.slug', params.classSlug)
    .single();

  if (!subject) notFound();

  const { data: units } = await supabase
    .from('units')
    .select('*, lessons(*)')
    .eq('subject_id', subject.id)
    .order('order_num', { ascending: true });

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="flex items-center gap-4">
          <Link href={`/class/${params.classSlug}`} className="text-sm opacity-50 hover:opacity-100">← Back to {subject.classes.name}</Link>
          <div className="h-px flex-1 bg-white/10"></div>
        </div>
        
        <h1 className="text-5xl font-bold text-glow-pink">{subject.name} <span className="opacity-50 text-3xl block mt-2">{subject.classes.name}</span></h1>
        
        <div className="space-y-10">
          {units?.map((u) => (
            <div key={u.id} className="space-y-4">
              <h2 className="text-2xl font-bold text-[var(--accent)] border-l-4 border-[var(--accent)] pl-4">{u.title}</h2>
              <div className="grid grid-cols-1 gap-3">
                {u.lessons?.sort((a: any, b: any) => a.order_num - b.order_num).map((l: any) => {
                  const isSoon = l.status === 'draft';
                  return (
                    <Link 
                      key={l.id} 
                      href={isSoon ? '#' : `/class/${params.classSlug}/${params.subjectSlug}/${u.slug}/${l.slug}`}
                      className={`glass-card p-5 flex items-center justify-between group ${isSoon ? 'opacity-50 cursor-not-allowed grayscale' : 'hover:border-cyan-500 hover:bg-cyan-500/5'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-xs opacity-50">
                          {l.order_num}
                        </div>
                        <span className="font-medium">{l.title}</span>
                      </div>
                      {isSoon ? (
                        <span className="text-[10px] uppercase tracking-widest bg-white/10 px-2 py-1 rounded">Soon</span>
                      ) : (
                        <span className="text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity">Read Lesson →</span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
          {units?.length === 0 && <p className="opacity-50 italic text-center py-20">New units arriving soon.</p>}
        </div>
      </div>
    </div>
  );
}
