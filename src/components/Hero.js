import { useState, useEffect } from 'react';

function Hero({ visitorCardCompleted }) {
  const [text, setText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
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

  // 마우스 위치 추적
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-white dark:bg-gray-900 px-6 text-center relative overflow-hidden">
      {/* 마우스 호버 배경 효과 - Hero 섹션에만 제한 */}
      <div 
        className="absolute inset-0 pointer-events-none transition-all duration-300"
        style={{
          background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(29, 78, 216, 0.08), transparent 80%)`
        }}
      />
      
      <div 
        className={`transition-all duration-1000 ease-out relative z-10 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 dark:text-white mb-4">
          {text}
          <span className="animate-pulse">|</span>
        </h1>
        <p className="text-xl mt-4 max-w-xl text-gray-700 dark:text-gray-300 opacity-0 animate-fade-in" style={{ animationDelay: '1.5s', animationFillMode: 'forwards' }}>
          Computer Science & Statistics student at UC Berkeley. <br />From software to vision models — I’m here to build and grow. 
        </p>
        <div className="mt-8 flex gap-4 flex-wrap justify-center opacity-0 animate-fade-in" style={{ animationDelay: '2s', animationFillMode: 'forwards' }}>
          <a
            href="#about"
            className="px-6 py-3 border border-gray-300 rounded-full text-gray-800 hover:bg-gray-100 transition dark:border-gray-600 dark:text-white dark:hover:bg-gray-800 transform hover:scale-105"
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