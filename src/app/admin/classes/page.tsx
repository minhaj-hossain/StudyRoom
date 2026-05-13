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
    <div className="space-y-8">
      <div className="glass-card p-6">
        <h2 className="text-xl font-bold mb-4 text-glow-cyan">Add New Class</h2>
        <form onSubmit={handleSubmit} className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm opacity-70 mb-1">Class Name</label>
            <input
              type="text"
              className="input-field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Class 9"
              required
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm opacity-70 mb-1">Slug</label>
            <input
              type="text"
              className="input-field"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="e.g. class-9"
              required
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Adding...' : 'Add Class'}
          </button>
        </form>
      </div>

      <div className="glass-card p-6">
        <h2 className="text-xl font-bold mb-4 text-glow-pink">Existing Classes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {classes.map((c) => (
            <div key={c.id} className="p-4 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-bold">{c.name}</p>
                <p className="text-xs opacity-50">{c.slug}</p>
              </div>
              <span className="text-[var(--accent)] text-xs">#{c.order_num}</span>
            </div>
          ))}
          {classes.length === 0 && <p className="opacity-50 italic">No classes found.</p>}
        </div>
      </div>
    </div>
  );
}
