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
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3 shadow-xs">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Stark Logo & Navigation */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/"
            className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077B6] rounded-md"
            aria-label="Stark Industries Security ID Card Generator Home"
          >
            <BrandMark themeColor="navy" className="w-[130px] sm:w-[145px]" priority />
          </Link>

          <div className="hidden md:block h-5 w-[1px] bg-slate-200" aria-hidden="true" />

          <nav aria-label="Primary Navigation" className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/"
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077B6] ${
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
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077B6] ${
                isBlog
                  ? 'bg-blue-50 text-[#035388]'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
              aria-current={isBlog ? 'page' : undefined}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Guides</span>
            </Link>
          </nav>
        </div>

        {/* Right: Sound Toggle & Status */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={!isMuted}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0077B6]"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                <span className="text-slate-700">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#035388]" aria-hidden="true" />
                <span className="text-[#035388] font-semibold">Sound On</span>
              </>
            )}
          </button>

          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            <span>100% Local</span>
          </div>
        </div>
      </div>
    </header>
  );
};
