import React from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { Link } from '../utils/router';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-xl mx-auto py-16 text-center space-y-5">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#035388]">
        Error 404 — Clearance Not Found
      </p>
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
        Page Not Found
      </h1>
      <p className="text-sm text-slate-700 leading-relaxed">
        The Stark Industries ID page you requested does not exist or has moved. Return to the
        Security ID Card Generator or browse our ID card guides.
      </p>
      <div className="flex items-center justify-center gap-3 pt-2 flex-wrap">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0077B6] hover:bg-[#026aa2] text-white text-xs font-bold uppercase tracking-wider transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to ID Generator</span>
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
        >
          <BookOpen className="w-4 h-4 text-[#035388]" aria-hidden="true" />
          <span>Browse Guides</span>
        </Link>
      </div>
    </div>
  );
};
