import { useState, useEffect } from 'react';

function VisitorTypeCard() {
  const [selectedType, setSelectedType] = useState(null);
  const [isDismissed, setIsDismissed] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const visitorTypes = [
    { id: 'recruiter', label: 'Recruiter', emoji: '👩‍💼', description: 'Looking for talent' },
    { id: 'github', label: 'GitHub Visitor', emoji: '🧑‍💻', description: 'Checking out code' },
    { id: 'friend', label: 'Friend', emoji: '🤝', description: 'Just saying hi' },
    { id: 'linkedin', label: 'LinkedIn', emoji: '🔗', description: 'Professional network' },
    { id: 'browsing', label: 'Just Browsing', emoji: '🕵️‍♂️', description: 'Curious explorer' }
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
      
      const response = await fetch(`${scriptUrl}?${params.toString()}`, {
        method: 'GET',
        mode: 'no-cors' // CORS 문제 해결
      });
      
      console.log('✅ Data sent to Google Sheets');
    } catch (error) {
      console.log('❌ Error saving data:', error);
    }

    // 2초 후 카드와 오버레이 숨기기
    setTimeout(() => {
      setIsDismissed(true);
      setShowOverlay(false);
    }, 2000);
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
            <div className="text-center mb-8">
              <h3 className="text-3xl font-semibold text-gray-900 dark:text-white mb-3">
                Welcome.
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Who are you?
              </p>
            </div>
        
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