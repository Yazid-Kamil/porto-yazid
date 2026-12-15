import React, { useState } from 'react';
import { ArrowRight, Award, Code2, Download, Volume2, VolumeX } from 'lucide-react';
import { CERTIFICATES, STUDIO_INFO } from '../data/portfolioData';
import { GyroscopeCanvas } from './GyroscopeCanvas';
import { soundEngine } from '../utils/sound';

export type ModeChoice = 'certificates' | 'engineering';

interface CharacterSelectorProps {
  onSelect: (mode: ModeChoice) => void;
}

export const CharacterSelector: React.FC<CharacterSelectorProps> = ({ onSelect }) => {
  const [hoveredSide, setHoveredSide] = useState<ModeChoice | null>(null);
  const [soundOn, setSoundOn] = useState(soundEngine.isEnabled());

  const bias = hoveredSide === 'certificates' ? -1 : hoveredSide === 'engineering' ? 1 : 0;

  const toggleSound = () => {
    const next = soundEngine.toggle();
    setSoundOn(next);
  };

  const handleChoose = (mode: ModeChoice) => {
    soundEngine.play('open');
    onSelect(mode);
  };

  return (
    <div className="relative flex min-h-svh w-full flex-col overflow-hidden bg-[#090B0E] text-[#F4F6FB]">
      {/* Top Bar */}
      <header className="relative z-20 flex h-16 shrink-0 items-center justify-between border-b border-[#1E2430] px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg font-bold tracking-tight text-[#F4F6FB]">
            {STUDIO_INFO.brand}
          </span>
          <span className="hidden text-xs text-[#8D95A5] sm:inline">
            · {STUDIO_INFO.role}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={STUDIO_INFO.cvUrl}
            download
            className="hidden items-center gap-1.5 border border-[#1E2430] bg-[#101319] px-3 py-1.5 text-xs font-medium text-[#F4F6FB] transition-colors hover:border-[#E5A93C] hover:text-[#E5A93C] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? 'Mute interface audio' : 'Enable interface audio'}
            className="inline-flex cursor-pointer items-center gap-2 border border-[#1E2430] bg-[#101319] px-3 py-1.5 text-xs text-[#8D95A5] transition-colors hover:border-[#E5A93C]/50 hover:text-[#F4F6FB]"
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5 text-[#E5A93C]" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundOn ? 'Sound On' : 'Sound Off'}</span>
          </button>
        </div>
      </header>

      {/* Main Split Stage */}
      <div className="relative grid flex-1 grid-cols-1 lg:grid-cols-2">
        {/* Left Choice: Certificate Documentation */}
        <button
          type="button"
          onMouseEnter={() => {
            setHoveredSide('certificates');
            soundEngine.play('hover');
          }}
          onMouseLeave={() => setHoveredSide(null)}
          onClick={() => handleChoose('certificates')}
          className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden border-b border-[#1E2430] p-8 text-left transition-colors duration-300 lg:border-r lg:border-b-0 lg:p-14 ${
            hoveredSide === 'certificates' ? 'bg-[#101319]' : 'bg-[#090B0E]'
          }`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#E5A93C]/10 blur-3xl transition-opacity duration-500 ${
              hoveredSide === 'certificates' ? 'opacity-100' : 'opacity-30'
            }`}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono text-xs tracking-wider text-[#E5A93C] uppercase">
              01 · Documentation Vault
            </span>
            <Award className="h-5 w-5 text-[#E5A93C] transition-transform duration-300 group-hover:scale-110" />
          </div>

          <div className="relative z-10 my-10 max-w-md lg:my-0">
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FB] transition-transform duration-300 group-hover:translate-x-1 sm:text-5xl">
              Certificate Vault
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#8D95A5]">
              Arsip dokumentasi sertifikat resmi milik {STUDIO_INFO.creator} dari BSN, Cisco Networking Academy, dan DashGrid — lengkap dengan tampilan Grid, 3D Orbit, pratinjau dokumen, serta unduhan PDF asli.
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-[#1E2430] pt-5 text-xs">
            <span className="font-mono text-[#8D95A5]">
              {CERTIFICATES.length} Verified Credentials · Image &amp; PDF
            </span>
            <span className="inline-flex items-center gap-2 font-semibold text-[#E5A93C] transition-transform duration-300 group-hover:translate-x-1">
              <span>Explore Certificates</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </button>

        {/* Right Choice: Engineering Workspace */}
        <button
          type="button"
          onMouseEnter={() => {
            setHoveredSide('engineering');
            soundEngine.play('hover');
          }}
          onMouseLeave={() => setHoveredSide(null)}
          onClick={() => handleChoose('engineering')}
          className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden p-8 text-left transition-colors duration-300 lg:p-14 ${
            hoveredSide === 'engineering' ? 'bg-[#101319]' : 'bg-[#090B0E]'
          }`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#3B82F6]/10 blur-3xl transition-opacity duration-500 ${
              hoveredSide === 'engineering' ? 'opacity-100' : 'opacity-30'
            }`}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono text-xs tracking-wider text-[#3B82F6] uppercase">
              02 · CV &amp; Engineering IDE
            </span>
            <Code2 className="h-5 w-5 text-[#3B82F6] transition-transform duration-300 group-hover:scale-110" />
          </div>

          <div className="relative z-10 my-10 max-w-md lg:my-0 lg:ml-auto lg:text-right">
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#F4F6FB] transition-transform duration-300 group-hover:-translate-x-1 sm:text-5xl">
              Engineering
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#8D95A5]">
              Jelajahi CV lengkap {STUDIO_INFO.creator}: pengalaman kerja di BSN, PT. TMMIN, dan PT. Metrocom Global Solusi, proyek Web, Mobile &amp; IoT, daftar keahlian teknis, serta terminal interaktif.
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-[#1E2430] pt-5 text-xs">
            <span className="font-mono text-[#8D95A5]">
              Laravel · IoT · Server Systems · IPK {STUDIO_INFO.gpa}
            </span>
            <span className="inline-flex items-center gap-2 font-semibold text-[#3B82F6] transition-transform duration-300 group-hover:translate-x-1">
              <span>Open Workspace</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </button>

        {/* Center 3D Gyroscope Sculpture (Desktop Centerpiece) */}
        <div className="pointer-events-none fixed inset-0 z-10 hidden items-center justify-center lg:flex">
          <div className="pointer-events-auto h-64 w-64">
            <GyroscopeCanvas bias={bias} className="h-full w-full" />
          </div>
        </div>
      </div>

      {/* Bottom Footer Strip */}
      <footer className="relative z-20 flex flex-col items-start justify-between gap-2 border-t border-[#1E2430] bg-[#090B0E] px-6 py-3.5 text-xs text-[#8D95A5] sm:flex-row sm:items-center lg:px-10">
        <span>
          {STUDIO_INFO.university} · S1 Teknologi Informasi (IPK {STUDIO_INFO.gpa})
        </span>
        <div className="flex items-center gap-5">
          <a
            href={`mailto:${STUDIO_INFO.email}`}
            className="transition-colors hover:text-[#F4F6FB]"
          >
            {STUDIO_INFO.email}
          </a>
          <span className="hidden sm:inline">{STUDIO_INFO.location}</span>
        </div>
      </footer>
    </div>
  );
};
