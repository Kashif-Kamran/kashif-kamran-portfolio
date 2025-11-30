import { navMenu, personalInfo } from "@/data/portfolio";

const Navigation = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 py-4">
      <div className="glass-card p-3 sm:p-4 flex justify-between items-center">
        <h1 className="text-xl sm:text-2xl font-bold tracking-widest glowing-text">
          {personalInfo.fullName}
        </h1>
        <nav className="flex space-x-3 sm:space-x-4 md:space-x-8 text-xs sm:text-sm font-medium">
          {navMenu.map((item) => {
            const isHidden =
              (item.hideOnMobile && window.innerWidth < 640) ||
              (item.hideOnTablet && window.innerWidth < 1024);

            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`hover:text-primary transition-colors ${
                  item.hideOnTablet
                    ? "hidden md:inline"
                    : item.hideOnMobile
                    ? "hidden sm:inline"
                    : ""
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
