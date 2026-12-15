import React from 'react';
import { CertificateRecord } from '../data/portfolioData';

interface CertificatePlateProps {
  certificate: CertificateRecord;
  compact?: boolean;
  className?: string;
}

export const CertificatePlate: React.FC<CertificatePlateProps> = ({
  certificate,
  compact = false,
  className = '',
}) => {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#101319] ${
        compact ? 'p-1.5' : 'p-3 sm:p-4'
      } ${className}`}
    >
      {/* Archival Inner Hairline Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 border border-[#232A38]"
      />

      {/* Subtle Corner Registration Marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 h-2 w-2 border-t border-l border-[#E5A93C]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-1.5 h-2 w-2 border-t border-r border-[#E5A93C]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 h-2 w-2 border-b border-l border-[#E5A93C]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-2 w-2 border-b border-r border-[#E5A93C]/70"
      />

      <img
        src={certificate.imageUrl}
        alt={`${certificate.title} — ${certificate.issuer}`}
        loading="lazy"
        className="relative z-10 h-full w-full bg-white object-contain shadow-sm"
      />
    </div>
  );
};
