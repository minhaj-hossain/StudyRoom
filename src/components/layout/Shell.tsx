'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  BookOpen, 
  Library, 
  Layers, 
  BookText, 
  Settings, 
  Search, 
  Bell, 
  User,
  GraduationCap
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Classes', href: '/classes', icon: Library },
  { name: 'Subjects', href: '/subjects', icon: BookOpen },
  { name: 'Units', href: '/units', icon: Layers },
  { name: 'Lessons', href: '/lessons', icon: BookText },
  { name: 'Admin', href: '/admin', icon: Settings },
];

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/admin/login';

  if (isAuthPage) return <>{children}</>;

  return (
    <div className="dashboard-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="p-8 border-b border-border-token space-y-4">
          <Link href="/" className="block group">
            <div className="flex items-center gap-2">
               <span className="text-2xl">📚</span>
               <div className="font-space-grotesk text-sm font-black uppercase tracking-[0.2em] text-cyan group-hover:text-pink transition-colors">
                 EduBD Free
               </div>
            </div>
            <div className="mt-2 text-[10px] font-bold text-text-muted uppercase tracking-widest">
              Class 6–10 · Free for Everyone
            </div>
            <div className="mt-4 p-3 bg-bg-surface border-l-2 border-pink rounded-lg text-[10px] font-medium text-text-muted leading-relaxed">
              🇧🇩 বাংলাদেশের সকল শিক্ষার্থীর জন্য — সম্পূর্ণ বিনামূল্যে
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 pb-6 px-6 border-t border-border-token">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-pink-soft flex items-center justify-center text-pink border border-pink/20">
              <User size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-text-primary">MJ</p>
              <p className="text-[10px] text-text-muted font-bold uppercase">Educator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Navbar */}
        <header className="navbar justify-between">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <div className="relative w-full">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input 
                type="text" 
                placeholder="Search lessons, subjects..." 
                className="input-premium pl-10 h-10 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-lime animate-pulse"></div>
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">System Online</span>
            </div>
            
            <button className="relative p-2 text-text-secondary hover:text-cyan transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-pink rounded-full border-2 border-bg-surface"></span>
            </button>

            <Link href="/admin" className="btn-cyan py-2 h-10 text-xs">
              Go Admin
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
