import React from 'react';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { Link } from '../utils/router';

export const BlogIndexPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-600 flex items-center gap-2">
        <Link href="/" className="hover:text-[#035388] hover:underline">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-semibold text-slate-900">
          Guides &amp; Blog
        </span>
      </nav>

      {/* Header */}
      <header className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-[#035388] border border-blue-200 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Guides, Printing Specs &amp; MCU Lore</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Stark Industries ID Card Guides &amp; Resources
        </h1>
        <p className="text-sm sm:text-base text-slate-700 max-w-2xl leading-relaxed">
          Practical guides covering printable CR80 ID card dimensions, 300 DPI home and PVC
          printing, vertical vs. horizontal badge templates, and the fictional history of Stark
          Industries.
        </p>
      </header>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-slate-300 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                <span className="font-semibold text-[#035388] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
                  {article.category}
                </span>
                <span>{article.readTime}</span>
              </div>

              <h2 className="text-lg font-bold text-slate-900 mt-3 leading-snug">
                <Link
                  href={`/blog/${article.slug}`}
                  className="hover:text-[#035388] hover:underline"
                >
                  {article.title}
                </Link>
              </h2>

              <p className="text-sm text-slate-700 mt-2 leading-relaxed">{article.summary}</p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
              <time dateTime={article.updatedDate} className="text-xs text-slate-600">
                Updated {article.updatedDate}
              </time>
              <Link
                href={`/blog/${article.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#035388] hover:underline"
              >
                <span>Read article</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Generator CTA */}
      <aside className="bg-[#081C36] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Free Browser Tool</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold">
            Ready to design your Stark Industries ID badge?
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 max-w-xl">
            Customize Tony Stark, Pepper Potts, or Peter Parker templates with your own portrait and
            download 3× print-ready PNGs — 100% private in your browser.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0077B6] hover:bg-[#0284C7] text-white text-xs font-bold uppercase tracking-wider shrink-0 transition-colors"
        >
          <span>Open ID Generator</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
};
