import React from 'react';
import { Link } from '../utils/router';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-200 bg-white py-8 px-4 sm:px-6 mt-auto">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Stark Industries ID Card Generator
            </p>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Free browser-local tool for creating printable MCU-inspired Stark Industries prop ID
              badges. All photo processing happens locally in your browser with zero server uploads.
            </p>
          </div>

          <nav aria-label="Guides and Resources">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-800">
              ID Card Guides
            </p>
            <ul className="mt-2 space-y-1 text-xs">
              <li>
                <Link href="/blog" className="inline-block py-1 text-slate-600 hover:text-[#035388] hover:underline">
                  All Guides &amp; Articles
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/iron-man-id-card-template"
                  className="inline-block py-1 text-slate-600 hover:text-[#035388] hover:underline"
                >
                  Iron Man &amp; Stark Industries ID Card Template Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/how-to-print-an-id-card"
                  className="inline-block py-1 text-slate-600 hover:text-[#035388] hover:underline"
                >
                  How to Print a Custom ID Card (300 DPI)
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/standard-id-card-size-and-dimensions"
                  className="inline-block py-1 text-slate-600 hover:text-[#035388] hover:underline"
                >
                  Standard CR80 ID Card Size &amp; Dimensions
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Universe and Creator">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Lore &amp; Project Info
            </p>
            <ul className="mt-2 space-y-1 text-xs">
              <li>
                <Link
                  href="/blog/stark-industries-explained"
                  className="inline-block py-1 text-slate-600 hover:text-[#035388] hover:underline"
                >
                  Stark Industries Explained (Fictional Company)
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/tony-stark-and-stark-industries"
                  className="inline-block py-1 text-slate-600 hover:text-[#035388] hover:underline"
                >
                  Tony Stark, Pepper Potts &amp; Peter Parker Roles
                </Link>
              </li>
              <li>
                <a
                  href="https://abhinavdubey.in/"
                  rel="author"
                  className="inline-block py-1 text-slate-600 hover:text-[#035388] hover:underline"
                >
                  Built by Abhinav Dubey (Portfolio)
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-medium text-slate-600">
          <span>STARK INDUSTRIES IDENTIFICATION SYSTEM — UNOFFICIAL FAN PROP</span>
          <span className="text-slate-600">
            Not affiliated with Marvel Studios, Marvel Entertainment, or Disney.
          </span>
        </div>
      </div>
    </footer>
  );
};
