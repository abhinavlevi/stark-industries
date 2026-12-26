import React from 'react';
import { ArrowRight, Shield, Printer, Layers, HelpCircle } from 'lucide-react';
import { Link } from '../utils/router';
import { ARTICLES } from '../data/articles';

export const HOME_FAQS = [
  {
    question: 'How do I make a custom Stark Industries Security ID badge?',
    answer:
      'Choose Vertical (320 × 490 px) or Horizontal (500 × 335 px), pick a preset such as Tony Stark, Virginia Potts, or Peter Parker (or enter your own name, job title, security level, and serial code), upload a portrait photo, adjust the zoom and offset sliders, and click Download ID Card (PNG) to save a 3× print-ready image.',
  },
  {
    question: 'Are uploaded portrait photos sent to or stored on a server?',
    answer:
      'No. All photo reading, framing, and PNG rendering happen locally inside your web browser using the FileReader API and HTML5 Canvas. Uploaded images are never transmitted to or stored on any server.',
  },
  {
    question: 'What resolution are exported Stark Industries ID cards?',
    answer:
      'Badges export as lossless PNGs at 3× pixel ratio: 960 × 1470 px for Vertical badges and 1500 × 1005 px for Horizontal badges, which prints sharply at standard CR80 ID card dimensions (3.375 × 2.125 inches / 85.6 × 54 mm) at 300 DPI.',
  },
  {
    question: 'Is this Stark Industries ID card generator free and official?',
    answer:
      'It is 100% free to use with no account or watermark. It is an unofficial fan-made prop project created by Abhinav Dubey and is not affiliated with Marvel Studios, Marvel Entertainment, or The Walt Disney Company.',
  },
];

export const HomeGuideSection: React.FC = () => {
  const featuredGuides = ARTICLES.slice(0, 3);

  return (
    <section
      aria-label="About the Stark Industries ID Card Generator"
      className="mt-14 pt-10 border-t border-slate-200 space-y-12"
    >
      {/* 1. How It Works & Key Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            How to Customize &amp; Print Your Stark Industries ID Card Template
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            This free Stark Industries ID card generator lets Marvel fans, cosplayers, and prop
            makers design realistic vertical or horizontal security badges inspired by{' '}
            <em>Iron Man (2008)</em> — directly in the browser with no account, watermark, or
            server-side photo uploads.
          </p>

          <ol className="space-y-3 text-sm text-slate-700 list-decimal pl-5">
            <li>
              <strong className="text-slate-900">Select a layout:</strong> Choose the{' '}
              <strong>Vertical Staff Credential</strong> (320 × 490 px preview) for lanyards or the{' '}
              <strong>Horizontal Facility Pass</strong> (500 × 335 px preview) for wallet or reel
              displays.
            </li>
            <li>
              <strong className="text-slate-900">Pick a preset or enter custom details:</strong>{' '}
              Start with built-in templates for Tony Stark, Virginia &ldquo;Pepper&rdquo; Potts, or
              Peter Parker, then customize Full Name, Job Title, Security Level, and Badge Serial
              Code (which automatically updates the Code-128 barcode).
            </li>
            <li>
              <strong className="text-slate-900">Upload &amp; frame your photo locally:</strong> Add
              any PNG, JPG, or WebP portrait and fine-tune zoom and X/Y framing. Images stay 100% in
              your browser via HTML5 Canvas.
            </li>
            <li>
              <strong className="text-slate-900">Export front &amp; back at 3× resolution:</strong>{' '}
              Download lossless high-resolution PNGs ready to print at standard CR80 ID card size
              (3.375 × 2.125 inches / 85.6 × 54 mm).
            </li>
          </ol>
        </div>

        {/* Specification Comparison Table */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#035388]" aria-hidden="true" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              Badge Template Specifications
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600">
                  <th className="py-2 pr-3 font-semibold">Format</th>
                  <th className="py-2 px-2 font-semibold">3× PNG Export</th>
                  <th className="py-2 pl-2 font-semibold">Print Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">Vertical</td>
                  <td className="py-2.5 px-2 font-mono">960 × 1470 px</td>
                  <td className="py-2.5 pl-2">2.125 × 3.375 in</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">Horizontal</td>
                  <td className="py-2.5 px-2 font-mono">1500 × 1005 px</td>
                  <td className="py-2.5 pl-2">3.375 × 2.125 in</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs text-slate-700">
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Zero server uploads; 100% browser-local privacy</span>
            </div>
            <div className="flex items-start gap-2">
              <Printer className="w-4 h-4 text-[#035388] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Exceeds 300 DPI for crisp CR80 PVC or cardstock prints</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Related Guides */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              ID Card Templates, Printing &amp; Stark Industries Guides
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Practical printing specs, CR80 card dimensions, and MCU background lore.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#035388] hover:underline"
          >
            <span>View all 5 guides</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredGuides.map((article) => (
            <article
              key={article.slug}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-[11px] font-semibold text-[#035388] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                  {article.category}
                </span>
                <h3 className="text-sm font-bold text-slate-900 mt-2.5 leading-snug">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="hover:text-[#035388] hover:underline"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{article.summary}</p>
              </div>
              <Link
                href={`/blog/${article.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#035388] hover:underline mt-4"
              >
                <span>Read guide</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>

      {/* 3. Visible FAQ Section (matches FAQPage JSON-LD 1:1) */}
      <div id="faq" className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#035388]" aria-hidden="true" />
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-slate-200">
          {HOME_FAQS.map((faq) => (
            <details key={faq.question} className="group py-3.5" open>
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-sm font-semibold text-slate-900 hover:text-[#035388]">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="text-slate-500 text-xs font-mono shrink-0 group-open:rotate-45 transition-transform"
                >
                  +
                </span>
              </summary>
              <p className="text-sm text-slate-700 leading-relaxed mt-2 pr-4">{faq.answer}</p>
            </details>
          ))}
        </div>

        <p className="text-xs text-slate-600 pt-3 border-t border-slate-100">
          <strong>Disclaimer:</strong> Stark Industries is a fictional company from Marvel Comics
          and the Marvel Cinematic Universe. This tool is an unofficial, non-commercial fan-made
          prop generator created by{' '}
          <a href="https://abhinavdubey.in/" className="text-[#035388] underline hover:text-[#023e68]">
            Abhinav Dubey
          </a>{' '}
          and is not affiliated with or endorsed by Marvel Studios, Marvel Entertainment, or The
          Walt Disney Company.
        </p>
      </div>
    </section>
  );
};
