import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const revalidate = 3600;

export async function generateStaticParams() {
  const { data: classes } = await supabase.from('classes').select('slug');
  return classes?.map((c) => ({ classSlug: c.slug })) || [];
}

import { BookOpen } from 'lucide-react';

export default async function ClassPage({ params }: { params: Promise<{ classSlug: string }> }) {
  const { classSlug } = await params;
  const { data: cls } = await supabase
    .from('classes')
    .select('id, name')
    .eq('slug', classSlug)
    .single();

  if (!cls) notFound();

  const { data: subjects } = await supabase
    .from('subjects')
    .select('*')
    .eq('class_id', cls.id)
    .order('order_num', { ascending: true });

  return (
    <div className="space-y-10">
      <div className="flex items-center gap-4">
        <Link href="/" className="text-sm text-text-muted hover:text-cyan transition-colors flex items-center gap-2">
           <div className="p-1.5 bg-bg-card border border-border-token rounded-lg">←</div> Dashboard
        </Link>
        <div className="h-px flex-1 bg-border-token"></div>
      </div>
      
      <div className="space-y-2">
        <div className="badge-lime">Class Track</div>
        <h1 className="text-4xl lg:text-5xl font-bold text-text-primary">
          Explore <span className="text-cyan">{cls.name}</span> Subjects
        </h1>
        <p className="text-text-secondary max-w-xl">
          Dive into your curriculum. Select a subject to view available units and lessons.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects?.map((s) => (
          <Link 
            key={s.id} 
            href={`/class/${classSlug}/${s.slug}`}
            className="card-premium group"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 bg-cyan-soft border border-cyan/20 rounded-xl flex items-center justify-center text-cyan">
                <BookOpen size={20} />
              </div>
              <div className="badge-cyan">SSC Core</div>
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-text-primary group-hover:text-cyan transition-colors">{s.name}</h2>
              <p className="text-sm text-text-muted">Master {s.name} with structured units and detailed explanations.</p>
            </div>
            <div className="mt-6 pt-6 border-t border-border-token flex justify-between items-center">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Explore Subject</span>
              <div className="w-8 h-8 rounded-lg bg-bg-surface flex items-center justify-center text-text-muted group-hover:bg-cyan group-hover:text-black transition-all">
                →
              </div>
            </div>
          </Link>
        ))}
        {subjects?.length === 0 && (
          <div className="col-span-full py-20 text-center card-premium opacity-50 italic">
            No subjects added to this track yet. Check back soon!
          </div>
        )}
      </div>
    </div>
  );
}
