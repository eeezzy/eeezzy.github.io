import FadeInSection from './FadeInSection';

function Contact() {
  return (
    <FadeInSection>
      <section id="contact" className="py-20 px-4 max-w-4xl mx-auto text-center bg-white dark:bg-gray-900">
        <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
          I'm always interested in new opportunities and collaborations. 
          Feel free to reach out if you'd like to connect!
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <div className="text-3xl mb-4">📧</div>
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <a 
              href="mailto:igychen@berkeley.edu" 
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              igychen@berkeley.edu
            </a>
          </div>
          
          <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <div className="text-3xl mb-4">💼</div>
            <h3 className="text-xl font-semibold mb-2">LinkedIn</h3>
            <a 
              href="https://linkedin.com/in/igychen" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              linkedin.com/in/igychen
            </a>
          </div>
          
          <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <div className="text-3xl mb-4">🐙</div>
            <h3 className="text-xl font-semibold mb-2">GitHub</h3>
            <a 
              href="https://github.com/igychen" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              github.com/igychen
            </a>
          </div>
        </div>
        
        <div className="flex justify-center">
          <a
            href="mailto:igychen@berkeley.edu"
            className="px-8 py-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition text-lg font-medium"
          >
            Send Message
          </a>
        </div>
      </section>
    </FadeInSection>
  );
}

export default Contact; 