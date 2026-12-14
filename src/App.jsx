import { useState } from 'react';
import HeroSection from './components/HeroSection';
import CavitationSection from './components/CavitationSection';
import ArchitectureSection from './components/ArchitectureSection';
import RndFooterSection from './components/RndFooterSection';
import {
  BrochureModal,
  ContactModal,
  SimulationModal,
} from './components/InteractiveModals';

export default function App() {
  const [modal, setModal] = useState(null); // null | 'sim' | 'brochure' | 'contact' | 'recruitment'

  return (
    <main>
      <HeroSection
        onOpenSimulation={() => setModal('sim')}
        onOpenBrochure={() => setModal('brochure')}
        onOpenContact={() => setModal('contact')}
      />

      <CavitationSection />

      <ArchitectureSection
        onOpenSimulation={() => setModal('sim')}
        onOpenBrochure={() => setModal('brochure')}
      />

      <RndFooterSection
        onOpenContact={(mode = 'contact') => setModal(mode)}
      />

      {modal === 'sim' && <SimulationModal onClose={() => setModal(null)} />}
      {modal === 'brochure' && <BrochureModal onClose={() => setModal(null)} />}
      {(modal === 'contact' || modal === 'recruitment') && (
        <ContactModal initialTab={modal} onClose={() => setModal(null)} />
      )}
    </main>
  );
}
