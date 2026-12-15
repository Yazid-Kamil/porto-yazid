import { useState } from 'react';
import { CertificateVault } from './components/CertificateVault';
import { CharacterSelector, ModeChoice } from './components/CharacterSelector';
import { DeveloperWorkspace } from './components/DeveloperWorkspace';
import { AppRoute, SiteHeader } from './components/SiteHeader';

export default function App() {
  const [showSelector, setShowSelector] = useState(true);
  const [route, setRoute] = useState<AppRoute>('certificates');

  const handleSelectMode = (mode: ModeChoice) => {
    setRoute(mode === 'engineering' ? 'ide' : 'certificates');
    setShowSelector(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    setShowSelector(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showSelector) {
    return <CharacterSelector onSelect={handleSelectMode} />;
  }

  return (
    <div className="min-h-svh bg-[#090B0E] text-[#F4F6FB]">
      {route === 'certificates' && (
        <>
          <SiteHeader
            activeRoute={route}
            onNavigate={handleNavigate}
            onOpenSelector={() => setShowSelector(true)}
          />
          <CertificateVault
            onSwitchToEngineering={() => handleNavigate('ide')}
          />
        </>
      )}

      {route === 'ide' && (
        <DeveloperWorkspace
          onSwitchToCreative={() => handleNavigate('certificates')}
          onOpenCharacterSelector={() => setShowSelector(true)}
        />
      )}
    </div>
  );
}
