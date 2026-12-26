import React from 'react';
import { Volume2, VolumeX, ShieldCheck, BookOpen } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Link, useRouter } from '../utils/router';

interface HeaderProps {
  isMuted: boolean;
  onToggleSound: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isMuted, onToggleSound }) => {
  const { pathname } = useRouter();
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 px-3 sm:px-6 py-2.5 sm:py-3 shadow-xs">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Left: Stark Logo & Navigation */}
        <div className="flex items-center gap-2 sm:gap-5 min-w-0">
          <Link
            href="/"
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077B6] rounded-md"
            aria-label="Stark Industries Security ID Card Generator Home"
          >
            <BrandMark themeColor="navy" className="w-[92px] sm:w-[140px]" priority />
          </Link>

          <div className="hidden md:block h-5 w-[1px] bg-slate-200 shrink-0" aria-hidden="true" />

          <nav aria-label="Primary Navigation" className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/"
              className={`px-2 sm:px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077B6] ${
                !isBlog
                  ? 'bg-blue-50 text-[#035388]'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
              aria-current={!isBlog ? 'page' : undefined}
            >
              Generator
            </Link>
            <Link
              href="/blog"
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077B6] ${
                isBlog
                  ? 'bg-blue-50 text-[#035388]'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
              aria-current={isBlog ? 'page' : undefined}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Guides</span>
            </Link>
          </nav>
        </div>

        {/* Right: Sound Toggle & Status */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={!isMuted}
            className="flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077B6]"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-slate-600 shrink-0" aria-hidden="true" />
                <span className="sr-only sm:not-sr-only text-slate-700">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#035388] shrink-0" aria-hidden="true" />
                <span className="sr-only sm:not-sr-only text-[#035388] font-semibold">Sound On</span>
              </>
            )}
          </button>

          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold whitespace-nowrap">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            <span>100% Local</span>
          </div>
        </div>
      </div>
    </header>
  );
};
