import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeHero from './components/HomeHero';
import SubstanceSearch from './components/SubstanceSearch';
import WhistleblowerReport from './components/WhistleblowerReport';
import IntelDashboard from './components/IntelDashboard';
import TuePortal from './components/TuePortal';
import AskExpert from './components/AskExpert';
import EducationQuiz from './components/EducationQuiz';
import PortfolioManager from './components/PortfolioManager';
import type { Locale } from './data/translations';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [language, setLanguage] = useState<Locale>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved === 'dark' || saved === 'light') ? saved : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <HomeHero setActiveTab={setActiveTab} language={language} />;
      case 'search':
        return <SubstanceSearch />;
      case 'report':
        return <WhistleblowerReport />;
      case 'tue':
        return <TuePortal language={language} />;
      case 'consult':
        return <AskExpert language={language} />;
      case 'quiz':
        return <EducationQuiz language={language} />;
      case 'analytics':
        return <IntelDashboard />;
      case 'portfolio':
        return <PortfolioManager />;
      default:
        return <HomeHero setActiveTab={setActiveTab} language={language} />;
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      width: '100%',
    }}>
      {/* Navigation Layer */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Primary viewport content */}
      <main className="container" style={{
        flexGrow: 1,
        width: '100%',
        paddingBottom: '40px',
      }}>
        {renderContent()}
      </main>

      {/* Disclosures & Regulatory Footer */}
      <Footer />
    </div>
  );
}
