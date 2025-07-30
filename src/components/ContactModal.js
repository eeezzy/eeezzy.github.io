import { useState, useEffect } from 'react';

function ContactModal({ isOpen, onClose, darkMode = false }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:igychen03@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.open(mailtoLink);
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 모달이 열려있을 때 스크롤 막기
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4">
      <div className="rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 relative" style={{ backgroundColor: darkMode ? '#1f2937' : '#FFFFFF' }}>
        <button
          className="absolute top-4 right-6 text-3xl z-10 transition-colors"
          style={{ color: darkMode ? '#ffffff' : '#1B3C53' }}
          onMouseEnter={(e) => { e.target.style.color = darkMode ? '#d1d5db' : '#456882'; }}
          onMouseLeave={(e) => { e.target.style.color = darkMode ? '#ffffff' : '#1B3C53'; }}
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        
        <h2 className="text-3xl font-bold mb-6 text-center" style={{ color: darkMode ? '#ffffff' : '#1B3C53' }}>Always happy to connect!</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: darkMode ? '#ffffff' : '#1B3C53' }}>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg resize-none"
                style={{
                  backgroundColor: darkMode ? '#374151' : '#FFFFFF',
                  borderColor: darkMode ? '#4b5563' : '#456882',
                  color: darkMode ? '#ffffff' : '#1B3C53'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = darkMode ? '#ffffff' : '#1B3C53';
                  e.target.style.backgroundColor = darkMode ? '#374151' : '#FFFFFF';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = darkMode ? '#4b5563' : '#456882';
                }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: darkMode ? '#ffffff' : '#1B3C53' }}>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg resize-none"
                style={{
                  backgroundColor: darkMode ? '#374151' : '#FFFFFF',
                  borderColor: darkMode ? '#4b5563' : '#456882',
                  color: darkMode ? '#ffffff' : '#1B3C53'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = darkMode ? '#ffffff' : '#1B3C53';
                  e.target.style.backgroundColor = darkMode ? '#374151' : '#FFFFFF';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = darkMode ? '#4b5563' : '#456882';
                }}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: darkMode ? '#ffffff' : '#1B3C53' }}>Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg resize-none"
              style={{
                backgroundColor: darkMode ? '#374151' : '#FFFFFF',
                borderColor: darkMode ? '#4b5563' : '#456882',
                color: darkMode ? '#ffffff' : '#1B3C53'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = darkMode ? '#ffffff' : '#1B3C53';
                e.target.style.backgroundColor = darkMode ? '#374151' : '#FFFFFF';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = darkMode ? '#4b5563' : '#456882';
              }}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: darkMode ? '#ffffff' : '#1B3C53' }}>Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              className="w-full px-4 py-2 border rounded-lg resize-none"
              style={{
                backgroundColor: darkMode ? '#374151' : '#FFFFFF',
                borderColor: darkMode ? '#4b5563' : '#456882',
                color: darkMode ? '#ffffff' : '#1B3C53'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = darkMode ? '#ffffff' : '#1B3C53';
                e.target.style.backgroundColor = darkMode ? '#374151' : '#FFFFFF';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = darkMode ? '#4b5563' : '#456882';
              }}
            />
          </div>
          
          <div className="flex justify-center pt-4">
            <button
              type="submit"
              className="px-8 py-3 rounded-lg transition-colors font-medium"
              style={{
                backgroundColor: darkMode ? '#374151' : '#1B3C53',
                color: darkMode ? '#ffffff' : '#F9F3EF'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = darkMode ? '#4b5563' : '#456882';
                e.target.style.color = darkMode ? '#ffffff' : '#1B3C53';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = darkMode ? '#374151' : '#1B3C53';
                e.target.style.color = darkMode ? '#ffffff' : '#F9F3EF';
              }}
            >
              Send Message
            </button>
          </div>
        </form>
        
        <div className="mt-8 pt-6" style={{ borderTop: '1px solid #456882' }}>
          <h3 className="text-lg font-semibold mb-4" style={{ color: darkMode ? '#ffffff' : '#1B3C53' }}>Other ways to reach me:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-2xl mb-2" style={{ color: darkMode ? '#ffffff' : '#1B3C53' }}>
                <i className="fas fa-envelope"></i>
              </div>
              <a href="mailto:igychen03@gmail.com" style={{ color: darkMode ? '#d1d5db' : '#456882' }} className="hover:underline">
                igychen03@gmail.com
              </a>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2" style={{ color: darkMode ? '#ffffff' : '#1B3C53' }}>
                <i className="fab fa-linkedin"></i>
              </div>
              <a href="https://www.linkedin.com/in/igy-chen" target="_blank" rel="noopener noreferrer" style={{ color: darkMode ? '#d1d5db' : '#456882' }} className="hover:underline">
                LinkedIn
              </a>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2" style={{ color: darkMode ? '#ffffff' : '#1B3C53' }}>
                <i className="fab fa-github"></i>
              </div>
              <a href="https://github.com/eeezzy" target="_blank" rel="noopener noreferrer" style={{ color: darkMode ? '#d1d5db' : '#456882' }} className="hover:underline">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactModal; 