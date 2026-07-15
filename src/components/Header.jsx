export default function Header({ activePage, onNavigate }) {
  const navItems = [
    { key: "home", label: "HOME" },
    { key: "about", label: "ABOUT" },
    { key: "work", label: "SKILLS & PROJECTS" },
    { key: "contact", label: "CONTACT" },
  ];

  return (
    <header className="w-full flex items-center justify-between px-4 md:px-8 py-6">
      <button
        onClick={() => onNavigate("home")}
        className="text-xl font-bold tracking-tight text-white"
      >
        Princeraj Nadar
      </button>

      <nav className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => onNavigate(item.key)}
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

      <button className="flex flex-col gap-1.5 md:hidden" aria-label="Open menu">
        <span className="block w-6 h-0.5 bg-white" />
        <span className="block w-6 h-0.5 bg-white" />
        <span className="block w-4 h-0.5 bg-white" />
      </button>
    </header>
  );
}