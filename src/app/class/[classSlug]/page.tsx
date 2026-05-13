import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const revalidate = 3600;

export async function generateStaticParams() {
  const { data: classes } = await supabase.from('classes').select('slug');
  return classes?.map((c) => ({ classSlug: c.slug })) || [];
}

export default async function ClassPage({ params }: { params: { classSlug: string } }) {
  const { data: cls } = await supabase
    .from('classes')
    .select('id, name')
    .eq('slug', params.classSlug)
    .single();

  if (!cls) notFound();

  const { data: subjects } = await supabase
    .from('subjects')
    .select('*')
    .eq('class_id', cls.id)
    .order('order_num', { ascending: true });

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm opacity-50 hover:opacity-100">← Back to Home</Link>
          <div className="h-px flex-1 bg-white/10"></div>
        </div>
        
        <h1 className="text-5xl font-bold text-glow-cyan">{cls.name} <span className="opacity-50">Subjects</span></h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjects?.map((s) => (
            <Link 
              key={s.id} 
              href={`/class/${params.classSlug}/${s.slug}`}
              className="glass-card p-6 flex items-center justify-between group hover:border-[var(--primary)] transition-all"
            >
              <div>
                <h2 className="text-xl font-bold">{s.name}</h2>
                <p className="text-xs opacity-50 mt-1 uppercase tracking-widest">Subject</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[var(--primary)] group-hover:text-black transition-all">
                →
              </div>
            </Link>
          ))}
          {subjects?.length === 0 && <p className="opacity-50 italic">No subjects added yet.</p>}
        </div>
      </div>
    </div>
  );
}
