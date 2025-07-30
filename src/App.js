import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ContactModal from './components/ContactModal';
import VisitorTypeCard from './components/VisitorTypeCard';
import Footer from './components/Footer';
import './index.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [visitorCardCompleted, setVisitorCardCompleted] = useState(false);

  useEffect(() => {
    // 방문자 카드가 완료된 후에만 페이드인 효과 시작
    if (visitorCardCompleted) {
      const timer = setTimeout(() => {
        setIsLoaded(true);
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [visitorCardCompleted]);

  // 방문자 카드가 완료되지 않았을 때는 기본적으로 보이도록 설정
  const shouldShowContent = visitorCardCompleted ? isLoaded : true;

  return (
    <div className={`${darkMode ? 'dark bg-gray-900 text-white' : 'bg-white text-gray-900'} transition-all duration-2000 ease-out ${
      shouldShowContent ? 'opacity-100' : 'opacity-0'
    }`}>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 z-50 text-sm px-4 py-2 border rounded bg-white text-gray-800 dark:bg-gray-800 dark:text-white shadow hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 transform hover:scale-105"
      >
        {darkMode ? '☀️ Light' : '🌙 Dark'} Mode
      </button>
      <button
        onClick={() => setShowContactModal(true)}
        className="fixed top-4 right-40 z-50 text-sm px-4 py-2 border rounded shadow transition-all duration-200 transform hover:scale-105"
        style={{
          backgroundColor: darkMode ? '#1f2937' : '#1B3C53',
          color: darkMode ? '#ffffff' : '#F9F3EF',
          borderColor: darkMode ? '#ffffff' : '#456882',
          borderWidth: '1px'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = darkMode ? '#374151' : '#456882';
          e.target.style.color = darkMode ? '#ffffff' : '#1B3C53';
          e.target.style.borderColor = darkMode ? '#ffffff' : '#456882';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = darkMode ? '#1f2937' : '#1B3C53';
          e.target.style.color = darkMode ? '#ffffff' : '#F9F3EF';
          e.target.style.borderColor = darkMode ? '#ffffff' : '#456882';
        }}
      >
        📧 Connect w/ ME!
      </button>
      <Hero visitorCardCompleted={visitorCardCompleted} />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Footer />
      <ContactModal isOpen={showContactModal} onClose={() => setShowContactModal(false)} darkMode={darkMode} />
      <VisitorTypeCard onComplete={() => setVisitorCardCompleted(true)} />
    </div>
  );
}

export default App;