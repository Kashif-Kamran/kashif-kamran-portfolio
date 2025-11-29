const Navigation = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 py-4">
      <div className="glass-card p-3 sm:p-4 flex justify-between items-center">
        <h1 className="text-xl sm:text-2xl font-bold tracking-widest glowing-text">
          KASHIF KAMRAN
        </h1>
        <nav className="flex space-x-3 sm:space-x-4 md:space-x-8 text-xs sm:text-sm font-medium">
          <button
            onClick={() => scrollToSection('hero')}
            className="hover:text-primary transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="hover:text-primary transition-colors"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="hover:text-primary transition-colors hidden sm:inline"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('articles')}
            className="hover:text-primary transition-colors hidden md:inline"
          >
            Articles
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="hover:text-primary transition-colors"
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
