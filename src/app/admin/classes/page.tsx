'use client';

import { useState, useEffect } from 'react';

export default function ClassesAdmin() {
  const [classes, setClasses] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchClasses = async () => {
    const res = await fetch('/api/admin/classes');
    const data = await res.json();
    setClasses(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('/api/admin/classes', {
      method: 'POST',
      body: JSON.stringify({ name, slug }),
      headers: { 'Content-Type': 'application/json' },
    });
    if (res.ok) {
      setName('');
      setSlug('');
      fetchClasses();
    }
    setLoading(false);
  };

  return (
    <div className="space-y-10">
      <div className="card-premium">
        <div className="flex items-center gap-4 mb-8">
           <div className="badge-cyan">System Registry</div>
           <h2 className="text-xl font-bold">Register New Class</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-wrap gap-6 items-end">
          <div className="flex-1 min-w-[240px] space-y-2">
            <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest px-1">Display Name</label>
            <input
              type="text"
              className="input-premium"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Class 10"
              required
            />
          </div>
          <div className="flex-1 min-w-[240px] space-y-2">
            <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest px-1">URI Slug</label>
            <input
              type="text"
              className="input-premium"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="e.g. class-10"
              required
            />
          </div>
          <button type="submit" disabled={loading} className="btn-cyan h-12 px-8">
            {loading ? 'Processing...' : 'Register Class'}
          </button>
        </form>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-4">
           <h2 className="text-xl font-bold">Active Academic Tracks</h2>
           <div className="h-px flex-1 bg-border-token"></div>
           <div className="badge-pink">{classes.length} Total</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {classes.map((c) => (
            <div key={c.id} className="card-premium group hover:border-cyan/30">
              <div className="flex justify-between items-start mb-4">
                 <div className="badge-cyan">{c.slug}</div>
                 <span className="text-[10px] font-black text-text-muted">ID: {c.id.slice(0, 4)}</span>
              </div>
              <h3 className="text-xl font-bold text-text-primary group-hover:text-cyan transition-colors">{c.name}</h3>
              <p className="text-[10px] font-bold text-text-muted uppercase tracking-tighter mt-1">Order Index: {c.order_num}</p>
            </div>
          ))}
          {classes.length === 0 && (
             <div className="col-span-full py-20 text-center card-premium opacity-50 italic">
               No academic tracks registered in the system.
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
