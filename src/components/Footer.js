function Footer() {
  return (
    <footer className="bg-[#1B3C53] dark:bg-gray-800 text-white text-center py-10 mt-10">
      <div className="flex justify-center gap-6 mb-4">
        <a href="https://github.com/eeezzy" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
          <i className="fab fa-github fa-2x"></i>
        </a>
        <a href="https://www.linkedin.com/in/igy-chen" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
          <i className="fab fa-linkedin fa-2x"></i>
        </a>
        <a href="mailto:igychen@engineering.upenn.edu" className="hover:text-gray-300 transition-colors">
          <i className="fas fa-envelope fa-2x"></i>
        </a>
      </div>
      <p>&copy; {new Date().getFullYear()} I Gy Chen. All rights reserved.</p>
    </footer>
  );
}

export default Footer;