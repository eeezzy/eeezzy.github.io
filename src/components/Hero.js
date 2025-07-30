import { useState, useEffect } from 'react';
import SplashCursor from './SplashCursor';

function Hero({ visitorCardCompleted }) {
  const [text, setText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const fullText = "I'm I Gy Chen.";
  
  useEffect(() => {
    // 방문자 카드가 완료된 후에만 애니메이션 시작
    if (visitorCardCompleted) {
      // 페이드인 효과
      setIsVisible(true);
      
      // 타이핑 효과
      let index = 0;
      const timer = setInterval(() => {
        if (index < fullText.length) {
          setText(fullText.slice(0, index + 1));
          index++;
        } else {
          clearInterval(timer);
        }
      }, 100);
      
      return () => clearInterval(timer);
    } else {
      // 방문자 카드가 완료되지 않았을 때는 기본 텍스트 표시
      setText(fullText);
      setIsVisible(true);
    }
  }, [visitorCardCompleted]);



  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-white dark:bg-gray-900 px-6 text-center relative overflow-hidden">
      {/* SplashCursor 컴포넌트 - Hero 섹션에만 제한 */}
      <div className="absolute inset-0">
        <SplashCursor />
      </div>
      
      <div 
        className={`transition-all duration-1000 ease-out relative z-20 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 dark:text-white mb-4">
          {text}
          <span className="animate-pulse">|</span>
        </h1>
        <p className="text-xl mt-4 max-w-8xl text-gray-700 dark:text-gray-300 opacity-0 animate-fade-in" style={{ animationDelay: '1.5s', animationFillMode: 'forwards' }}>
          Computer Science & Statistics student at UC Berkeley. <br />I am actively looking for <strong>part-time internships</strong> for Fall 2025 and <strong>full-time internships</strong> for Summer 2026! 
        </p>
        <div className="mt-8 flex gap-4 flex-wrap justify-center opacity-0 animate-fade-in" style={{ animationDelay: '2s', animationFillMode: 'forwards' }}>
          <a
            href="#about"
            className="px-6 py-3 bg-white border border-gray-300 rounded-full text-gray-800 hover:bg-gray-100 transition dark:border-gray-600 dark:text-white dark:bg-gray-800 dark:hover:bg-gray-700 transform hover:scale-105"
          >
            About Me
          </a>
          <a
            href="#experience"
            className="px-6 py-3 rounded-full transition-all duration-200 transform hover:scale-105"
            style={{
              backgroundColor: '#1B3C53',
              color: '#F9F3EF'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#456882';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#1B3C53';
            }}
          >
            Experience
          </a>
          <a
            href="#projects"
            className="px-6 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition dark:bg-white dark:text-black dark:hover:bg-gray-200 transform hover:scale-105"
          >
            Projects
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;