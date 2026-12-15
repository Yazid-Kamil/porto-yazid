import React, { useState } from 'react';
import { Menu, Repeat2, Volume2, VolumeX, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

export type AppRoute = 'certificates' | 'ide';

interface SiteHeaderProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenSelector: () => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  activeRoute,
  onNavigate,
  onOpenSelector,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(soundEngine.isEnabled());

  const navItems: { id: AppRoute; label: string }[] = [
    { id: 'certificates', label: 'Documentation' },
    { id: 'ide', label: 'Engineering' },
  ];

  const handleLinkClick = (route: AppRoute) => {
    soundEngine.play('hit');
    setMobileOpen(false);
    onNavigate(route);
  };

  const handleToggleSound = () => {
    const next = soundEngine.toggle();
    setSoundOn(next);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#1E2430] bg-[#090B0E]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={onOpenSelector}
          className="cursor-pointer font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 text-[#F4F6FB] transition-colors hover:text-[#E5A93C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
        >
          {STUDIO_INFO.brand}
        </button>

        {/* Zone 2: Concise Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 text-sm font-medium md:flex"
        >
          {navItems.map((item) => {
            const active = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C] ${
                  active
                    ? 'border-[#E5A93C] text-[#F4F6FB]'
                    : 'border-transparent text-[#8D95A5] hover:text-[#F4F6FB]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Sound & Switch Mode */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundOn ? 'Mute interface audio' : 'Enable interface audio'}
            className="hidden cursor-pointer items-center gap-1.5 border border-[#1E2430] bg-[#101319] px-3 py-1.5 text-xs text-[#8D95A5] transition-colors hover:border-[#E5A93C]/50 hover:text-[#F4F6FB] sm:inline-flex"
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5 text-[#E5A93C]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{soundOn ? 'On' : 'Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.play('open');
              onOpenSelector();
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 border border-[#E5A93C]/40 bg-[#E5A93C] px-3.5 py-1.5 text-xs font-semibold text-[#090B0E] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
          >
            <Repeat2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Switch Mode</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#1E2430] bg-[#101319] text-[#F4F6FB] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1E2430] bg-[#090B0E] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`py-2 text-left font-medium ${
                  activeRoute === item.id ? 'text-[#E5A93C]' : 'text-[#F4F6FB]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
