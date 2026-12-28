const links = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-1 pt-1">
      <nav
        className="flex h-[var(--navbar-height)] items-center rounded-[var(--radius-sm)] bg-transparent px-4 sm:px-6"
        aria-label="Main navigation"
      >
        <a
          className="flex shrink-0 items-center text-[var(--text-primary)]"
          href="#home"
          aria-label="FaultyMe home"
        >
          <span className="bg-[var(--accent)] px-1 py-0.5 font-anton text-xl leading-none">
            FAULTYME
          </span>
        </a>
        <span
          className="ml-4 mr-5 h-5 w-px bg-[var(--accent)]"
          aria-hidden="true"
        />

        <div className="hidden h-[var(--navbar-height)] items-center gap-6 sm:flex">
          {links.map(({ label, href }) => (
            <a
              key={href}
              className={`relative flex h-full items-center text-lg font-semibold transition-colors hover:text-[var(--link-hover)] ${
                href === "#home"
                  ? "text-[var(--text-primary)] after:absolute after:inset-x-0 after:bottom-1 after:h-[3px] after:bg-[var(--accent)]"
                  : "text-[var(--text-secondary)]"
              }`}
              href={href}
              aria-current={href === "#home" ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </div>

        <a
          className="ml-auto inline-flex h-[var(--button-height-sm)] items-center gap-1 rounded-[var(--radius-full)] bg-[var(--accent)] px-3 text-base font-semibold text-[var(--accent-text)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          href="#contact"
        >
          Get in Touch <span aria-hidden="true">→</span>
        </a>
      </nav>
    </header>
  );
}
