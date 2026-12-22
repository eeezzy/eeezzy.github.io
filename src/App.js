import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Footer from './components/Footer';
import './index.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const { hash } = window.location;
    if (hash !== '#experience' && hash !== '#projects') return;

    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className={darkMode ? 'dark bg-gray-900 text-white' : 'bg-white text-gray-900'}>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 z-50 text-sm px-4 py-2 border rounded bg-white text-gray-800 dark:bg-gray-800 dark:text-white shadow hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 transform hover:scale-105"
      >
        {darkMode ? '☀️ Light' : '🌙 Dark'} Mode
      </button>
      <a
        href="https://drive.google.com/file/d/1AAZfWHbEwaszmQ9ciPPQCtYvzeXJJopC/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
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
        📄 Resume
      </a>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;