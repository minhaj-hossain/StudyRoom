import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export const revalidate = 3600; // ISR: 1 hour

export default async function HomePage() {
  const { data: classes } = await supabase
    .from('classes')
    .select('*')
    .order('order_num', { ascending: true });

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h1 className="text-6xl font-bold text-glow-cyan leading-tight">
          Welcome to <span className="text-[var(--secondary)]">StudyRoom</span>
        </h1>
        <p className="text-xl opacity-70 max-w-2xl mx-auto">
          Free education for Class 8-10 students in Bangladesh. 
          No login required. Just pick your class and start learning.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
          {classes?.map((c) => (
            <Link 
              key={c.id} 
              href={`/class/${c.slug}`}
              className="glass-card p-8 glass-card-hover group flex flex-col items-center text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-[var(--primary)]/10 flex items-center justify-center text-[var(--primary)] group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold">{c.name.split(' ')[1]}</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold">{c.name}</h2>
                <p className="text-sm opacity-50 mt-1">Explore all subjects</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
