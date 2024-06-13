import React, { useEffect, useRef, useState } from 'react';
import AboutPage from './pages/about/AboutPage';
import ServicesPage from './pages/services/ServicesPage';
import ContactPage from './pages/contact/ContactPage';
import CompetencesPage from './pages/competences/Competences';
import classNames from 'classnames';
import './index.scss';
import { SnapScroller } from './components/layout/SnapScroller/SnapScroller';

function App() {
  const [currentSectionID, setCurrentSectionID] = useState<number>(0);

  function handleGoToContact() {
    setCurrentSectionID(3);
  }

  return (
    <SnapScroller onSectionIDChange={setCurrentSectionID} currentSectionID={currentSectionID}>
      <SnapScroller.Page label="Présentation" sectionID={0}>
        <AboutPage />
      </SnapScroller.Page>

      <SnapScroller.Page label="Services" sectionID={1}>
        <ServicesPage gotToContact={handleGoToContact} />
      </SnapScroller.Page>

      <SnapScroller.Page label="Compétences" sectionID={2}>
        <CompetencesPage />
      </SnapScroller.Page>

      <SnapScroller.Page label="Contact" sectionID={3}>
        <ContactPage />
      </SnapScroller.Page>
    </SnapScroller>
  );
}

export default App;
