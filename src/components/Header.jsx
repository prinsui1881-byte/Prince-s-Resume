import { useState } from "react";
import { X, Menu } from "lucide-react";

export default function Header({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { key: "home", label: "HOME" },
    { key: "about", label: "ABOUT" },
    { key: "work", label: "SKILLS & PROJECTS" },
    { key: "contact", label: "CONTACT" },
  ];

  function handleNavClick(key) {
    onNavigate(key);
    setMenuOpen(false);
  }

  return (
    <header className="w-full relative">
      <div className="w-full flex items-center justify-between px-4 md:px-8 py-6">
        <button
          onClick={() => handleNavClick("home")}
          className="text-xl font-bold tracking-tight text-white"
        >
          Princeraj Nadar
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.key)}
              className="relative text-xs font-semibold tracking-widest text-gray-400 hover:text-amber-400 transition-colors pb-1"
            >
              <span className={activePage === item.key ? "text-amber-400" : ""}>
                {item.label}
              </span>
              {activePage === item.key && (
                <span className="nav-underline absolute left-0 -bottom-0.5 w-full h-0.5 bg-amber-400 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden text-white"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden flex flex-col gap-1 px-4 pb-6">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.key)}
              className={`text-left text-sm font-semibold tracking-wide px-4 py-3 rounded-lg transition-colors ${
                activePage === item.key
                  ? "bg-white/10 text-amber-400"
                  : "text-gray-300 hover:bg-white/5"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}