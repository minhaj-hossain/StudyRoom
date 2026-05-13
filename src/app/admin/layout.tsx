import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const tabs = [
    { name: 'Classes', href: '/admin/classes' },
    { name: 'Subjects', href: '/admin/subjects' },
    { name: 'Units', href: '/admin/units' },
    { name: 'Lessons', href: '/admin/lessons' },
  ];

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white">
      <nav className="border-b border-white/10 bg-white/5 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <span className="text-xl font-bold text-glow-cyan">StudyRoom Admin</span>
              <div className="flex gap-4">
                {tabs.map((tab) => (
                  <Link
                    key={tab.name}
                    href={tab.href}
                    className="px-3 py-2 text-sm font-medium opacity-70 hover:opacity-100 hover:text-[var(--primary)] transition-all"
                  >
                    {tab.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/" className="text-sm opacity-50 hover:opacity-100">View Site</Link>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
