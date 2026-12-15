import React from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';

export const SiteFooter: React.FC = () => {
  return (
    <footer className="border-t border-[#1E2430] bg-[#090B0E] px-6 py-16 text-[#F4F6FB]">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <div>
            <p className="font-mono text-xs text-[#E5A93C]">Get in touch</p>
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="mt-3 inline-flex items-center gap-2 font-display text-2xl font-semibold text-[#F4F6FB] underline-offset-8 transition-colors hover:text-[#E5A93C] hover:underline sm:text-4xl"
            >
              <span>{STUDIO_INFO.email}</span>
              <ArrowUpRight className="h-6 w-6 shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-3 text-xs text-[#8D95A5]">
              {STUDIO_INFO.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#8D95A5] md:justify-end">
            <a
              href={STUDIO_INFO.cvUrl}
              download
              className="inline-flex items-center gap-2 border border-[#1E2430] bg-[#101319] px-4 py-2 text-xs font-semibold text-[#F4F6FB] transition-colors hover:border-[#E5A93C] hover:text-[#E5A93C]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>
            {STUDIO_INFO.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                className="transition-colors hover:text-[#F4F6FB]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-[#1E2430] pt-6 text-xs text-[#8D95A5] sm:flex-row">
          <span>© 2026 {STUDIO_INFO.brand}</span>
          <span>{STUDIO_INFO.location}</span>
        </div>
      </div>
    </footer>
  );
};
