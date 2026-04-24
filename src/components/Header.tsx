import React from 'react';
import { Music, Code, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <nav className="max-w-6xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-2xl">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
            <Music className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">
            Audio<span className="text-primary">Extract</span>
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="#features" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
            Features
          </Link>
          <Link href="#how-it-works" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
            How it works
          </Link>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl transition-all border border-white/5"
          >
            <Code className="w-4 h-4" />
            <span>Source</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
