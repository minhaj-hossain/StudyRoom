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

import { Layers, Play } from 'lucide-react';

export default async function SubjectPage({ params }: { params: Promise<{ classSlug: string, subjectSlug: string }> }) {
  const { classSlug, subjectSlug } = await params;
  const { data: subject } = await supabase
    .from('subjects')
    .select('id, name, classes!inner(id, name)')
    .eq('slug', subjectSlug)
    .eq('classes.slug', classSlug)
    .single();

  if (!subject) notFound();

  const { data: units } = await supabase
    .from('units')
    .select('*, lessons(*)')
    .eq('subject_id', subject.id)
    .order('order_num', { ascending: true });

  return (
    <div className="space-y-12">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-4">
        <Link href={`/class/${classSlug}`} className="text-sm text-text-muted hover:text-cyan transition-colors flex items-center gap-2">
           <div className="p-1.5 bg-bg-card border border-border-token rounded-lg">←</div> {(subject.classes as any).name}
        </Link>
        <div className="h-px flex-1 bg-border-token"></div>
      </div>
      
      {/* Subject Header */}
      <div className="relative overflow-hidden rounded-[2rem] bg-bg-card border border-border-token p-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink/10 blur-[80px] rounded-full"></div>
        <div className="relative z-10 space-y-4">
          <div className="badge-pink">{(subject.classes as any).name} Core</div>
          <h1 className="text-4xl lg:text-5xl font-bold text-text-primary">
            {subject.name} <span className="text-pink">Modules</span>
          </h1>
          <p className="text-text-secondary max-w-xl">
            Complete all units to master the {subject.name} curriculum. 
            Interactive lessons and line-by-line breakdowns included.
          </p>
        </div>
      </div>
      
      {/* Units List */}
      <div className="space-y-12">
        {units?.map((u) => (
          <div key={u.id} className="space-y-6">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 bg-bg-card border border-border-token rounded-xl flex items-center justify-center text-pink">
                  <Layers size={20} />
               </div>
               <h2 className="text-xl font-bold text-text-primary uppercase tracking-tight">{u.title}</h2>
               <div className="h-px flex-1 bg-border-token/50"></div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {u.lessons?.sort((a: any, b: any) => a.order_num - b.order_num).map((l: any) => {
                const isSoon = l.status === 'draft';
                return (
                  <Link 
                    key={l.id} 
                    href={isSoon ? '#' : `/class/${classSlug}/${subjectSlug}/${u.slug}/${l.slug}`}
                    className={`card-premium group flex items-center justify-between p-5 ${isSoon ? 'opacity-40 grayscale cursor-not-allowed border-dashed' : 'hover:border-cyan/30'}`}
                  >
                    <div className="flex items-center gap-5">
                      <div className="w-10 h-10 bg-bg-surface border border-border-token rounded-xl flex items-center justify-center text-text-secondary group-hover:text-cyan transition-colors">
                        {isSoon ? <div className="w-2 h-2 rounded-full bg-text-muted" /> : <Play size={16} fill="currentColor" />}
                      </div>
                      <div>
                        <p className="font-bold text-text-primary group-hover:text-cyan transition-colors">{l.title}</p>
                        <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-0.5">Lesson {l.order_num}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {isSoon ? (
                        <div className="badge-pink">Coming Soon</div>
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-bg-surface border border-border-token flex items-center justify-center text-text-muted group-hover:bg-cyan group-hover:text-black group-hover:border-cyan transition-all">
                          →
                        </div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
        
        {units?.length === 0 && (
          <div className="py-20 text-center card-premium opacity-50 italic">
            Preparing academic modules for this subject...
          </div>
        )}
      </div>
    </div>
  );
}
