import { useState, useEffect } from 'react';
import avatarHi from '../assets/avatar_hi.png';

function VisitorTypeCard({ onComplete }) {
  const [selectedType, setSelectedType] = useState(null);
  const [isDismissed, setIsDismissed] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const visitorTypes = [
    { id: 'recruiter', label: 'Recruiter', emoji: '👩‍💼', description: "Hiring? I'm your best find today." },
    { id: 'friend', label: 'Friend', emoji: '🤝', description: 'Hi, friend.' }
  ];

  useEffect(() => {
    // 페이지 로드 후 1초 뒤에 카드 표시
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleTypeSelect = async (type) => {
    setSelectedType(type);
    
    // 방문자 데이터 준비
    const visitorData = {
      type: type.label,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };
    
    // Console에 방문자 정보 로그
    console.log('🎯 Visitor Type Selected:', visitorData);

    // Google Sheets에 데이터 저장
    try {
      // Google Apps Script 웹 앱 URL을 여기에 입력하세요
      const scriptUrl = 'https://script.google.com/macros/s/AKfycbyfj8S6--3zvzseIjq_enOZ5vDDY_946Nc4bXeY4Jt7Y9XalOLYzQ-0sarIbvgSpTYg1Q/exec';
      
      // URL 파라미터로 데이터 전송 (CORS 문제 해결)
      const params = new URLSearchParams({
        type: visitorData.type,
        timestamp: visitorData.timestamp,
        userAgent: visitorData.userAgent,
        url: visitorData.url
      });
      
      await fetch(`${scriptUrl}?${params.toString()}`, {
        method: 'GET',
        mode: 'no-cors' // CORS 문제 해결
      });
      
      console.log('✅ Data sent to Google Sheets');
    } catch (error) {
      console.log('❌ Error saving data:', error);
    }

    // 0.2초 후 카드와 오버레이 숨기기
    setTimeout(() => {
      setIsDismissed(true);
      setShowOverlay(false);
      // 완료 콜백 호출
      if (onComplete) {
        onComplete();
      }
    }, 200);
  };

  const handleCustomSubmit = async () => {
    if (!customInput.trim()) return;
    
    const customType = {
      id: 'custom',
      label: customInput.trim(),
      emoji: '✍️',
      description: 'Custom visitor'
    };
    
    setSelectedType(customType);
    
    // 방문자 데이터 준비
    const visitorData = {
      type: `Custom: ${customInput.trim()}`,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };
    
    // Console에 방문자 정보 로그
    console.log('🎯 Custom Visitor Type Selected:', visitorData);

    // Google Sheets에 데이터 저장
    try {
      const scriptUrl = 'https://script.google.com/macros/s/AKfycbyfj8S6--3zvzseIjq_enOZ5vDDY_946Nc4bXeY4Jt7Y9XalOLYzQ-0sarIbvgSpTYg1Q/exec';
      
      const params = new URLSearchParams({
        type: visitorData.type,
        timestamp: visitorData.timestamp,
        userAgent: visitorData.userAgent,
        url: visitorData.url
      });
      
      await fetch(`${scriptUrl}?${params.toString()}`, {
        method: 'GET',
        mode: 'no-cors'
      });
      
      console.log('✅ Custom data sent to Google Sheets');
    } catch (error) {
      console.log('❌ Error saving custom data:', error);
    }

    // 0.2초 후 카드와 오버레이 숨기기
    setTimeout(() => {
      setIsDismissed(true);
      setShowOverlay(false);
      // 완료 콜백 호출
      if (onComplete) {
        onComplete();
      }
    }, 200);
  };

  if (isDismissed) return null;

  return (
    <>
      {/* 전체 화면 오버레이 */}
      {showOverlay && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
          <div 
            className={`bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-600 p-8 max-w-md mx-4 transition-all duration-1000 ease-out transform ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            {!selectedType && !showCustomInput && (
              <div className="text-center mb-8">
                <div className="mb-6">
                  <img 
                    src={avatarHi} 
                    alt="Welcome Avatar" 
                    className="w-24 h-24 mx-auto rounded-full shadow-lg"
                  />
                </div>
                <h3 className="text-3xl font-semibold text-gray-900 dark:text-white mb-3">
                  Welcome.
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  Who are you?
                </p>
              </div>
            )}
        
            {!selectedType ? (
              <div className="space-y-4">
                {visitorTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => handleTypeSelect(type)}
                    className="w-full p-5 text-left rounded-xl border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 ease-out transform hover:scale-[1.02] hover:shadow-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl">{type.emoji}</span>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white text-lg">
                          {type.label}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {type.description}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
                
                {/* 구분선 */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">or</span>
                  </div>
                </div>
                
                {/* 커스텀 입력 */}
                {!showCustomInput ? (
                  <button
                    onClick={() => setShowCustomInput(true)}
                    className="w-full p-5 text-left rounded-xl border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 ease-out transform hover:scale-[1.02] hover:shadow-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl">✍️</span>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white text-lg">
                          Other
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Hi! How did you find me?
                        </div>
                      </div>
                    </div>
                  </button>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      placeholder="Tell me who you are..."
                      className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleCustomSubmit();
                        }
                      }}
                      autoFocus
                    />
                    <div className="flex space-x-2">
                      <button
                        onClick={handleCustomSubmit}
                        disabled={!customInput.trim()}
                        className="flex-1 px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        style={{
                          backgroundColor: '#1B3C53',
                          color: '#F9F3EF'
                        }}
                        onMouseEnter={(e) => {
                          if (customInput.trim()) {
                            e.target.style.backgroundColor = '#456882';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (customInput.trim()) {
                            e.target.style.backgroundColor = '#1B3C53';
                          }
                        }}
                      >
                        Submit
                      </button>
                      <button
                        onClick={() => {
                          setShowCustomInput(false);
                          setCustomInput('');
                        }}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-5xl mb-4 animate-pulse">{selectedType.emoji}</div>
                <div className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                  Welcome, {selectedType.label}.
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Enjoy exploring my portfolio.
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default VisitorTypeCard; 