import React, { useState } from 'react';
import { ArtworkPlateVariant } from '../data/portfolioData';

interface ArtworkPlateProps {
  imageSrc?: string;
  plateVariant?: ArtworkPlateVariant;
  title: string;
  subtitle?: string;
  className?: string;
  imgClassName?: string;
}

export const ArtworkPlate: React.FC<ArtworkPlateProps> = ({
  imageSrc,
  plateVariant,
  title,
  subtitle,
  className = '',
  imgClassName = 'h-full w-full object-cover',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageSrc && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#12151B] ${className}`}>
        <img
          src={imageSrc}
          alt={title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={imgClassName}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#12151B] text-[#F4F1EA] ${className}`}
    >
      <GenerativeSvg plateVariant={plateVariant ?? 'kinetic-blueprint'} title={title} />
      <div className="pointer-events-none relative z-10 mt-auto flex items-end justify-between p-4">
        <div>
          <p className="font-display text-sm leading-tight tracking-tight text-[#F4F1EA]">
            {title}
          </p>
          {subtitle ? (
            <p className="mt-0.5 text-[11px] text-[#9BA3B0]">{subtitle}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
};

const GenerativeSvg: React.FC<{ plateVariant: ArtworkPlateVariant; title: string }> = ({
  plateVariant,
  title,
}) => {
  switch (plateVariant) {
    case 'waveform-study':
      return (
        <svg
          viewBox="0 0 400 225"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="400" height="225" fill="#0B0E14" />
          <g stroke="#2B5B84" strokeWidth="0.75" opacity="0.45">
            {[45, 90, 135, 180].map((y) => (
              <line key={y} x1="0" y1={y} x2="400" y2={y} />
            ))}
            {[80, 160, 240, 320].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="225" />
            ))}
          </g>
          <path
            d="M0,112 C45,42 75,182 120,112 C165,42 195,182 240,112 C285,42 315,182 360,112 C380,82 392,98 400,112"
            fill="none"
            stroke="#E5A93C"
            strokeWidth="2.2"
          />
          <path
            d="M0,112 C50,74 85,150 130,112 C175,74 210,150 255,112 C300,74 335,150 380,112"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.4"
            opacity="0.85"
          />
          <circle cx="120" cy="112" r="4" fill="#E5A93C" />
          <circle cx="240" cy="112" r="4" fill="#E5A93C" />
        </svg>
      );

    case 'orbital-typography':
      return (
        <svg
          viewBox="0 0 400 300"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="400" height="300" fill="#141820" />
          <circle cx="200" cy="135" r="95" fill="none" stroke="#E5A93C" strokeWidth="1" opacity="0.35" />
          <circle cx="200" cy="135" r="64" fill="none" stroke="#F4F1EA" strokeWidth="0.75" opacity="0.2" />
          <line x1="40" y1="135" x2="360" y2="135" stroke="#F4F1EA" strokeWidth="0.6" opacity="0.2" />
          <text
            x="200"
            y="155"
            textAnchor="middle"
            fill="#F4F1EA"
            fontSize="82"
            fontFamily="Fraunces, Georgia, serif"
            fontStyle="italic"
          >
            Aa
          </text>
          <text
            x="24"
            y="34"
            fill="#E5A93C"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="2"
          >
            SPECIMEN · 08
          </text>
        </svg>
      );

    case 'prussian-grid':
      return (
        <svg
          viewBox="0 0 300 300"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="300" height="300" fill="#0E1726" />
          <g stroke="#3B82F6" strokeWidth="0.6" opacity="0.35">
            {Array.from({ length: 11 }, (_, i) => (
              <React.Fragment key={i}>
                <line x1={i * 30} y1="0" x2={i * 30} y2="300" />
                <line x1="0" y1={i * 30} x2="300" y2={i * 30} />
              </React.Fragment>
            ))}
          </g>
          <rect x="60" y="60" width="90" height="90" fill="#1D4ED8" opacity="0.55" />
          <rect x="150" y="150" width="90" height="90" fill="none" stroke="#E5A93C" strokeWidth="1.5" />
          <line x1="60" y1="240" x2="240" y2="60" stroke="#F4F1EA" strokeWidth="1" opacity="0.5" />
        </svg>
      );

    case 'chromatic-spectrum':
      return (
        <svg
          viewBox="0 0 400 225"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="specGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#090B0E" />
              <stop offset="30%" stopColor="#1E3A5F" />
              <stop offset="62%" stopColor="#B45309" />
              <stop offset="85%" stopColor="#E5A93C" />
              <stop offset="100%" stopColor="#F4F1EA" />
            </linearGradient>
          </defs>
          <rect width="400" height="225" fill="#0B0D10" />
          <rect x="32" y="42" width="336" height="84" fill="url(#specGrad)" />
          <g stroke="#F4F1EA" strokeOpacity="0.25" strokeWidth="0.75">
            <line x1="32" y1="142" x2="368" y2="142" />
            {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
              <line key={idx} x1={32 + idx * 56} y1="136" x2={32 + idx * 56} y2="148" />
            ))}
          </g>
        </svg>
      );

    case 'bauhaus-clock':
      return (
        <svg
          viewBox="0 0 300 300"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="300" height="300" fill="#13161B" />
          <circle cx="150" cy="135" r="82" fill="none" stroke="#F4F1EA" strokeOpacity="0.25" strokeWidth="1" />
          <circle cx="150" cy="135" r="56" fill="none" stroke="#E5A93C" strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="4 6" />
          <line x1="150" y1="135" x2="150" y2="68" stroke="#F4F1EA" strokeWidth="2" />
          <line x1="150" y1="135" x2="205" y2="162" stroke="#E5A93C" strokeWidth="2" />
          <circle cx="150" cy="135" r="5" fill="#E5A93C" />
        </svg>
      );

    case 'kinetic-blueprint':
    default:
      return (
        <svg
          viewBox="0 0 400 300"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="400" height="300" fill="#10141C" />
          <circle cx="200" cy="140" r="92" fill="none" stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1" />
          <ellipse cx="200" cy="140" rx="92" ry="34" fill="none" stroke="#E5A93C" strokeOpacity="0.7" strokeWidth="1.2" />
          <ellipse cx="200" cy="140" rx="34" ry="92" fill="none" stroke="#F4F1EA" strokeOpacity="0.3" strokeWidth="1" />
          <circle cx="264" cy="116" r="4" fill="#E5A93C" />
          <circle cx="136" cy="164" r="4" fill="#3B82F6" />
          <title>{title}</title>
        </svg>
      );
  }
};
