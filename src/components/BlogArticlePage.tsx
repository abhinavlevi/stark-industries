import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { Article, getArticleBySlug } from '../data/articles';
import { Link } from '../utils/router';

interface BlogArticlePageProps {
  article: Article;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({ article }) => {
  const related = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is Article => Boolean(a));

  return (
    <article className="max-w-3xl mx-auto space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-600 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-[#035388] hover:underline">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/blog" className="hover:text-[#035388] hover:underline">
          Guides
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-semibold text-slate-900">
          {article.title}
        </span>
      </nav>

      {/* Article Header */}
      <header className="space-y-4 pb-6 border-b border-slate-200">
        <div className="flex items-center gap-3 text-xs text-slate-600 flex-wrap">
          <span className="font-semibold text-[#035388] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
            {article.category}
          </span>
          <span>{article.readTime}</span>
          <span aria-hidden="true">•</span>
          <time dateTime={article.updatedDate}>Updated {article.updatedDate}</time>
          <span aria-hidden="true">•</span>
          <span>
            By{' '}
            <a href="https://abhinavdubey.in/" rel="author" className="text-[#035388] hover:underline font-medium">
              Abhinav Dubey
            </a>
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {article.title}
        </h1>

        <p className="text-base text-slate-700 leading-relaxed">{article.summary}</p>
      </header>

      {/* Article Body */}
      <div className="space-y-8">
        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-3.5">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">{section.heading}</h2>

            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {p}
              </p>
            ))}

            {section.bullets && (
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-700">
                {section.bullets.map((b, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {b}
                  </li>
                ))}
              </ul>
            )}

            {section.table && (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs my-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <caption className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-50 border-b border-slate-200">
                      {section.table.caption}
                    </caption>
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-700">
                        {section.table.headers.map((h) => (
                          <th key={h} className="px-4 py-2.5 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-2.5 ${cIdx === 0 ? 'font-semibold text-slate-900' : ''}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Contextual Generator CTA */}
      <aside className="bg-[#081C36] text-white rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Try the Free Tool</span>
          </div>
          <h2 className="text-lg font-bold">Create Your Custom Stark Industries ID Card</h2>
          <p className="text-xs sm:text-sm text-slate-200">
            Vertical (960 × 1470 px) &amp; Horizontal (1500 × 1005 px) 3× PNG export, 100% private in
            your browser.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0077B6] hover:bg-[#0284C7] text-white text-xs font-bold uppercase tracking-wider shrink-0 transition-colors"
        >
          <span>Launch Generator</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </aside>

      {/* Visible Article FAQs */}
      {article.faqs.length > 0 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Frequently Asked Questions</h2>
          <div className="divide-y divide-slate-200">
            {article.faqs.map((faq) => (
              <details key={faq.question} className="py-3" open>
                <summary className="cursor-pointer font-semibold text-sm text-slate-900 hover:text-[#035388]">
                  {faq.question}
                </summary>
                <p className="text-sm text-slate-700 leading-relaxed mt-2">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="pt-6 border-t border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Related Guides</h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#035388] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All guides</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((rel) => (
              <article
                key={rel.slug}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs hover:border-slate-300 transition-colors"
              >
                <span className="text-[11px] font-semibold text-[#035388]">{rel.category}</span>
                <h3 className="text-sm font-bold text-slate-900 mt-1 leading-snug">
                  <Link href={`/blog/${rel.slug}`} className="hover:text-[#035388] hover:underline">
                    {rel.title}
                  </Link>
                </h3>
              </article>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
