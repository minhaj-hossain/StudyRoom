'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Github, Twitter, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Navigation",
      links: [
        { name: "Home", href: "/" },
        { name: "Classes", href: "/classes" },
        { name: "Subjects", href: "/subjects" },
        { name: "Lessons", href: "/lessons" },
      ]
    },
    {
      title: "Support",
      links: [
        { name: "FAQ", href: "#" },
        { name: "Contact Us", href: "#" },
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Service", href: "#" },
      ]
    }
  ];

  return (
    <footer className="pt-24 pb-12 bg-bg-card border-t border-border-token relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-cyan/5 blur-[120px] rounded-full -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & About */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-cyan rounded-xl flex items-center justify-center text-black font-black text-xl shadow-lg shadow-cyan/20">
                M
              </div>
              <span className="font-space-grotesk font-bold text-xl tracking-tight text-text-primary">
                MJ <span className="text-cyan">Academy</span>
              </span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Empowering SSC students with interactive, high-quality educational materials designed for clarity and excellence.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Github, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="p-2.5 rounded-xl bg-bg-surface border border-border-token text-text-muted hover:text-cyan hover:border-cyan/50 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          {footerLinks.map((section, i) => (
            <div key={i} className="space-y-6">
              <h4 className="font-space-grotesk font-bold text-lg text-text-primary uppercase tracking-widest">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <Link href={link.href} className="text-text-secondary text-sm hover:text-cyan transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="font-space-grotesk font-bold text-lg text-text-primary uppercase tracking-widest">Get In Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-text-secondary">
                <MapPin size={18} className="text-pink shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-text-secondary">
                <Mail size={18} className="text-cyan shrink-0" />
                <span>hello@mjacademy.edu</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-text-secondary">
                <Phone size={18} className="text-lime shrink-0" />
                <span>+880 1234 567 890</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border-token flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-bold text-text-muted uppercase tracking-[0.2em]">
          <p>© {currentYear} MJ Academy. All Rights Reserved.</p>
          <div className="flex items-center gap-8">
            <p>Built by MJ with ❤️</p>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-lime animate-pulse"></div>
               <span>Systems Online</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
